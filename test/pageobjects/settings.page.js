/**
 * ParentApp - Settings Page Object
 * Handles user settings and preferences
 */
const BasePage = require('./base.page');

class SettingsPage extends BasePage {
    get selectors() {
        return this.getPlatformSelectors({
            ios: {
                profileSection: '~profileSection',
                nameField: '~nameField',
                emailField: '~emailField',
                logoutButton: '~logoutButton',
                preferencesSwitch: '~preferencesSwitch'
            },
            android: {
                profileSection: 'new UiSelector().resourceId("com.parentapp:id/profile_section")',
                nameField: 'new UiSelector().resourceId("com.parentapp:id/name_field")',
                emailField: 'new UiSelector().resourceId("com.parentapp:id/email_field")',
                logoutButton: 'new UiSelector().resourceId("com.parentapp:id/logout_btn")',
                preferencesSwitch: 'new UiSelector().resourceId("com.parentapp:id/preferences_switch")'
            }
        });
    }

    /**
     * Wait for settings screen to load
     */
    async waitForSettingsScreen() {
        const profileSection = await this.$(this.selectors.profileSection);
        await profileSection.waitForDisplayed({ timeout: 5000 });
    }

    /**
     * Get user name from settings
     */
    async getUserName() {
        const nameField = await this.$(this.selectors.nameField);
        return await nameField.getText();
    }

    /**
     * Get user email from settings
     */
    async getUserEmail() {
        const emailField = await this.$(this.selectors.emailField);
        return await emailField.getText();
    }

    /**
     * Logout
     */
    async logout() {
        const logoutBtn = await this.$(this.selectors.logoutButton);
        await logoutBtn.waitForDisplayed({ timeout: 3000 });
        await logoutBtn.click();
        await driver.pause(500);
    }

    /**
     * Toggle preferences
     */
    async togglePreferences() {
        const toggle = await this.$(this.selectors.preferencesSwitch);
        await toggle.click();
        await driver.pause(300);
    }
}

module.exports = new SettingsPage();
