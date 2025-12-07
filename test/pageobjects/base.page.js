/**
 * Base Page Object
 * Contains common methods used across all mobile page objects
 */

class BasePage {
    /**
     * Wait for element to be visible
     */
    async waitForElement(selector, timeout = 10000) {
        const element = await $(selector);
        await element.waitForDisplayed({ timeout });
        return element;
    }

    /**
     * Click an element
     */
    async click(selector) {
        const element = await this.waitForElement(selector);
        await element.click();
    }

    /**
     * Type text into an element
     */
    async setValue(selector, value) {
        const element = await this.waitForElement(selector);
        await element.clearValue();
        await element.setValue(value);
    }

    /**
     * Get text from element
     */
    async getText(selector) {
        const element = await this.waitForElement(selector);
        return await element.getText();
    }

    /**
     * Scroll to element
     */
    async scrollToElement(selector) {
        const element = await $(selector);
        await element.scrollIntoView();
    }

    /**
     * Swipe down (scroll)
     */
    async swipeDown(duration = 1000) {
        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: 256, y: 400 },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: duration },
                    { type: 'pointerMove', duration: 500, x: 256, y: 100 },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    /**
     * Swipe up
     */
    async swipeUp(duration = 1000) {
        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: 256, y: 100 },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: duration },
                    { type: 'pointerMove', duration: 500, x: 256, y: 400 },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    /**
     * Tap an element multiple times
     */
    async tap(selector, times = 1) {
        const element = await this.waitForElement(selector);
        for (let i = 0; i < times; i++) {
            await element.click();
        }
    }

    /**
     * Check if element is displayed
     */
    async isDisplayed(selector) {
        try {
            const element = await $(selector);
            return await element.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Wait for specific time
     */
    async pause(ms = 1000) {
        await browser.pause(ms);
    }
}

module.exports = BasePage;
