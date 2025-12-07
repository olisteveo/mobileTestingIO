describe('BrowserStack Sample App', () => {
    
    it('should display app on iOS', function() {
        const platformName = driver.capabilities.platformName || '';
        
        if (platformName.toLowerCase() === 'ios') {
            expect(driver).toBeDefined();
            const elementCount = $$('~//XCUIElementTypeButton').length;
            console.log(`Found ${elementCount} buttons on iOS`);
        }
    });

    it('should display app on Android', function() {
        const platformName = driver.capabilities.platformName || '';
        
        if (platformName.toLowerCase() === 'android') {
            expect(driver).toBeDefined();
            const elementCount = $$('android=new UiSelector().clickable(true)').length;
            console.log(`Found ${elementCount} clickable elements on Android`);
        }
    });

    it('should verify basic app capabilities', function() {
        expect(driver.sessionId).toBeDefined();
        console.log(`Session ID: ${driver.sessionId}`);
        console.log(`Platform: ${driver.capabilities.platformName}`);
        console.log(`Device: ${driver.capabilities['appium:deviceName']}`);
    });

});
