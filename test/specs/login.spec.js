/**
 * Login Tests
 * Tests for ParentApp login functionality
 */

const LoginPage = require('../pageobjects/login.page');

describe('ParentApp - Login Tests', () => {
    
    beforeEach(async () => {
        // App is already open from capabilities
        // Add any pre-test setup here
    });

    it('should display login page', async () => {
        const isDisplayed = await LoginPage.isLoginPageDisplayed();
        expect(isDisplayed).toBe(true);
    });

    it('should login with valid credentials', async () => {
        await LoginPage.login('parent@example.com', 'Password123');
        
        // Wait for next screen (home/dashboard)
        // Add assertion for successful login
        await browser.pause(2000);
    });

    it('should show error with invalid email', async () => {
        await LoginPage.enterEmail('invalid-email');
        await LoginPage.enterPassword('password123');
        await LoginPage.clickLogin();
        
        const errorMessage = await LoginPage.getErrorText();
        expect(errorMessage).toContain('Invalid email');
    });

    it('should show error with empty password', async () => {
        await LoginPage.enterEmail('parent@example.com');
        await LoginPage.clickLogin();
        
        const errorMessage = await LoginPage.getErrorText();
        expect(errorMessage).toContain('Password required');
    });

    it('should navigate to forgot password', async () => {
        await LoginPage.click('~forgotPassword');
        
        // Add assertion for forgot password screen
        await browser.pause(1000);
    });
});
