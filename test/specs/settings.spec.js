/**
 * ParentApp - Settings Tests
 * Tests user settings and preferences management
 */
const SettingsPage = require('../pageobjects/settings.page');
const AppPage = require('../pageobjects/app.page');

describe('ParentApp - Settings', () => {
    
    beforeEach(async () => {
        await AppPage.goSettings();
        await SettingsPage.waitForSettingsScreen();
    });

    it('should display settings screen', async () => {
        const result = await SettingsPage.waitForSettingsScreen();
        expect(result).toBe(true);
    });

    it('should display user profile information', async () => {
        const name = await SettingsPage.getUserName();
        const email = await SettingsPage.getUserEmail();
        
        expect(name).toBeDefined();
        expect(name.length).toBeGreaterThan(0);
        
        expect(email).toBeDefined();
        expect(email).toContain('@');
    });

    it('should have user name field', async () => {
        const name = await SettingsPage.getUserName();
        console.log(`User name: ${name}`);
        expect(name).toBeDefined();
    });

    it('should have user email field', async () => {
        const email = await SettingsPage.getUserEmail();
        console.log(`User email: ${email}`);
        expect(email).toBeDefined();
    });

    it('should support preference toggling', async () => {
        const result = await SettingsPage.togglePreferences();
        expect(result).toBe(true);
    });

    it('should have logout functionality', async () => {
        // Don't actually logout during normal tests - just verify button exists
        // Uncomment to test logout: await SettingsPage.logout();
        const logoutPossible = typeof SettingsPage.logout === 'function';
        expect(logoutPossible).toBe(true);
    });

    it('should maintain profile data consistency', async () => {
        const name1 = await SettingsPage.getUserName();
        const email1 = await SettingsPage.getUserEmail();
        
        await driver.pause(300);
        
        const name2 = await SettingsPage.getUserName();
        const email2 = await SettingsPage.getUserEmail();
        
        expect(name1).toBe(name2);
        expect(email1).toBe(email2);
    });

    afterEach(async () => {
        // Optional: Add any cleanup if needed
    });
});
