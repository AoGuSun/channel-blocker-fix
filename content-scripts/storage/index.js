"use strict";
async function isBlocked(content) {
    const message = {
        sender: CommunicationRole.CONTENT_SCRIPT,
        receiver: CommunicationRole.SERVICE_WORKER,
        type: MessageType.IS_BLOCKED,
        content,
    };
    const sending = await sendMessage(message);
    return sending === true;
}
async function blockUserChannel(userChannelName) {
    const message = {
        sender: CommunicationRole.CONTENT_SCRIPT,
        receiver: CommunicationRole.SERVICE_WORKER,
        type: MessageType.ADD_BLOCKING_RULE,
        content: {
            blockedChannel: userChannelName,
        },
    };
    const sending = await sendMessage(message);
}
(async function getSettings() {
    const message = {
        sender: CommunicationRole.CONTENT_SCRIPT,
        receiver: CommunicationRole.SERVICE_WORKER,
        type: MessageType.REQUEST_SETTINGS,
        content: undefined,
    };
    const sending = (await sendMessage(message));
    buttonVisible = sending.buttonVisible;
    buttonColor = sending.buttonColor;
    buttonSize = sending.buttonSize;
    animationSpeed = sending.animationSpeed;
    updateBlockBtnCSS();
})();
async function sendMessage(message) {
    return chrome.runtime.sendMessage(message);
}
