const BasePage = require('./base.page');

class AuthPage extends BasePage {
    // iOS Selectors
    get iosEmailInput() { return '~emailInput'; }
    get iosPasswordInput() { return '~passwordInput'; }
    get iosLoginButton() { return '~loginButton'; }
    get iosForgotPasswordButton() { return '~forgotPasswordButton'; }
    get iosSignUpButton() { return '~signUpButton'; }
    get iosErrorAlert() { return '~errorAlert'; }

    // Android Selectors
    get androidEmailInput() { return 'android=new UiSelector().resourceId("com.parentapp:id/emailInput")'; }
    get androidPasswordInput() { return 'android=new UiSelector().resourceId("com.parentapp:id/passwordInput")'; }
    get androidLoginButton() { return 'android=new UiSelector().resourceId("com.parentapp:id/loginButton")'; }
    get androidForgotPasswordButton() { return 'android=new UiSelector().resourceId("com.parentapp:id/forgotPasswordButton")'; }
    get androidSignUpButton() { return 'android=new UiSelector().resourceId("com.parentapp:id/signUpButton")'; }
    get androidErrorAlert() { return 'android=new UiSelector().resourceId("com.parentapp:id/errorAlert")'; }

    async open() {
        console.log('Opening ParentApp login screen');
        // App should open to login by default
        await driver.pause(2000);
    }

    async login(email, password) {
        console.log(`Logging in with email: ${email}`);
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

    async enterEmail(email) {
        const selector = this.getPlatformSelector(this.iosEmailInput, this.androidEmailInput);
        await this.click(selector);
        await this.clearAndTypeValue(selector, email);
    }

    async enterPassword(password) {
        const selector = this.getPlatformSelector(this.iosPasswordInput, this.androidPasswordInput);
        await this.click(selector);
        await this.clearAndTypeValue(selector, password);
    }

    async clickLoginButton() {
        const selector = this.getPlatformSelector(this.iosLoginButton, this.androidLoginButton);
        await this.click(selector);
        await driver.pause(2000); // Wait for navigation
    }

    async clickForgotPassword() {
        const selector = this.getPlatformSelector(this.iosForgotPasswordButton, this.androidForgotPasswordButton);
        await this.click(selector);
    }

    async clickSignUp() {
        const selector = this.getPlatformSelector(this.iosSignUpButton, this.androidSignUpButton);
        await this.click(selector);
    }

    async getErrorMessage() {
        const selector = this.getPlatformSelector(this.iosErrorAlert, this.androidErrorAlert);
        try {
            const element = await this.waitForElement(selector);
            return await element.getText();
        } catch (e) {
            return null;
        }
    }

    async isLoginButtonDisplayed() {
        const selector = this.getPlatformSelector(this.iosLoginButton, this.androidLoginButton);
        try {
            const element = await this.waitForElement(selector);
            return await element.isDisplayed();
        } catch (e) {
            return false;
        }
    }
}

module.exports = new AuthPage();
