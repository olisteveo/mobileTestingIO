# BrowserStack Mobile Testing - Quick Start

## Why BrowserStack Sample App?
- ✅ No build complications (already on BrowserStack servers)
- ✅ Perfect for testing WebdriverIO automation code
- ✅ Real devices (not emulators)
- ✅ Immediate testing without dependencies

## Prerequisites
1. BrowserStack account with Appium capability
2. Credentials in `.env` file

## Setup & Run

### 1. Verify .env file
```bash
cat .env
# Should contain:
# BROWSERSTACK_USERNAME=your_username
# BROWSERSTACK_ACCESS_KEY=your_access_key
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run tests on BrowserStack
```bash
source .env && npm run test:browserstack
```

## Test Structure
- **iOS**: iPhone 14 on iOS 17
- **Android**: Google Pixel 7 on Android 13
- **Framework**: Mocha + WebdriverIO
- **App**: BrowserStack sample app (no ParentApp build needed yet)

## When Ready for ParentApp
1. Build ParentApp APK/IPA successfully
2. Upload to BrowserStack via dashboard
3. Get app ID (format: `bs://xxxxxxxxxxxxx`)
4. Update `browserstack-mobile.conf.js` with new app IDs
5. Update test page objects for ParentApp UI

## Helpful Links
- BrowserStack App Automate: https://app-automate.browserstack.com/
- WebdriverIO Docs: https://webdriver.io/docs/gettingstarted/
- Appium Docs: http://appium.io/
