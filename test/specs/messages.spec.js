/**
 * ParentApp - Messages Tests
 * Tests messaging functionality and communication features
 */
const MessagesPage = require('../pageobjects/messages.page');
const AppPage = require('../pageobjects/app.page');

describe('ParentApp - Messages', () => {
    
    beforeEach(async () => {
        await AppPage.goMessages();
        await MessagesPage.waitForMessagesScreen();
    });

    it('should display messages screen', async () => {
        const result = await MessagesPage.waitForMessagesScreen();
        expect(result).toBe(true);
    });

    it('should retrieve message count', async () => {
        const count = await MessagesPage.getMessageCount();
        console.log(`Messages: ${count}`);
        expect(typeof count).toBe('number');
        expect(count).toBeGreaterThanOrEqual(0);
    });

    it('should display message list', async () => {
        const count = await MessagesPage.getMessageCount();
        if (count > 0) {
            const messageOpened = await MessagesPage.openFirstMessage();
            expect(messageOpened).toBe(true);
        }
    });

    it('should have compose button', async () => {
        const composed = await MessagesPage.tapCompose();
        expect(composed).toBe(true);
    });

    it('should support message search', async () => {
        const searchResults = await MessagesPage.searchMessages('test');
        expect(Array.isArray(searchResults)).toBe(true);
    });

    it('should maintain state when navigating away', async () => {
        const initialCount = await MessagesPage.getMessageCount();
        
        await AppPage.goHome();
        await driver.pause(300);
        
        await AppPage.goMessages();
        await MessagesPage.waitForMessagesScreen();
        
        const finalCount = await MessagesPage.getMessageCount();
        expect(finalCount).toBe(initialCount);
    });

    afterEach(async () => {
        // Optional: Add any cleanup if needed
    });
});
