# Mobile Testing IO - ParentApp Automation

WebdriverIO mobile testing automation for iOS and Android apps using Appium.

## Project Structure

```
mobileTestingIO/
├── wdio.conf.js                    # Local Appium testing config
├── browserstack-mobile.conf.js     # BrowserStack cloud testing config
├── package.json                    # Dependencies
├── test/
│   ├── pageobjects/
│   │   ├── base.page.js           # Base page object with common methods
│   │   ├── login.page.js          # Login page object
│   │   └── (other page objects)
│   ├── specs/
│   │   ├── login.spec.js          # Login test scenarios
│   │   └── (other test specs)
│   └── helpers/
│       └── mobile.helpers.js      # Mobile testing utilities
└── screenshots/                    # Test screenshots (generated)
```

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Appium (for local testing)

```bash
npm install -g appium
npm install -g appium-uiautomator2-driver  # Android
npm install -g appium-xcuitest-driver      # iOS
```

### 3. Configure App Paths

Edit `wdio.conf.js` and update the app paths:

**iOS (Simulator):**
```javascript
'appium:app': '/path/to/ParentApp.app',
'appium:deviceName': 'iPhone 15',
```

**Android (Emulator):**
```javascript
'appium:app': '/path/to/parentapp.apk',
'appium:appPackage': 'com.parentapp',
'appium:appActivity': '.MainActivity',
```

### 4. Start Emulator/Simulator

**iOS Simulator:**
```bash
open /Applications/Xcode.app/Contents/Developer/Applications/Simulator.app
# Then in Xcode, select the device and boot it
```

**Android Emulator:**
```bash
# List available emulators
emulator -list-avds

# Start an emulator
emulator -avd emulator_name
```

### 5. Start Appium Server

```bash
appium
# Server starts on localhost:4723
```

## Running Tests

### Local Testing

**Run all tests:**
```bash
npm test
```

**Run iOS tests only:**
```bash
npm run test:ios
```

**Run Android tests only:**
```bash
npm run test:android
```

**Run in watch mode:**
```bash
npm run test:watch
```

### BrowserStack Cloud Testing

1. **Sign up at BrowserStack:**
   - Go to https://www.browserstack.com/
   - Get your USERNAME and ACCESS_KEY

2. **Upload your app:**
   - Use BrowserStack App Automate
   - Get the app ID (e.g., `bs://app_id`)

3. **Configure credentials:**
   ```bash
   export BROWSERSTACK_USERNAME="your_username"
   export BROWSERSTACK_ACCESS_KEY="your_access_key"
   ```

4. **Update browserstack-mobile.conf.js:**
   ```javascript
   'appium:app': 'bs://YOUR_APP_ID'
   ```

5. **Run tests on BrowserStack:**
   ```bash
   source .env && npm run test:browserstack
   ```

## Writing Tests

### Page Object Model Pattern

Create page objects for each screen:

```javascript
// test/pageobjects/login.page.js
const BasePage = require('./base.page');

class LoginPage extends BasePage {
    get emailInput() {
        return $('~emailInput');  // iOS: accessibility ID
    }
    
    get passwordInput() {
        return $('~passwordInput');
    }
    
    async login(email, password) {
        await this.emailInput.setValue(email);
        await this.passwordInput.setValue(password);
        await this.clickLogin();
    }
}
```

### Writing Spec Files

```javascript
// test/specs/login.spec.js
const LoginPage = require('../pageobjects/login.page');

describe('Login Tests', () => {
    it('should login with valid credentials', async () => {
        await LoginPage.login('test@example.com', 'password123');
        // Add assertions
    });
});
```

## Selectors Strategy

### iOS Selectors
- **Accessibility ID:** `~accessibilityId`
- **Predicate:** `-ios predicate string`
- **Class Name:** `class=XCUIElementTypeButton`

### Android Selectors
- **Resource ID:** `id=com.app:id/resourceId`
- **XPath:** `xpath=//android.widget.Button[@text='Login']`
- **Content Desc:** `~contentDescription`

## Mobile Gestures

The `base.page.js` provides common gestures:

```javascript
// Swipe down (scroll)
await page.swipeDown(1000);

// Swipe up
await page.swipeUp(1000);

// Tap element
await page.tap('~buttonId');

// Double tap
await page.tap('~buttonId', 2);

// Long press
await browser.performActions([...]);
```

## Common Issues

### App Not Starting
- Ensure Appium server is running
- Check app path is correct
- Verify emulator/simulator is running

### Element Not Found
- Check selector syntax for your platform
- Use `driver.getPageSource()` to inspect elements
- Add proper waits

### Timeout Errors
- Increase `waitforTimeout` in config
- Add explicit waits for slow operations
- Check app performance

## Tips for Success

1. **Use Accessibility IDs** - Most reliable selectors
2. **Add explicit waits** - Don't rely on implicit waits
3. **Take screenshots** - Helps with debugging
4. **Test on both platforms** - iOS and Android differ
5. **Use Page Objects** - Keeps tests maintainable
6. **Keep selectors updated** - When app UI changes

## Testing ParentApp on BrowserStack

This framework includes complete support for testing the built ParentApp (APK/IPA) on real devices via BrowserStack App Automate.

### Setup ParentApp Testing

#### 1. Build ParentApp

Build the app from the ParentApp source:

```bash
cd ../ParentApp

# Android
dotnet publish Apps/ParentApp/src/ParentApp/ParentApp.csproj \
  -c Release \
  -f net9.0-android \
  -p:AndroidPackageFormat=apk

# iOS  
dotnet publish Apps/ParentApp/src/ParentApp/ParentApp.csproj \
  -c Release \
  -f net9.0-ios
```

#### 2. Upload to BrowserStack

1. Go to https://app-automate.browserstack.com/dashboard
2. Click "Upload" and select the APK/IPA file
3. Copy the app ID (format: `bs://xxxxx`)

#### 3. Configure Test Suite

Update `browserstack-app.conf.js` with your app IDs:

```javascript
'appium:app': 'bs://YOUR_ANDROID_APP_ID',  // Android
'appium:app': 'bs://YOUR_IOS_APP_ID',      // iOS
```

#### 4. Run Tests

```bash
# Test on BrowserStack App Automate (requires app upload)
npm run test:browserstack:app

# Test only Android
npm run test:browserstack:app:android

# Test only iOS
npm run test:browserstack:app:ios
```

### Page Objects for ParentApp

All page objects are platform-aware and handle both iOS and Android:

- **AppPage** - Main navigation (home, messages, settings tabs)
- **HomePage** - Home screen with child cards and announcements
- **MessagesPage** - Messaging interface and communication features
- **SettingsPage** - User profile and preferences

### Required Selectors

When updating selectors in page objects, use:

**iOS (Accessibility IDs):**
```javascript
const homeTab = ~homeTab;
```

**Android (Resource IDs):**
```javascript
const homeTab = new UiSelector().resourceId('com.parentapp:id/home_tab');
```

### Test Suites

- **app-navigation.spec.js** - Core app flow and tab navigation
- **home.spec.js** - Home screen features (child cards, refresh, notifications)
- **messages.spec.js** - Messaging functionality and compose
- **settings.spec.js** - User profile and preferences

## Resources

- [WebdriverIO Docs](https://webdriver.io/)
- [Appium Docs](http://appium.io/)
- [Mobile Gestures Guide](https://appium.io/docs/en/latest/guides/android-gesture/)
- [BrowserStack App Automate](https://www.browserstack.com/docs/app-automate/webdriverio)
- [Appium iOS Selectors](https://appium.io/docs/en/latest/guides/ios-predicate-js-cheat-sheet/)
- [Appium Android Selectors](https://appium.io/docs/en/latest/guides/android-uiautomator/)

## Next Steps

1. **Receive built ParentApp from build** ✅ Scheduled for tomorrow
2. **Upload APK/IPA to BrowserStack** - After build completion
3. **Update app IDs in browserstack-app.conf.js** - After BrowserStack upload
4. **Run ParentApp tests** - `npm run test:browserstack:app`
5. **Add more test scenarios** - Based on app requirements
6. **Set up CI/CD pipeline** - For automated testing
