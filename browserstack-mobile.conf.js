/**
 * BrowserStack Configuration - Desktop Browsers
 * Tests web browsers on desktop devices via BrowserStack
 * 
 * Setup:
 * 1. Sign up at https://www.browserstack.com/
 * 2. Get your USERNAME and ACCESS_KEY from account settings
 * 3. Set environment variables:
 *    export BROWSERSTACK_USERNAME="your_username"
 *    export BROWSERSTACK_ACCESS_KEY="your_access_key"
 * 4. Run: source .env && npm run test:browserstack
 * 
 * Note: Desktop browser testing with Appium
 * For native mobile apps: Upload your built APK/IPA and use 'app' capability
 */

const capabilities = [
    // Chrome on Windows
    {
        browserName: 'chrome',
        browserVersion: 'latest',
        platformName: 'WINDOWS',
        'bstack:options': {
            os: 'Windows',
            osVersion: '11',
            browserVersion: 'latest',
            projectName: 'Automation Testing',
            buildName: 'Desktop Build',
            sessionName: 'Chrome Windows Test'
        }
    },
    // Safari on macOS
    {
        browserName: 'Safari',
        browserVersion: 'latest',
        platformName: 'MAC',
        'bstack:options': {
            os: 'OS X',
            osVersion: 'Sonoma',
            browserVersion: 'latest',
            projectName: 'Automation Testing',
            buildName: 'Desktop Build',
            sessionName: 'Safari macOS Test'
        }
    }
];

exports.config = {
    // ============
    // Credentials
    // ============
    user: process.env.BROWSERSTACK_USERNAME || '',
    key: process.env.BROWSERSTACK_ACCESS_KEY || '',

    // ============
    // BrowserStack
    // ============
    hostname: 'hub.browserstack.com',
    port: 443,
    protocol: 'https',
    
    runner: 'local',
    capabilities: capabilities,
    
    maxInstances: 2,
    logLevel: 'info',
    bail: 0,
    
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
};
