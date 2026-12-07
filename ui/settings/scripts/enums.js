export var MessageType;
(function (MessageType) {
    MessageType[MessageType["ADD_BLOCKING_RULE"] = 0] = "ADD_BLOCKING_RULE";
    MessageType[MessageType["REMOVE_BLOCKING_RULE"] = 1] = "REMOVE_BLOCKING_RULE";
    MessageType[MessageType["IS_BLOCKED"] = 2] = "IS_BLOCKED";
    MessageType[MessageType["STORAGE_CHANGED"] = 3] = "STORAGE_CHANGED";
    MessageType[MessageType["REQUEST_SETTINGS"] = 4] = "REQUEST_SETTINGS";
    MessageType[MessageType["SETTINGS_CHANGED"] = 5] = "SETTINGS_CHANGED";
})(MessageType || (MessageType = {}));
export var CommunicationRole;
(function (CommunicationRole) {
    CommunicationRole[CommunicationRole["SERVICE_WORKER"] = 0] = "SERVICE_WORKER";
    CommunicationRole[CommunicationRole["CONTENT_SCRIPT"] = 1] = "CONTENT_SCRIPT";
    CommunicationRole[CommunicationRole["SETTINGS"] = 2] = "SETTINGS";
})(CommunicationRole || (CommunicationRole = {}));
export var SettingsDesign;
(function (SettingsDesign) {
    SettingsDesign[SettingsDesign["DETECT"] = 0] = "DETECT";
    SettingsDesign[SettingsDesign["DARK"] = 1] = "DARK";
    SettingsDesign[SettingsDesign["LICHT"] = 2] = "LICHT";
})(SettingsDesign || (SettingsDesign = {}));
export var SettingsState;
(function (SettingsState) {
    SettingsState[SettingsState["BLOCKED_CHANNELS"] = 0] = "BLOCKED_CHANNELS";
    SettingsState[SettingsState["BLOCKED_TITLES"] = 1] = "BLOCKED_TITLES";
    SettingsState[SettingsState["BLOCKED_NAMES"] = 2] = "BLOCKED_NAMES";
    SettingsState[SettingsState["BLOCKED_COMMENTS"] = 3] = "BLOCKED_COMMENTS";
    SettingsState[SettingsState["EXCLUDED_CHANNELS"] = 4] = "EXCLUDED_CHANNELS";
    SettingsState[SettingsState["APPEARANCE"] = 5] = "APPEARANCE";
    SettingsState[SettingsState["IMPORT_EXPORT"] = 6] = "IMPORT_EXPORT";
    SettingsState[SettingsState["ABOUT"] = 7] = "ABOUT";
    SettingsState[SettingsState["FAQ"] = 8] = "FAQ";
    SettingsState[SettingsState["HIDE_SHORTS"] = 9] = "HIDE_SHORTS";
})(SettingsState || (SettingsState = {}));
