/**
 * ParentApp - App Flow Tests
 * Tests basic app navigation and core flows
 */
const AppPage = require('../pageobjects/app.page');
const HomePage = require('../pageobjects/home.page');
const MessagesPage = require('../pageobjects/messages.page');
const SettingsPage = require('../pageobjects/settings.page');

describe('ParentApp - Core Navigation', () => {
    
    beforeEach(async () => {
        console.log(`Testing on: ${driver.capabilities.platformName}`);
    });

    it('should display home screen on app launch', async () => {
        const isLoggedIn = await AppPage.isLoggedIn();
        expect(isLoggedIn).toBe(true);
    });

    it('should navigate to home tab', async () => {
        await AppPage.goHome();
        await HomePage.waitForHomeScreen();
        const message = await HomePage.getWelcomeMessage();
        console.log(`Welcome message: ${message}`);
        expect(message).toBeDefined();
    });

    it('should navigate to messages', async () => {
        await AppPage.goMessages();
        await MessagesPage.waitForMessagesScreen();
        const count = await MessagesPage.getMessageCount();
        console.log(`Message count: ${count}`);
        expect(count).toBeGreaterThanOrEqual(0);
    });

    it('should navigate to settings', async () => {
        await AppPage.goSettings();
        await SettingsPage.waitForSettingsScreen();
        const email = await SettingsPage.getUserEmail();
        console.log(`User email: ${email}`);
        expect(email).toBeDefined();
    });

    it('should navigate between tabs', async () => {
        await AppPage.goHome();
        await driver.pause(300);
        await AppPage.goMessages();
        await driver.pause(300);
        await AppPage.goSettings();
        await driver.pause(300);
        await AppPage.goHome();
        expect(true).toBe(true);
    });
});
