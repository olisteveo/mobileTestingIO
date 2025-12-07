/**
 * ParentApp - Home Page Object
 * Handles home screen elements and interactions
 */
const BasePage = require('./base.page');

class HomePage extends BasePage {
    get selectors() {
        return this.getPlatformSelectors({
            ios: {
                welcomeText: '~welcomeText',
                childCard: '~childCard',
                announcements: '~announcementsList',
                refreshButton: '~refreshButton',
                notifications: '~notificationBadge'
            },
            android: {
                welcomeText: 'new UiSelector().resourceId("com.parentapp:id/welcome_text")',
                childCard: 'new UiSelector().resourceId("com.parentapp:id/child_card")',
                announcements: 'new UiSelector().resourceId("com.parentapp:id/announcements_list")',
                refreshButton: 'new UiSelector().resourceId("com.parentapp:id/refresh_button")',
                notifications: 'new UiSelector().resourceId("com.parentapp:id/notification_badge")'
            }
        });
    }

    /**
     * Wait for home screen to load
     */
    async waitForHomeScreen() {
        const welcomeText = await this.$(this.selectors.welcomeText);
        await welcomeText.waitForDisplayed({ timeout: 5000 });
    }

    /**
     * Get welcome message
     */
    async getWelcomeMessage() {
        const welcomeText = await this.$(this.selectors.welcomeText);
        return await welcomeText.getText();
    }

    /**
     * Get number of child cards
     */
    async getChildCount() {
        const children = await this.$$(this.selectors.childCard);
        return children.length;
    }

    /**
     * Tap on first child card
     */
    async selectFirstChild() {
        const children = await this.$$(this.selectors.childCard);
        if (children.length > 0) {
            await children[0].click();
            await driver.pause(500);
        }
    }

    /**
     * Refresh home screen
     */
    async refresh() {
        const refreshButton = await this.$(this.selectors.refreshButton);
        if (await refreshButton.isDisplayed()) {
            await refreshButton.click();
            await driver.pause(1000);
        } else {
            // Fallback: pull to refresh gesture
            await this.swipeDown();
        }
    }

    /**
     * Check if there are notifications
     */
    async hasNotifications() {
        try {
            const badge = await this.$(this.selectors.notifications);
            return await badge.isDisplayed();
        } catch (e) {
            return false;
        }
    }
}

module.exports = new HomePage();
