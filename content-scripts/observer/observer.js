"use strict";
class Observer {
    target;
    observerOptions;
    subObserver;
    activeMutationObserver = [];
    isBlockedValidators = [];
    constructor(targetSelector, observerOptions, subObserver) {
        this.target = targetSelector;
        this.observerOptions = observerOptions;
        this.subObserver = subObserver ?? [];
        this.addObserver();
    }
    disconnect() {
        while (this.activeMutationObserver.length > 0) {
            this.activeMutationObserver.pop()?.disconnect();
        }
    }
    update() {
        for (let index = 0; index < this.isBlockedValidators.length; index++) {
            this.isBlockedValidators[index]();
        }
    }
    async addObserver() {
        const element = typeof this.target === "string" ? await getElement(this.target) : this.target;
        for (let index = 0; index < element.children.length; index++) {
            this.handleChild(element.children[index]);
        }
        const mainMutationObserver = new MutationObserver((mutationRecords) => {
            for (let index = 0; index < mutationRecords.length; index++) {
                const mutationRecord = mutationRecords[index];
                if (mutationRecord.type === "childList") {
                    for (let index = 0; index < mutationRecord.addedNodes.length; index++) {
                        this.handleChild(mutationRecord.addedNodes[index]);
                    }
                }
            }
        });
        mainMutationObserver.observe(element, { childList: true });
        this.activeMutationObserver.push(mainMutationObserver);
    }
    handleChild(child) {
        // Check for sub observer
        for (let index = 0; index < this.subObserver.length; index++) {
            const subObserver = this.subObserver[index];
            if (child.matches(subObserver.targetSelector)) {
                getElement(subObserver.anchorSelector, child).then((target) => {
                    activeObserver.push(new Observer(target, subObserver.observerOptions ?? this.observerOptions, subObserver.subObserver));
                });
            }
        }
        for (let index = 0; index < this.observerOptions.length; index++) {
            const observerOption = this.observerOptions[index];
            if (child.matches(observerOption.anchorSelector)) {
                this.addCharacterDataSelector(child, observerOption);
            }
        }
    }
    async addCharacterDataSelector(element, observerOption) {
        let userChannelName;
        let videoTitle;
        let commentContent;
        const checkIfElementIsBlocked = async () => {
            const blocked = await isBlocked({ userChannelName, videoTitle, commentContent });
            element.classList.toggle("blocked", blocked);
        };
        this.isBlockedValidators.push(checkIfElementIsBlocked);
        element.querySelectorAll("button[class='cb_block_button']").forEach((blockButton) => {
            blockButton.remove();
        });
        if (observerOption.userChannelName !== undefined) {
            const elementAndIndex = await getElementFromList(observerOption.userChannelName, element);
            const userChannelNameElement = elementAndIndex.element;
            let button = createBlockBtnElement("");
            button.addEventListener("click", (mouseEvent) => {
                mouseEvent.preventDefault();
                mouseEvent.stopPropagation();
                if (userChannelName !== undefined) {
                    blockUserChannel(userChannelName);
                }
            });
            if (observerOption.insertBlockBtn) {
                observerOption.insertBlockBtn[elementAndIndex.index](element, userChannelNameElement, button);
            }
            else {
                userChannelNameElement.insertAdjacentElement("beforebegin", button);
            }
            const handleUserChannelName = () => {
                userChannelName = userChannelNameElement.textContent ?? undefined;
                if (userChannelName !== undefined &&
                    observerOption.transformChannelName !== undefined &&
                    observerOption.transformChannelName[elementAndIndex.index] !== undefined) {
                    userChannelName = observerOption.transformChannelName[elementAndIndex.index](userChannelName);
                }
                button.setAttribute("title", "Block '" + userChannelName + "' (Channel Blocker)");
                checkIfElementIsBlocked();
            };
            const mutationObserver = new MutationObserver(handleUserChannelName);
            mutationObserver.observe(userChannelNameElement, { childList: true, subtree: true, characterData: true });
            this.activeMutationObserver.push(mutationObserver);
            handleUserChannelName();
        }
        if (observerOption.videoTitle !== undefined) {
            const elementAndIndex = await getElementFromList(observerOption.videoTitle, element);
            const videoTitleElement = elementAndIndex.element;
            const handleVideoTitle = () => {
                videoTitle = videoTitleElement.textContent ?? undefined;
                checkIfElementIsBlocked();
            };
            const mutationObserver = new MutationObserver(handleVideoTitle);
            mutationObserver.observe(videoTitleElement, { childList: true, subtree: true, characterData: true });
            this.activeMutationObserver.push(mutationObserver);
            handleVideoTitle();
        }
        if (observerOption.commentContent !== undefined) {
            const elementAndIndex = await getElementFromList(observerOption.commentContent, element);
            const commentContentElement = elementAndIndex.element;
            const handleCommentContent = () => {
                commentContent = commentContentElement.textContent ?? undefined;
                checkIfElementIsBlocked();
            };
            const mutationObserver = new MutationObserver(handleCommentContent);
            mutationObserver.observe(commentContentElement, { childList: true, subtree: true, characterData: true });
            this.activeMutationObserver.push(mutationObserver);
            handleCommentContent();
        }
        if (observerOption.embeddedObserver !== undefined) {
            const target = element.querySelector(observerOption.embeddedObserver);
            if (target !== null) {
                activeObserver.push(new Observer(target, this.observerOptions, this.subObserver));
            }
        }
    }
}
