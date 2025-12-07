/**
 * ParentApp - Main Application Page Object
 * Handles common app navigation and shared elements
 */
const BasePage = require('./base.page');

class AppPage extends BasePage {
    /**
     * App-specific selectors vary by platform
     */
    get selectors() {
        return this.getPlatformSelectors({
            // iOS selectors
            ios: {
                homeTab: '~homeTab',
                messagesTab: '~messagesTab',
                settingsTab: '~settingsTab',
                backButton: '~backButton',
                navigationBar: 'XCUIElementTypeNavigationBar'
            },
            // Android selectors
            android: {
                homeTab: 'new UiSelector().resourceId("com.parentapp:id/home_tab")',
                messagesTab: 'new UiSelector().resourceId("com.parentapp:id/messages_tab")',
                settingsTab: 'new UiSelector().resourceId("com.parentapp:id/settings_tab")',
                backButton: 'new UiSelector().description("Back")',
                navigationBar: 'new UiSelector().resourceId("com.parentapp:id/bottom_nav")'
            }
        });
    }

    /**
     * Navigate to home screen
     */
    async goHome() {
        const homeTab = await this.$(this.selectors.homeTab);
        await homeTab.waitForDisplayed({ timeout: 5000 });
        await homeTab.click();
        await driver.pause(500);
    }

    /**
     * Navigate to messages
     */
    async goMessages() {
        const messagesTab = await this.$(this.selectors.messagesTab);
        await messagesTab.waitForDisplayed({ timeout: 5000 });
        await messagesTab.click();
        await driver.pause(500);
    }

    /**
     * Navigate to settings
     */
    async goSettings() {
        const settingsTab = await this.$(this.selectors.settingsTab);
        await settingsTab.waitForDisplayed({ timeout: 5000 });
        await settingsTab.click();
        await driver.pause(500);
    }

    /**
     * Go back
     */
    async goBack() {
        try {
            const backButton = await this.$(this.selectors.backButton);
            if (await backButton.isDisplayed()) {
                await backButton.click();
                await driver.pause(300);
            }
        } catch (e) {
            console.log('Back button not available');
        }
    }

    /**
     * Verify user is logged in
     */
    async isLoggedIn() {
        try {
            await this.$(this.selectors.homeTab).waitForDisplayed({ timeout: 3000 });
            return true;
        } catch (e) {
            return false;
        }
    }
}

module.exports = new AppPage();
