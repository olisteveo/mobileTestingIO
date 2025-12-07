const BasePage = require('./base.page');

class DashboardPage extends BasePage {
    // iOS Selectors
    get iosMenuButton() { return '~menuButton'; }
    get iosChildCard() { return '~childCard'; }
    get iosNotificationsBadge() { return '~notificationsBadge'; }
    get iosSettingsButton() { return '~settingsButton'; }
    get iosLogoutButton() { return '~logoutButton'; }
    get iosWelcomeText() { return '~welcomeText'; }

    // Android Selectors
    get androidMenuButton() { return 'android=new UiSelector().resourceId("com.parentapp:id/menuButton")'; }
    get androidChildCard() { return 'android=new UiSelector().resourceId("com.parentapp:id/childCard")'; }
    get androidNotificationsBadge() { return 'android=new UiSelector().resourceId("com.parentapp:id/notificationsBadge")'; }
    get androidSettingsButton() { return 'android=new UiSelector().resourceId("com.parentapp:id/settingsButton")'; }
    get androidLogoutButton() { return 'android=new UiSelector().resourceId("com.parentapp:id/logoutButton")'; }
    get androidWelcomeText() { return 'android=new UiSelector().resourceId("com.parentapp:id/welcomeText")'; }

    async waitForDashboard() {
        console.log('Waiting for dashboard to load');
        const selector = this.getPlatformSelector(this.iosWelcomeText, this.androidWelcomeText);
        await this.waitForElement(selector, 10000);
        await driver.pause(1000);
    }

    async isDashboardVisible() {
        const selector = this.getPlatformSelector(this.iosWelcomeText, this.androidWelcomeText);
        try {
            const element = await this.waitForElement(selector, 5000);
            return await element.isDisplayed();
        } catch (e) {
            return false;
        }
    }

    async getChildrenCount() {
        const selector = this.getPlatformSelector(this.iosChildCard, this.androidChildCard);
        const elements = await driver.$$(selector);
        return elements.length;
    }

    async clickChildCard(index = 0) {
        const selector = this.getPlatformSelector(this.iosChildCard, this.androidChildCard);
        const elements = await driver.$$(selector);
        if (elements.length > index) {
            await elements[index].click();
            await driver.pause(1500);
        }
    }

    async hasNotifications() {
        const selector = this.getPlatformSelector(this.iosNotificationsBadge, this.androidNotificationsBadge);
        try {
            const element = await driver.$(selector);
            return await element.isDisplayed();
        } catch (e) {
            return false;
        }
    }

    async openMenu() {
        const selector = this.getPlatformSelector(this.iosMenuButton, this.androidMenuButton);
        await this.click(selector);
        await driver.pause(1000);
    }

    async openSettings() {
        const selector = this.getPlatformSelector(this.iosSettingsButton, this.androidSettingsButton);
        await this.click(selector);
        await driver.pause(1500);
    }

    async logout() {
        await this.openMenu();
        const selector = this.getPlatformSelector(this.iosLogoutButton, this.androidLogoutButton);
        await this.click(selector);
        await driver.pause(2000);
    }
}

module.exports = new DashboardPage();
