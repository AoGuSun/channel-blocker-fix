import { CommunicationRole, MessageType, SettingsState } from "./enums.js";
import { initFaq } from "./faq.js";
import { initNavigation } from "./navigation.js";
import { initAppearanceUI } from "./settings.js";
import { initI18n, onLanguageChange, t } from "./i18n.js";
import { initImportExport } from "./importExport.js";
import { initDonation } from "./donate.js";
const blockedChannelsSelect = document.getElementById("blocked-channels");
const blockedChannelsInput = document.getElementById("blocked-channels-input");
const blockedChannelsAddBtn = document.getElementById("blocked-channels-add-btn");
const blockedChannelsRemoveBtn = document.getElementById("blocked-channels-remove-btn");
const caseInsensitiveRow = document.getElementById("case-insensitive-row");
const caseInsensitiveCheckbox = document.getElementById("case-insensitive-checkbox");
const nav = document.getElementById("main-nav");
const headingElement = document.getElementById("heading");
const rulesSection = document.getElementById("rules-section");
const appearanceSection = document.getElementById("appearance-section");
const importExportSection = document.getElementById("import-export-section");
const aboutSection = document.getElementById("about-section");
const faqSection = document.getElementById("faq-section");
const blockedChannelsNav = document.getElementById("blocked-channels-nav");
const blockedTitlesNav = document.getElementById("blocked-titles-nav");
const blockedNamesNav = document.getElementById("blocked-names-nav");
const blockedCommentsNav = document.getElementById("blocked-comments-nav");
const excludedChannelsNav = document.getElementById("excluded-channels-nav");
const hideShortsNav = document.getElementById("hide-shorts-nav");
const hideShortsSection = document.getElementById("hide-shorts-section");
const appearanceNav = document.getElementById("appearance-nav");
const importExportNav = document.getElementById("import-export-nav");
const aboutNav = document.getElementById("about-nav");
const faqNav = document.getElementById("faq-nav");
const STORAGE_VERSION = "1.0";
let settingsState = SettingsState.BLOCKED_CHANNELS;
let defaultStorage = {
    version: STORAGE_VERSION,
    blockedChannels: [],
    blockedChannelsRegExp: {},
    blockedComments: {},
    blockedVideoTitles: {},
    excludedChannels: [],
};
let blockedChannelsSet = new Set();
let excludedChannels = new Set();
let blockedChannelsRegExp = {};
let blockedComments = {};
let blockedVideoTitles = {};
loadDataFromStorage();
export function loadDataFromStorage() {
    chrome.storage.local.get(defaultStorage).then((result) => {
        const storageObject = result;
        console.log("Loaded stored data", storageObject);
        blockedChannelsSet = new Set();
        excludedChannels = new Set();
        blockedChannelsRegExp = {};
        blockedComments = {};
        blockedVideoTitles = {};
        if (storageObject.version === "0") {
            // This should not happen, because the service worker is converting the old storage / filling it with default values.
        }
        else {
            for (let index = 0; index < storageObject.blockedChannels.length; index++) {
                blockedChannelsSet.add(storageObject.blockedChannels[index]);
            }
            for (let index = 0; index < storageObject.excludedChannels.length; index++) {
                excludedChannels.add(storageObject.excludedChannels[index]);
            }
            blockedChannelsRegExp = storageObject.blockedChannelsRegExp;
            blockedComments = storageObject.blockedComments;
            blockedVideoTitles = storageObject.blockedVideoTitles;
        }
        updateUI();
    });
}
export function setSettingsState(pSettingsState) {
    settingsState = pSettingsState;
    blockedChannelsRemoveBtn.classList.add("outlined");
}
function updateUI() {
    nav.classList.remove("open");
    const showRulesSection = settingsState === SettingsState.BLOCKED_CHANNELS ||
        settingsState === SettingsState.BLOCKED_TITLES ||
        settingsState === SettingsState.BLOCKED_NAMES ||
        settingsState === SettingsState.BLOCKED_COMMENTS ||
        settingsState === SettingsState.EXCLUDED_CHANNELS;
    rulesSection.style.display = showRulesSection ? "" : "none";
    blockedChannelsNav.classList.remove("active");
    blockedTitlesNav.classList.remove("active");
    blockedNamesNav.classList.remove("active");
    blockedCommentsNav.classList.remove("active");
    excludedChannelsNav.classList.remove("active");
    if (showRulesSection) {
        updateRulesUI();
    }
    const showAppearanceSection = settingsState === SettingsState.APPEARANCE;
    appearanceSection.style.display = showAppearanceSection ? "" : "none";
    appearanceNav.classList.toggle("active", showAppearanceSection);
    const showHideShortsSection = settingsState === SettingsState.HIDE_SHORTS;
    hideShortsSection.style.display = showHideShortsSection ? "" : "none";
    hideShortsNav.classList.toggle("active", showHideShortsSection);
    const showImportExportSection = settingsState === SettingsState.IMPORT_EXPORT;
    importExportSection.style.display = showImportExportSection ? "" : "none";
    importExportNav.classList.toggle("active", showImportExportSection);
    const showAboutSection = settingsState === SettingsState.ABOUT;
    aboutSection.style.display = showAboutSection ? "" : "none";
    aboutNav.classList.toggle("active", showAboutSection);
    const showFaqSection = settingsState === SettingsState.FAQ;
    faqSection.style.display = showFaqSection ? "" : "none";
    faqNav.classList.toggle("active", showFaqSection);
}
function updateRulesUI() {
    while (blockedChannelsSelect.firstChild !== null) {
        blockedChannelsSelect.removeChild(blockedChannelsSelect.firstChild);
    }
    switch (settingsState) {
        case SettingsState.BLOCKED_CHANNELS:
            blockedChannelsNav.classList.add("active");
            caseInsensitiveRow.style.display = "none";
            headingElement.innerText = t("rules.heading.blockedChannels");
            blockedChannelsInput.placeholder = t("rules.placeholder.blockedChannels");
            blockedChannelsSet.forEach((channelName) => {
                insertOption(channelName);
            });
            break;
        case SettingsState.BLOCKED_TITLES:
            blockedTitlesNav.classList.add("active");
            caseInsensitiveRow.style.display = "";
            headingElement.innerText = t("rules.heading.blockedTitles");
            blockedChannelsInput.placeholder = t("rules.placeholder.blockedTitles");
            for (const key in blockedVideoTitles) {
                if (Object.prototype.hasOwnProperty.call(blockedVideoTitles, key)) {
                    insertOption(key, blockedVideoTitles[key] !== "");
                }
            }
            break;
        case SettingsState.BLOCKED_NAMES:
            blockedNamesNav.classList.add("active");
            caseInsensitiveRow.style.display = "";
            headingElement.innerText = t("rules.heading.blockedNames");
            blockedChannelsInput.placeholder = t("rules.placeholder.blockedNames");
            for (const key in blockedChannelsRegExp) {
                if (Object.prototype.hasOwnProperty.call(blockedChannelsRegExp, key)) {
                    insertOption(key, blockedChannelsRegExp[key] !== "");
                }
            }
            break;
        case SettingsState.BLOCKED_COMMENTS:
            blockedCommentsNav.classList.add("active");
            caseInsensitiveRow.style.display = "";
            headingElement.innerText = t("rules.heading.blockedComments");
            blockedChannelsInput.placeholder = t("rules.placeholder.blockedComments");
            for (const key in blockedComments) {
                if (Object.prototype.hasOwnProperty.call(blockedComments, key)) {
                    insertOption(key, blockedComments[key] !== "");
                }
            }
            break;
        case SettingsState.EXCLUDED_CHANNELS:
            excludedChannelsNav.classList.add("active");
            caseInsensitiveRow.style.display = "none";
            headingElement.innerText = t("rules.heading.excludedChannels");
            blockedChannelsInput.placeholder = t("rules.placeholder.blockedChannels");
            excludedChannels.forEach((channelName) => {
                insertOption(channelName);
            });
            break;
    }
    blockedChannelsSelect.classList.toggle("larger", blockedChannelsSelect.childElementCount > 4);
    blockedChannelsSelect.classList.toggle("largest", blockedChannelsSelect.childElementCount > 8);
}
function insertOption(value, isCaseInsensitive = false) {
    let option = document.createElement("option");
    option.value = value;
    option.innerText = value;
    option.classList.toggle("case-insensitive", isCaseInsensitive);
    blockedChannelsSelect.insertAdjacentElement("afterbegin", option);
}
function addNewRule() {
    const rule = blockedChannelsInput.value;
    if (rule.trim().length === 0)
        return;
    const message = {
        sender: CommunicationRole.SETTINGS,
        receiver: CommunicationRole.SERVICE_WORKER,
        type: MessageType.ADD_BLOCKING_RULE,
        content: {
            blockedChannel: settingsState === SettingsState.BLOCKED_CHANNELS ? rule : undefined,
            blockingVideoTitleRegExp: settingsState === SettingsState.BLOCKED_TITLES ? rule : undefined,
            blockingChannelRegExp: settingsState === SettingsState.BLOCKED_NAMES ? rule : undefined,
            blockingCommentRegExp: settingsState === SettingsState.BLOCKED_COMMENTS ? rule : undefined,
            excludedChannel: settingsState === SettingsState.EXCLUDED_CHANNELS ? rule : undefined,
            caseInsensitive: caseInsensitiveCheckbox.checked,
        },
    };
    chrome.runtime.sendMessage(message);
    blockedChannelsInput.value = "";
}
function removeRule() {
    let selectedOptions = [];
    for (let index = 0; index < blockedChannelsSelect.options.length; index++) {
        const option = blockedChannelsSelect.options[index];
        if (option.selected)
            selectedOptions.push(option.value);
    }
    const message = {
        sender: CommunicationRole.SETTINGS,
        receiver: CommunicationRole.SERVICE_WORKER,
        type: MessageType.REMOVE_BLOCKING_RULE,
        content: {
            blockedChannel: settingsState === SettingsState.BLOCKED_CHANNELS ? selectedOptions : undefined,
            blockingVideoTitleRegExp: settingsState === SettingsState.BLOCKED_TITLES ? selectedOptions : undefined,
            blockingChannelRegExp: settingsState === SettingsState.BLOCKED_NAMES ? selectedOptions : undefined,
            blockingCommentRegExp: settingsState === SettingsState.BLOCKED_COMMENTS ? selectedOptions : undefined,
            excludedChannel: settingsState === SettingsState.EXCLUDED_CHANNELS ? selectedOptions : undefined,
        },
    };
    chrome.runtime.sendMessage(message);
}
(function initUI() {
    initFaq();
    initNavigation();
    initAppearanceUI();
    initImportExport();
    initDonation();
    // Refresh heading/placeholder text when UI language changes.
    onLanguageChange(() => updateUI());
    initI18n(() => updateUI());
    blockedChannelsSelect.addEventListener("change", (_event) => {
        blockedChannelsRemoveBtn.classList.toggle("outlined", blockedChannelsSelect.value === "");
    });
    blockedChannelsAddBtn.addEventListener("click", addNewRule);
    blockedChannelsInput.addEventListener("keydown", (event) => {
        if (event.key == "Enter")
            addNewRule();
    });
    blockedChannelsRemoveBtn.addEventListener("click", removeRule);
    blockedChannelsNav.addEventListener("click", () => {
        setSettingsState(SettingsState.BLOCKED_CHANNELS);
        updateUI();
    });
    blockedTitlesNav.addEventListener("click", () => {
        setSettingsState(SettingsState.BLOCKED_TITLES);
        updateUI();
    });
    blockedNamesNav.addEventListener("click", () => {
        setSettingsState(SettingsState.BLOCKED_NAMES);
        updateUI();
    });
    blockedCommentsNav.addEventListener("click", () => {
        setSettingsState(SettingsState.BLOCKED_COMMENTS);
        updateUI();
    });
    excludedChannelsNav.addEventListener("click", () => {
        setSettingsState(SettingsState.EXCLUDED_CHANNELS);
        updateUI();
    });
    hideShortsNav.addEventListener("click", () => {
        setSettingsState(SettingsState.HIDE_SHORTS);
        updateUI();
    });
    appearanceNav.addEventListener("click", () => {
        setSettingsState(SettingsState.APPEARANCE);
        updateUI();
    });
    importExportNav.addEventListener("click", () => {
        setSettingsState(SettingsState.IMPORT_EXPORT);
        updateUI();
    });
    aboutNav.addEventListener("click", () => {
        setSettingsState(SettingsState.ABOUT);
        updateUI();
    });
    faqNav.addEventListener("click", () => {
        setSettingsState(SettingsState.FAQ);
        updateUI();
    });
})();
chrome.runtime.onMessage.addListener((message, _sender) => {
    if (message.receiver !== CommunicationRole.SETTINGS)
        return;
    switch (message.type) {
        case MessageType.STORAGE_CHANGED:
            loadDataFromStorage();
            break;
        default:
            break;
    }
});
