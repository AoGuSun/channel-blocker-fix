"use strict";
/**
 * Adapter for YouTube's 2026 search DOM migration.
 *
 * Channel Blocker 3.0.5 (released 2024) only knows the legacy
 * ytd-*-renderer elements. YouTube now serves yt-lockup-view-model cards,
 * so the original createSearchObserver() never attaches and nothing is
 * hidden. This file is injected as the LAST content script and handles
 * the new cards independently.
 *
 * It deliberately reuses the extension's own isBlocked() and the existing
 * `.blocked { display: none !important }` CSS rule, so the original
 * observer (legacy DOM) keeps working untouched.
 */

const LOCKUP_SELECTOR = "yt-lockup-view-model";
const lockupSeen = new WeakMap();

function addCandidate(set, value) {
    if (!value) return;
    let s = String(value).trim();
    if (!s) return;
    if (s.startsWith("@")) s = s.slice(1);
    s = s.replace(/^Go to channel\s+/i, "").trim();
    // Collaboration videos list two channels separated by a delimiter whose
    // second span reads e.g. "and PIVOT 公式チャンネル"; strip the connector.
    s = s.replace(/^(and|と|、)\s*/i, "").trim();
    if (s) set.add(s);
}

function channelCandidates(el) {
    const out = new Set();
    // Prefer title attributes: translation extensions (e.g. 沉浸式翻译) rewrite
    // textContent but leave the original title untouched. On channel cards the
    // h3[title] holds the correct display name (e.g. "公子沈 Terence Shen").
    el.querySelectorAll("h3[title], a[title], [role='heading'][title]").forEach(x => {
        addCandidate(out, x.getAttribute("title"));
    });

    // Channel links: both the visible text and the @handle in the href.
    el.querySelectorAll('a[href^="/@"]').forEach(a => {
        addCandidate(out, a.textContent);
        const m = (a.getAttribute("href") || "").match(/^\/@([^/?#]+)/);
        if (m) addCandidate(out, m[1]);
    });

    // camelCase metadata rows used by the 2026 lockup DOM. Collaboration
    // videos render each channel as its own metadata text span with no link,
    // so every span becomes an individual candidate.
    el.querySelectorAll(
        ".ytContentMetadataViewModelMetadataText, " +
        ".yt-content-metadata-view-model__metadata-text"
    ).forEach(x => addCandidate(out, x.textContent));

    // Title slot: on channel cards this is the channel display name.
    el.querySelectorAll(
        "a.ytLockupMetadataViewModelTitle, " +
        ".yt-lockup-metadata-view-model__title, " +
        "#video-title"
    ).forEach(x => addCandidate(out, x.textContent));

    // Avatar aria-label fallback, e.g. "Go to channel NTD".
    // (e.g. "NTD" above "@ntdtv"). Only trust this when a channel link exists.
    if (el.querySelector('a[href^="/@"]')) {
        const first = (el.innerText || "").split("\n").map(s => s.trim()).filter(Boolean)[0];
        addCandidate(out, first);
    }

    return [...out];
}

async function isCardBlocked(el) {
    for (const name of channelCandidates(el)) {
        try {
            if (await isBlocked({ userChannelName: name })) return true;
        } catch {
            // Service worker may still be waking up; ignore transient errors.
        }
    }
    return false;
}

async function applyLockup(el, force) {
    const signature = channelCandidates(el).join("|");
    if (!force && lockupSeen.get(el) === signature) return;
    lockupSeen.set(el, signature);

    if (await isCardBlocked(el)) {
        el.classList.add("blocked");
        el.style.setProperty("display", "none", "important");
        // Hide the outer result container too, so no empty slot is left behind.
        const host = el.closest(
            "ytd-video-renderer, ytd-playlist-renderer, ytd-channel-renderer"
        );
        if (host) host.classList.add("blocked");
        // If every card in a shelf is blocked, hide the whole shelf (including its
        // "Latest from ..." header), otherwise an empty shell with a title remains.
        const shelf = el.closest("ytd-shelf-renderer");
        if (
            shelf &&
            [...shelf.querySelectorAll(LOCKUP_SELECTOR)].every(c => c.classList.contains("blocked"))
        ) {
            shelf.classList.add("blocked");
        }
    } else {
        el.classList.remove("blocked");
        el.style.removeProperty("display");
        const shelf = el.closest("ytd-shelf-renderer");
        if (shelf) shelf.classList.remove("blocked");
    }
}

// Restore the native "X" block button on 2026 lockup cards. Reuses the
// extension's own createBlockBtnElement / blockUserChannel so settings
// (button size/color) and the add-to-blacklist + rescan flow stay identical.
function ensureBlockButton(el) {
    if (el.classList.contains("blocked")) return;
    if (el.querySelector(".cb_block_button")) return;
    // Find the anchor to insert before: prefer the channel link, but
    // collaboration videos have no channel link at all — fall back to the
    // first metadata text span (e.g. "PIVOT CAREER" in the byline row).
    let anchor = [...el.querySelectorAll('a[href^="/@"]')].find(a => (a.textContent || "").trim());
    if (!anchor) {
        anchor = el.querySelector(
            ".ytContentMetadataViewModelMetadataText, " +
            ".yt-content-metadata-view-model__metadata-text"
        );
    }
    if (!anchor) return;
    // Prefer untranslated title: 沉浸式翻译 rewrites textContent but not title.
    let name = (anchor.getAttribute("title") || "").trim();
    if (!name) {
        const heading = anchor.closest("h3[title], [title]");
        name = (heading?.getAttribute("title") || "").trim();
    }
    if (!name) name = (anchor.textContent || "").trim();
    if (!name) return;
    const btn = createBlockBtnElement(name);
    btn.addEventListener("click", ev => {
        ev.preventDefault();
        ev.stopPropagation();
        blockUserChannel(name);
    });
    anchor.insertAdjacentElement("beforebegin", btn);
}

function scanLockups(root, force) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll(LOCKUP_SELECTOR).forEach(el => {
        applyLockup(el, force);
        ensureBlockButton(el);
    });
    scanPostShelves(root, force);
    scanShortsShelves(root, force);
}

// --- "Latest posts from ..." shelves built from ytd-post-renderer ---
const postSeen = new WeakMap();

function postAuthorCandidates(post) {
    const out = new Set();
    post.querySelectorAll("a#author-text, #author a, #author-name a").forEach(a => addCandidate(out, a.textContent));
    post.querySelectorAll("img[alt]").forEach(img => addCandidate(out, img.getAttribute("alt")));
    post.querySelectorAll('a[href^="/@"]').forEach(a => {
        const m = (a.getAttribute("href") || "").match(/^\/@([^/?#]+)/);
        if (m) addCandidate(out, m[1]);
    });
    return [...out];
}

async function isPostBlocked(post) {
    for (const name of postAuthorCandidates(post)) {
        try {
            if (await isBlocked({ userChannelName: name })) return true;
        } catch {
            // Service worker may still be waking up; ignore transient errors.
        }
    }
    return false;
}

async function applyPostShelf(shelf, force) {
    const posts = [...shelf.querySelectorAll("ytd-post-renderer, ytd-backstage-post-renderer")];
    if (!posts.length) return;
    const sig = posts.map(p => postAuthorCandidates(p).join(",")).join(";");
    if (!force && postSeen.get(shelf) === sig) return;
    postSeen.set(shelf, sig);
    const results = await Promise.all(posts.map(p => isPostBlocked(p)));
    if (results.every(Boolean)) shelf.classList.add("blocked");
    else shelf.classList.remove("blocked");
}

function scanPostShelves(root, force) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("ytd-shelf-renderer").forEach(s => applyPostShelf(s, force));
}

// --- "Shorts" shelves built from grid-shelf-view-model ---
const shortsSeen = new WeakMap();
let hideGenericShorts = true; // default: hide generic "Shorts" sections

async function loadShortsSetting() {
    try {
        const r = await chrome.storage.local.get("settings");
        if (r.settings && typeof r.settings.hideGenericShorts === "boolean") {
            hideGenericShorts = r.settings.hideGenericShorts;
        }
    } catch {
        // storage not ready yet; keep default
    }
}

// React live when the setting is toggled in the options page.
try {
    chrome.storage.onChanged.addListener((changes, area) => {
        if (area === "local" && changes.settings && changes.settings.newValue) {
            const s = changes.settings.newValue;
            if (typeof s.hideGenericShorts === "boolean") {
                hideGenericShorts = s.hideGenericShorts;
                scanShortsShelves(document, true);
            }
        }
    });
} catch {
    // ignore
}

function shortsChannelCandidates(shelf) {
    const out = new Set();
    const h = shelf.querySelector("h2, [role='heading']");
    if (!h) return [...out];
    const text = (h.textContent || "").trim();
    // Support both English "from" and Chinese "来自" (translation extensions).
    const m = text.match(/(?:from|来自)\s+(.+)$/i);
    if (m) addCandidate(out, m[1]);
    return [...out];
}

async function applyShortsShelf(shelf, force) {
    // Only grid shelves that actually contain Shorts cards.
    if (!shelf.querySelector("ytm-shorts-lockup-view-model-v2, ytm-shorts-lockup-view-model, ytd-reel-item-renderer")) return;
    const h = shelf.querySelector("h2, [role='heading']");
    const text = (h ? h.textContent : "").trim();
    const cands = shortsChannelCandidates(shelf);
    const sig = text + "|" + hideGenericShorts;
    if (!force && shortsSeen.get(shelf) === sig) return;
    shortsSeen.set(shelf, sig);

    // "Latest Shorts from X" shelves: filter by channel blacklist.
    if (cands.length) {
        for (const name of cands) {
            try {
                if (await isBlocked({ userChannelName: name })) {
                    shelf.classList.add("blocked");
                    return;
                }
            } catch {
                // Service worker may still be waking up; ignore transient errors.
            }
        }
        shelf.classList.remove("blocked");
        return;
    }

    // Generic "Shorts" shelf (mixed channels, no channel identity): obey the toggle.
    if (hideGenericShorts && /shorts/i.test(text)) {
        shelf.classList.add("blocked");
    } else {
        shelf.classList.remove("blocked");
    }
}

function scanShortsShelves(root, force) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("grid-shelf-view-model").forEach(s => applyShortsShelf(s, force));
}

function startLockupAdapter() {
    loadShortsSetting().then(() => scanShortsShelves(document, true));
    scanLockups(document, false);
    const observer = new MutationObserver(records => {
        for (const record of records) {
            for (const node of record.addedNodes) {
                if (node.nodeType !== 1) continue;
                if (node.matches && node.matches(LOCKUP_SELECTOR)) { applyLockup(node, false); ensureBlockButton(node); }
                if (node.querySelectorAll) {
                    scanLockups(node, false);
                    if (node.matches) {
                        if (node.matches("ytd-shelf-renderer")) applyPostShelf(node, false);
                        if (node.matches("grid-shelf-view-model")) applyShortsShelf(node, false);
                    }
                }
            }
        }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });

    chrome.runtime.onMessage.addListener(message => {
        if (
            message &&
            message.receiver === CommunicationRole.CONTENT_SCRIPT &&
            message.type === MessageType.STORAGE_CHANGED
        ) {
            scanLockups(document, true);
            scanPostShelves(document, true);
            scanShortsShelves(document, true);
        }
    });
}

if (document.documentElement) startLockupAdapter();
else document.addEventListener("DOMContentLoaded", startLockupAdapter);
