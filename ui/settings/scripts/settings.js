import { CommunicationRole, MessageType, SettingsDesign } from "./enums.js";
const modeDropdown = document.getElementById("mode-dropdown");
const btnColorInput = document.getElementById("block-btn-color-picker");
const btnSizeSlider = document.getElementById("btn-size-slider");
const popupCheckbox = document.getElementById("popup-checkbox");
const showBtnCheckbox = document.getElementById("show-btn-checkbox");
const hideShortsCheckbox = document.getElementById("hide-shorts-checkbox");
const animationSpeedSlider = document.getElementById("animation-speed-slider");
const resetBtn = document.getElementById("reset-appearance-btn");
let defaultStorage = {
    version: "0",
    settings: {
        design: SettingsDesign.DETECT,
        advancedView: false,
        openPopup: false,
        buttonVisible: true,
        hideGenericShorts: true,
        buttonColor: "#717171",
        buttonSize: 142,
        animationSpeed: 200,
    },
};
let settings = { ...defaultStorage.settings };
loadSettingsDataFromStorage();
export function loadSettingsDataFromStorage() {
    chrome.storage.local.get(defaultStorage).then((result) => {
        const storageObject = result;
        console.log("Loaded stored data", storageObject);
        if (storageObject.version === "0") {
            // Should not be possible because the service worker converts / fills the storage
        }
        else {
            settings = storageObject.settings;
        }
        updateUI();
    });
}
function updateUI() {
    updateColorScheme();
    updateBtnColor();
    updateBtnSize();
    updatePopup();
    updateShowBtn();
    updateHideShorts();
    updateAnimationSpeed();
}
function updateColorScheme() {
    document.body.classList.toggle("detect-scheme", settings.design === SettingsDesign.DETECT);
    document.body.classList.toggle("dark-scheme", settings.design === SettingsDesign.DARK);
    modeDropdown.value = `${settings.design}`;
}
function updateBtnColor() {
    btnColorInput.value = settings.buttonColor;
}
function updateBtnSize() {
    btnSizeSlider.value = `${settings.buttonSize}`;
}
function updatePopup() {
    popupCheckbox.checked = settings.openPopup;
}
function updateShowBtn() {
    showBtnCheckbox.checked = settings.buttonVisible;
}
function updateHideShorts() {
    hideShortsCheckbox.checked = settings.hideGenericShorts !== false;
}
function updateAnimationSpeed() {
    animationSpeedSlider.value = `${settings.animationSpeed}`;
}
export function initAppearanceUI() {
    modeDropdown.addEventListener("change", () => {
        settings.design = Number(modeDropdown.value);
        chrome.storage.local.set({ settings });
        updateColorScheme();
    });
    btnColorInput.addEventListener("change", () => {
        settings.buttonColor = btnColorInput.value;
        chrome.storage.local.set({ settings });
        updateBtnColor();
        sendSettingChangedMessage();
    });
    btnSizeSlider.addEventListener("change", () => {
        settings.buttonSize = Number(btnSizeSlider.value);
        chrome.storage.local.set({ settings });
        updateBtnSize();
        sendSettingChangedMessage();
    });
    popupCheckbox.addEventListener("change", () => {
        settings.openPopup = popupCheckbox.checked;
        chrome.storage.local.set({ settings });
        updatePopup();
    });
    showBtnCheckbox.addEventListener("change", () => {
        settings.buttonVisible = showBtnCheckbox.checked;
        chrome.storage.local.set({ settings });
        updateShowBtn();
        sendSettingChangedMessage();
    });
    hideShortsCheckbox.addEventListener("change", () => {
        settings.hideGenericShorts = hideShortsCheckbox.checked;
        chrome.storage.local.set({ settings });
        updateHideShorts();
        sendSettingChangedMessage();
    });
    animationSpeedSlider.addEventListener("change", () => {
        settings.animationSpeed = Number(animationSpeedSlider.value);
        chrome.storage.local.set({ settings });
        updateAnimationSpeed();
        sendSettingChangedMessage();
    });
    resetBtn.addEventListener("click", () => {
        settings = { ...defaultStorage.settings };
        chrome.storage.local.set({ settings });
        updateUI();
        sendSettingChangedMessage();
    });
}
function sendSettingChangedMessage() {
    const message = {
        sender: CommunicationRole.SETTINGS,
        receiver: CommunicationRole.SERVICE_WORKER,
        type: MessageType.SETTINGS_CHANGED,
        content: {
            buttonVisible: settings.buttonVisible,
            buttonColor: settings.buttonColor,
            buttonSize: settings.buttonSize,
            animationSpeed: settings.animationSpeed,
            hideGenericShorts: settings.hideGenericShorts,
        },
    };
    chrome.runtime.sendMessage(message);
}
