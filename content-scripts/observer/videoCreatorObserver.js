"use strict";
class VideoCreatorObserver extends Observer {
    constructor() {
        super("", []);
    }
    async addObserver() {
        const ownerElement = (await getElement("#owner"));
        ownerElement.querySelectorAll("button[class='cb_block_button cb_large']").forEach((blockButton) => {
            blockButton.remove();
        });
        const channelNameElement = (await getElement("ytd-channel-name a", ownerElement));
        let userChannelName = channelNameElement.textContent;
        let button = createBlockBtnElement("");
        button.setAttribute("title", "Block '" + userChannelName + "' (Channel Blocker)");
        button.classList.add("cb_large");
        button.addEventListener("click", (mouseEvent) => {
            mouseEvent.preventDefault();
            mouseEvent.stopPropagation();
            if (userChannelName !== null) {
                blockUserChannel(userChannelName);
            }
        });
        ownerElement.insertAdjacentElement("beforeend", button);
        const mainMutationObserver = new MutationObserver((mutationRecords) => {
            userChannelName = channelNameElement.textContent;
            button.setAttribute("title", "Block '" + userChannelName + "' (Channel Blocker)");
        });
        mainMutationObserver.observe(channelNameElement, { childList: true });
        this.activeMutationObserver.push(mainMutationObserver);
    }
}
