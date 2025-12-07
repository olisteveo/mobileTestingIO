/**
 * Login Page Object
 * Contains selectors and methods for login screen
 */

const BasePage = require('./base.page');

class LoginPage extends BasePage {
    // ============
    // Selectors
    // ============
    
    // iOS selectors
    get iosEmailInput() {
        return $('~emailInput'); // accessibility ID
    }
    
    get iosPasswordInput() {
        return $('~passwordInput');
    }
    
    get iosLoginButton() {
        return $('~loginButton');
    }

    // Android selectors
    get androidEmailInput() {
        return $('id=com.parentapp:id/emailInput');
    }
    
    get androidPasswordInput() {
        return $('id=com.parentapp:id/passwordInput');
    }
    
    get androidLoginButton() {
        return $('id=com.parentapp:id/loginButton');
    }

    // Common selectors
    get errorMessage() {
        return $('~errorMessage') || $('id=com.parentapp:id/errorMessage');
    }

    get forgotPasswordLink() {
        return $('~forgotPassword') || $('id=com.parentapp:id/forgotPassword');
    }

    // ============
    // Methods
    // ============

    /**
     * Get email input based on platform
     */
    getEmailInput() {
        return driver.capabilities.platformName === 'iOS' 
            ? this.iosEmailInput 
            : this.androidEmailInput;
    }

    /**
     * Get password input based on platform
     */
    getPasswordInput() {
        return driver.capabilities.platformName === 'iOS'
            ? this.iosPasswordInput
            : this.androidPasswordInput;
    }

    /**
     * Get login button based on platform
     */
    getLoginButton() {
        return driver.capabilities.platformName === 'iOS'
            ? this.iosLoginButton
            : this.androidLoginButton;
    }

    /**
     * Enter email
     */
    async enterEmail(email) {
        const emailInput = this.getEmailInput();
        await emailInput.setValue(email);
    }

    /**
     * Enter password
     */
    async enterPassword(password) {
        const passwordInput = this.getPasswordInput();
        await passwordInput.setValue(password);
    }

    /**
     * Click login button
     */
    async clickLogin() {
        const loginButton = this.getLoginButton();
        await loginButton.click();
    }

    /**
     * Login with credentials
     */
    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
        await this.pause(2000); // Wait for navigation
    }

    /**
     * Get error message text
     */
    async getErrorText() {
        try {
            return await this.getText('~errorMessage');
        } catch {
            return null;
        }
    }

    /**
     * Check if login page is displayed
     */
    async isLoginPageDisplayed() {
        return await this.isDisplayed(this.iosLoginButton);
    }
}

module.exports = new LoginPage();
