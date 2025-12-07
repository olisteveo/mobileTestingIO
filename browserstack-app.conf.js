/**
 * BrowserStack Configuration for ParentApp Native Mobile Testing
 * Tests native ParentApp on real devices via BrowserStack App Automate
 * 
 * Setup:
 * 1. Sign up at https://www.browserstack.com/ and enable App Automate
 * 2. Get your USERNAME and ACCESS_KEY from account settings
 * 3. Set environment variables:
 *    export BROWSERSTACK_USERNAME="your_username"
 *    export BROWSERSTACK_ACCESS_KEY="your_access_key"
 * 4. Build ParentApp: 
 *    - Android: dotnet publish Apps/ParentApp/src/ParentApp/ParentApp.csproj -c Release -f net9.0-android
 *    - iOS: dotnet publish Apps/ParentApp/src/ParentApp/ParentApp.csproj -c Release -f net9.0-ios
 * 5. Upload APK/IPA to BrowserStack App Automate dashboard
 * 6. Get app ID (format: bs://xxxxx) and update below
 * 7. Run: source .env && npx wdio browserstack-app.conf.js
 */

const capabilities = [
    // iOS - iPhone 14 - ParentApp
    {
        platformName: 'iOS',
        'appium:automationName': 'XCUITest',
        'appium:deviceName': 'iPhone 14',
        'appium:osVersion': '17',
        // TODO: Replace with actual ParentApp iOS app ID from BrowserStack
        'appium:app': 'bs://YOUR_PARENTAPP_IOS_APP_ID',
        'appium:bundleId': 'com.parentapp.ios',
        'bstack:options': {
            projectName: 'ParentApp Testing',
            buildName: 'ParentApp iOS Build',
            sessionName: 'iOS iPhone 14 Test',
            appiumVersion: '2.0.0',
            debug: true,
            networkLogs: true
        }
    },
    // Android - Pixel 7 - ParentApp
    {
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'Google Pixel 7',
        'appium:osVersion': '13',
        // TODO: Replace with actual ParentApp Android app ID from BrowserStack
        'appium:app': 'bs://YOUR_PARENTAPP_ANDROID_APP_ID',
        'appium:appPackage': 'com.parentapp.android',
        'appium:appActivity': '.MainActivity',
        'bstack:options': {
            projectName: 'ParentApp Testing',
            buildName: 'ParentApp Android Build',
            sessionName: 'Android Pixel 7 Test',
            appiumVersion: '2.0.0',
            debug: true,
            networkLogs: true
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
    hostname: 'hub-cloud.browserstack.com',
    port: 443,
    protocol: 'https',

    // ============
    // Capabilities
    // ============
    maxInstances: 5,
    capabilities: capabilities,

    // ============
    // Spec Files
    // ============
    specs: [
        './test/specs/app-navigation.spec.js',
        './test/specs/home.spec.js',
        './test/specs/messages.spec.js',
        './test/specs/settings.spec.js'
    ],

    // ============
    // Test Config
    // ============
    framework: 'mocha',
    mochaOpts: {
        timeout: 90000,
        retries: 1
    },

    // ============
    // Reporters
    // ============
    reporters: [
        'spec',
        ['json', {
            outputDir: './test/results',
            outputFileFormat: function(cid) {
                return `results-${cid.replace(/ /g, '_')}.json`;
            }
        }]
    ],

    // ============
    // Hooks
    // ============
    onPrepare: function() {
        console.log('🚀 Starting ParentApp tests on BrowserStack...');
    },

    afterTest: async function(test, context, { error, result, duration, passed, retries }) {
        if (error) {
            console.log(`❌ Test failed: ${test.title}`);
            console.error(error.message);
        }
    },

    onComplete: async function(exitCode, config, capabilities, results) {
        if (exitCode === 0) {
            console.log('\n✅ All ParentApp tests passed!');
        } else {
            console.log('\n❌ Some tests failed.');
        }
    }
};
