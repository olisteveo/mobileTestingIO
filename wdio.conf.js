/**
 * Local WebdriverIO Configuration for Mobile Testing
 * Tests iOS and Android apps using local emulator/simulator
 * 
 * Setup:
 * 1. Install Appium: npm install -g appium
 * 2. Start Appium: appium
 * 3. Have iOS Simulator or Android Emulator running
 * 4. Update app path below to your app location
 */

exports.config = {
    runner: 'local',
    
    // ============
    // Capabilities
    // ============
    capabilities: [
        // iOS - Simulator
        {
            platformName: 'iOS',
            'appium:automationName': 'XCUITest',
            'appium:deviceName': 'iPhone 15',
            'appium:osVersion': '17.0',
            'appium:app': '/path/to/ParentApp.app',  // Update with your app path
            'appium:newCommandTimeout': 240,
        },
        // Android - Emulator
        {
            platformName: 'Android',
            'appium:automationName': 'UiAutomator2',
            'appium:deviceName': 'emulator-5554',
            'appium:app': '/path/to/parentapp.apk',  // Update with your app path
            'appium:appPackage': 'com.parentapp',     // Update with your app package
            'appium:appActivity': '.MainActivity',
            'appium:newCommandTimeout': 240,
        }
    ],
    
    maxInstances: 1,
    logLevel: 'info',
    bail: 0,
    
    // ============
    // Appium Server
    // ============
    hostname: 'localhost',
    port: 4723,
    path: '/',
    
    // ============
    // Test Settings
    // ============
    waitforTimeout: 10000,
    connectionRetryTimeout: 90000,
    connectionRetryCount: 3,
    
    framework: 'mocha',
    mochaOpts: {
        timeout: 60000
    },
    
    // ============
    // Specs
    // ============
    specs: [
        './test/specs/**/*.spec.js'
    ],
    
    // ============
    // Reporters
    // ============
    reporters: ['spec'],
    
    // ============
    // Hooks
    // ============
    onPrepare: function(config, capabilities) {
        console.log('🚀 Connecting to Appium server...');
    },
};
