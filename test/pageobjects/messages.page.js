/**
 * ParentApp - Messages Page Object
 * Handles messaging and communication features
 */
const BasePage = require('./base.page');

class MessagesPage extends BasePage {
    get selectors() {
        return this.getPlatformSelectors({
            ios: {
                messageList: '~messageList',
                messageItem: '~messageItem',
                composeButton: '~composeButton',
                searchBox: '~searchMessages'
            },
            android: {
                messageList: 'new UiSelector().resourceId("com.parentapp:id/message_list")',
                messageItem: 'new UiSelector().resourceId("com.parentapp:id/message_item")',
                composeButton: 'new UiSelector().resourceId("com.parentapp:id/compose_btn")',
                searchBox: 'new UiSelector().resourceId("com.parentapp:id/search_messages")'
            }
        });
    }

    /**
     * Wait for messages screen to load
     */
    async waitForMessagesScreen() {
        const messageList = await this.$(this.selectors.messageList);
        await messageList.waitForDisplayed({ timeout: 5000 });
    }

    /**
     * Get count of messages
     */
    async getMessageCount() {
        const messages = await this.$$(this.selectors.messageItem);
        return messages.length;
    }

    /**
     * Open first message
     */
    async openFirstMessage() {
        const messages = await this.$$(this.selectors.messageItem);
        if (messages.length > 0) {
            await messages[0].click();
            await driver.pause(500);
        }
    }

    /**
     * Tap compose button
     */
    async tapCompose() {
        const composeBtn = await this.$(this.selectors.composeButton);
        await composeBtn.waitForDisplayed({ timeout: 3000 });
        await composeBtn.click();
        await driver.pause(300);
    }

    /**
     * Search messages
     */
    async searchMessages(query) {
        const searchBox = await this.$(this.selectors.searchBox);
        await searchBox.click();
        await searchBox.setValue(query);
        await driver.pause(500);
    }
}

module.exports = new MessagesPage();
