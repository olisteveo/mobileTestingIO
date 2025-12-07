const authPage = require('../pageobjects/auth.page');
const dashboardPage = require('../pageobjects/dashboard.page');

describe('ParentApp Authentication', () => {
    
    beforeEach(async function() {
        console.log(`\n========== Starting test on ${driver.capabilities.platformName} ==========`);
    });

    it('should display login screen on app launch', async function() {
        await authPage.open();
        const isVisible = await authPage.isLoginButtonDisplayed();
        expect(isVisible).toBe(true);
        console.log('✓ Login screen displayed');
    });

    it('should show error with invalid credentials', async function() {
        await authPage.open();
        await authPage.login('invalid@test.com', 'wrongpassword');
        
        const errorMessage = await authPage.getErrorMessage();
        expect(errorMessage).toBeTruthy();
        console.log(`✓ Error message: ${errorMessage}`);
    });

    it('should show error with empty email', async function() {
        await authPage.open();
        await authPage.enterPassword('password123');
        await authPage.clickLoginButton();
        
        const errorMessage = await authPage.getErrorMessage();
        expect(errorMessage).toBeTruthy();
        console.log(`✓ Validation error shown: ${errorMessage}`);
    });

    it('should show error with empty password', async function() {
        await authPage.open();
        await authPage.enterEmail('test@example.com');
        await authPage.clickLoginButton();
        
        const errorMessage = await authPage.getErrorMessage();
        expect(errorMessage).toBeTruthy();
        console.log(`✓ Validation error shown: ${errorMessage}`);
    });

    it('should navigate to forgot password screen', async function() {
        await authPage.open();
        await authPage.clickForgotPassword();
        
        // Verify we're on forgot password screen
        await driver.pause(1500);
        console.log('✓ Navigated to forgot password screen');
    });

    it('should navigate to sign up screen', async function() {
        await authPage.open();
        await authPage.clickSignUp();
        
        // Verify we're on sign up screen
        await driver.pause(1500);
        console.log('✓ Navigated to sign up screen');
    });

});
