"use strict";
/**
 * Asynchronously retrieves an element matching the provided query selector.
 *
 * @param querySelector The selector used to query for the desired element.
 * @returns A Promise that resolves with the found element.
 */
function getElement(querySelector, rootElement) {
    const root = rootElement ?? document;
    return new Promise((resolve) => {
        let searchedElement = root.querySelector(querySelector);
        if (searchedElement !== null)
            return resolve(searchedElement);
        const observerOptions = {
            childList: true,
            subtree: true,
        };
        const observer = new MutationObserver(() => {
            let searchedElement = root.querySelector(querySelector);
            if (searchedElement !== null) {
                observer.disconnect();
                return resolve(searchedElement);
            }
        });
        observer.observe(document.body, observerOptions);
    });
}
function findElementInList(querySelectors, rootElement) {
    const root = rootElement ?? document;
    for (let index = 0; index < querySelectors.length; index++) {
        const candidates = root.querySelectorAll(querySelectors[index]);
        // YouTube renders two channel-name nodes per search result (legacy
        // ytd-channel-name and new yt-text-view-model). One of them often has
        // the `hidden` attribute while the other is the visible one, so pick
        // the first candidate that is actually rendered.
        for (const candidate of candidates) {
            if (candidate.checkVisibility?.({ checkVisibilityCSS: true }) ?? candidate.offsetParent !== null) {
                return { element: candidate, index };
            }
        }
        if (candidates.length > 0) {
            return { element: candidates[0], index };
        }
    }
    return null;
}

function getElementFromList(querySelectors, rootElement) {
    const root = rootElement ?? document;
    return new Promise((resolve) => {
        const found = findElementInList(querySelectors, root);
        if (found !== null)
            return resolve(found);
        const observerOptions = {
            childList: true,
            subtree: true,
        };
        const observer = new MutationObserver(() => {
            const found = findElementInList(querySelectors, root);
            if (found !== null) {
                observer.disconnect();
                return resolve(found);
            }
        });
        observer.observe(document.body, observerOptions);
    });
}
