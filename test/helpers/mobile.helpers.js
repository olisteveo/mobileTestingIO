/**
 * Mobile Testing Helpers
 * Utility functions for mobile app testing
 */

class MobileHelpers {
    /**
     * Get platform name
     */
    static getPlatform() {
        return driver.capabilities.platformName;
    }

    /**
     * Check if running on iOS
     */
    static isIOS() {
        return this.getPlatform() === 'iOS';
    }

    /**
     * Check if running on Android
     */
    static isAndroid() {
        return this.getPlatform() === 'Android';
    }

    /**
     * Get device name
     */
    static getDeviceName() {
        return driver.capabilities['appium:deviceName'];
    }

    /**
     * Get OS version
     */
    static getOSVersion() {
        const version = driver.capabilities['appium:osVersion'] || driver.capabilities.osVersion;
        return version;
    }

    /**
     * Tap by coordinates
     */
    static async tapByCoordinates(x, y) {
        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x, y },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    /**
     * Take screenshot
     */
    static async takeScreenshot(filename) {
        const screenshot = await browser.takeScreenshot();
        const fs = require('fs');
        const path = require('path');
        const dir = path.join(process.cwd(), 'screenshots');
        
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        
        fs.writeFileSync(path.join(dir, `${filename}.png`), screenshot, 'base64');
    }

    /**
     * Get screen size
     */
    static async getScreenSize() {
        return await browser.getWindowSize();
    }

    /**
     * Wait for element with retry
     */
    static async waitForElementWithRetry(selector, maxRetries = 3) {
        let attempts = 0;
        while (attempts < maxRetries) {
            try {
                const element = await $(selector);
                await element.waitForDisplayed({ timeout: 5000 });
                return element;
            } catch (error) {
                attempts++;
                if (attempts === maxRetries) {
                    throw error;
                }
                await browser.pause(1000);
            }
        }
    }

    /**
     * Close app (iOS)
     */
    static async closeApp() {
        if (this.isIOS()) {
            await browser.executeScript('mobile: terminateApp', [{ bundleId: 'com.parentapp' }]);
        }
    }

    /**
     * Launch app (iOS)
     */
    static async launchApp() {
        if (this.isIOS()) {
            await browser.executeScript('mobile: launchApp', [{ bundleId: 'com.parentapp' }]);
        }
    }

    /**
     * Clear app data (Android)
     */
    static async clearAppData() {
        if (this.isAndroid()) {
            await browser.executeScript('mobile: clearAppData', [{}]);
        }
    }
}

module.exports = MobileHelpers;
