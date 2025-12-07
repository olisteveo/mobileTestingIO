/**
 * ParentApp - Home Screen Tests
 * Tests home screen functionality and child management
 */
const HomePage = require('../pageobjects/home.page');
const AppPage = require('../pageobjects/app.page');

describe('ParentApp - Home Screen', () => {
    
    beforeEach(async () => {
        await AppPage.goHome();
        await HomePage.waitForHomeScreen();
    });

    it('should display welcome message on home screen', async () => {
        const message = await HomePage.getWelcomeMessage();
        expect(message).toBeDefined();
        expect(message.length).toBeGreaterThan(0);
    });

    it('should display at least one child card', async () => {
        const childCount = await HomePage.getChildCount();
        console.log(`Child count: ${childCount}`);
        expect(childCount).toBeGreaterThanOrEqual(1);
    });

    it('should allow selecting a child', async () => {
        const result = await HomePage.selectFirstChild();
        expect(result).toBe(true);
    });

    it('should have working refresh button', async () => {
        await HomePage.refresh();
        await driver.pause(500);
        const message = await HomePage.getWelcomeMessage();
        expect(message).toBeDefined();
    });

    it('should show notification indicator', async () => {
        const hasNotifications = await HomePage.hasNotifications();
        console.log(`Has notifications: ${hasNotifications}`);
        expect(typeof hasNotifications).toBe('boolean');
    });

    it('should allow multiple child selections', async () => {
        const first = await HomePage.selectFirstChild();
        expect(first).toBe(true);
        
        await driver.pause(300);
        await HomePage.getWelcomeMessage();
        
        const second = await HomePage.selectFirstChild();
        expect(second).toBe(true);
    });

    afterEach(async () => {
        // Optional: Add any cleanup if needed
    });
});
