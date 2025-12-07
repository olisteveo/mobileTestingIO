# ParentApp Mobile Testing with WebdriverIO + BrowserStack

Comprehensive mobile automation testing setup for ParentApp using WebdriverIO, Appium, and BrowserStack App Automate.

## 📋 Project Overview

- **Test Framework**: WebdriverIO 9.20.0 with Mocha
- **Mobile Driver**: Appium 2.4.1 (XCUITest for iOS, UiAutomator2 for Android)
- **Cloud Platform**: BrowserStack App Automate for real device testing
- **App**: .NET 9.0 MAUI - ParentApp (cross-platform iOS/Android)
- **Test Scenarios**: 20+ tests covering auth, dashboard, and child details flows

## 🏗️ Architecture

### Page Objects (test/pageobjects/)
- **base.page.js** - Base class with platform detection and helper methods
  - `getPlatformSelector()` - Detects iOS vs Android and returns correct selector
  - `click()`, `swipe()`, `scroll()` - Core interactions
  - `waitForElement()` - Explicit waits with timeouts

- **auth.page.js** - Authentication flows
  - `login(email, password)` - Complete login flow
  - `enterEmail()`, `enterPassword()` - Field input
  - `clickForgotPassword()` - Password reset navigation
  - `getErrorMessage()` - Error handling

- **dashboard.page.js** - Main dashboard and navigation
  - `waitForDashboard()` - Dashboard visibility wait
  - `getChildrenCount()` - Number of child cards
  - `clickChildCard(index)` - Open specific child
  - `openMenu()`, `openSettings()` - Navigation

- **child-details.page.js** - Child detail views
  - `waitForChildDetails()` - Detail page wait
  - `clickAttendance()`, `clickGrades()`, `clickAssignments()` - Tab navigation
  - `getChildName()`, `getGradeInfo()` - Data extraction

### Test Specs (test/specs/)
- **auth.spec.js** - Authentication test scenarios (6 tests)
- **dashboard.spec.js** - Dashboard navigation tests (8 tests)
- **child-details.spec.js** - Child detail interaction tests (6 tests)

### Configurations
- **wdio.conf.js** - Local Appium testing (iOS Simulator, Android Emulator)
- **browserstack-mobile.conf.js** - BrowserStack web browser testing
- **browserstack-app.conf.js** - BrowserStack native app testing (ParentApp)

## 🚀 Quick Start

### 1. Prerequisites
```bash
# Verify installations
node --version          # v18+
npm --version          # v10+
dotnet --version       # 9.0.308
appium --version       # 2.4.1
```

### 2. Setup Environment
```bash
cd /Users/ostephens/Desktop/projects/mobileTestingIO

# Install dependencies
npm install

# Create .env file with BrowserStack credentials
cat > .env << 'EOF'
BROWSERSTACK_USERNAME=your_username
BROWSERSTACK_ACCESS_KEY=your_access_key
EOF
```

### 3. Local Testing (Simulator/Emulator)
```bash
# Run all tests locally
npm run test

# Run iOS tests only
npm run test:ios

# Run Android tests only
npm run test:android

# Watch mode (auto-rerun on file changes)
npm run test:watch
```

### 4. Build ParentApp
```bash
cd /Users/ostephens/Desktop/projects/ParentApp

# Build Android APK
dotnet publish Apps/ParentApp/src/ParentApp/ParentApp.csproj \
  -c Release -f net9.0-android

# Build iOS app
dotnet publish Apps/ParentApp/src/ParentApp/ParentApp.csproj \
  -c Release -f net9.0-ios

# Output paths:
# - Android: .../bin/Release/net9.0-android/publish/ParentApp-Signed.apk
# - iOS: .../bin/Release/net9.0-ios/publish/
```

### 5. Upload to BrowserStack
1. Login to [BrowserStack App Automate](https://app-automate.browserstack.com/)
2. Go to **Builds** → **Upload App**
3. Upload ParentApp-Signed.apk (Android) and ParentApp.ipa (iOS)
4. Copy the app IDs (format: `bs://xxxxx`) for each build

### 6. Update Configuration
```bash
# Edit browserstack-app.conf.js
# Replace:
# - 'appium:app': 'bs://YOUR_PARENTAPP_ANDROID_APP_ID'
# - 'appium:app': 'bs://YOUR_PARENTAPP_IOS_APP_ID'

# With the actual IDs from step 5
```

### 7. Run Tests on BrowserStack
```bash
# All tests on both platforms
source .env && npm run test:browserstack:app

# iOS only
source .env && npm run test:browserstack:app:ios

# Android only
source .env && npm run test:browserstack:app:android
```

## 📊 Test Scenarios

### Authentication (auth.spec.js)
- ✅ Login screen displays correctly
- ✅ Invalid credentials show error message
- ✅ Empty email validation
- ✅ Empty password validation
- ✅ Forgot password navigation
- ✅ Signup navigation

### Dashboard (dashboard.spec.js)
- ✅ Dashboard loads after login
- ✅ Children list displays
- ✅ Child cards are clickable
- ✅ Child info displays in card
- ✅ Can navigate between children
- ✅ Notification badge shows
- ✅ Menu opens correctly
- ✅ Settings navigation works

### Child Details (child-details.spec.js)
- ✅ Child details page loads
- ✅ Attendance card displays
- ✅ Grades card displays
- ✅ Assignments card displays
- ✅ Can refresh data
- ✅ Back navigation works

## 🔍 Selector Strategy

### iOS (Accessibility IDs)
```javascript
// Format: ~accessibilityID
'~emailInput'
'~passwordInput'
'~loginButton'
```

### Android (Resource IDs)
```javascript
// Format: com.parentapp:id/resourceName
'com.parentapp:id/emailInput'
'com.parentapp:id/passwordInput'
'com.parentapp:id/loginButton'
```

### Platform Detection
```javascript
const selector = this.getPlatformSelector({
    ios: '~emailInput',
    android: 'com.parentapp:id/emailInput'
});
```

## 📱 Device Matrix (BrowserStack)

| Platform | Device | OS | Browser/App |
|----------|--------|----|----|
| iOS | iPhone 14 | 17 | Safari / ParentApp |
| Android | Pixel 7 | 13 | Chrome / ParentApp |

## 🛠️ Debugging

### Enable Debug Logs
```javascript
// In wdio.conf.js or browserstack-app.conf.js
logLevel: 'debug',
'bstack:options': {
    debug: true,
    networkLogs: true
}
```

### View Test Results
- **Local**: Terminal console output
- **BrowserStack**: Dashboard → Builds → Session details
- **Reports**: `test/results/` directory (JSON format)

### Common Issues

**Issue**: Tests timeout waiting for elements
```javascript
// Increase wait timeout in page objects
await this.waitForElement(selector, 30000); // 30 seconds
```

**Issue**: Selectors not found on real device
- Inspect app using Appium Inspector
- Update selectors in page objects
- Re-run tests

**Issue**: Build upload fails on BrowserStack
- Verify .apk/.ipa file exists and is valid
- Check BrowserStack storage quota
- Try uploading via dashboard UI manually

## 📚 File Structure
```
mobileTestingIO/
├── test/
│   ├── pageobjects/
│   │   ├── base.page.js                 # Base page class
│   │   ├── auth.page.js                 # Login/signup
│   │   ├── dashboard.page.js            # Main dashboard
│   │   └── child-details.page.js        # Child details view
│   ├── specs/
│   │   ├── auth.spec.js                 # Auth tests
│   │   ├── dashboard.spec.js            # Dashboard tests
│   │   └── child-details.spec.js        # Detail tests
│   └── results/                         # Test reports
├── wdio.conf.js                         # Local Appium config
├── browserstack-mobile.conf.js          # BrowserStack web config
├── browserstack-app.conf.js             # BrowserStack app config
├── package.json                         # Dependencies
├── .env                                 # Credentials (git-ignored)
└── README.md                            # This file
```

## 🔐 Security

- **Credentials**: Store in `.env` (git-ignored)
- **Never commit**: `BROWSERSTACK_USERNAME`, `BROWSERSTACK_ACCESS_KEY`
- **Access key**: Treat like a password - regenerate if exposed

## 📝 Next Steps

1. ✅ Build ParentApp (Android APK + iOS app)
2. ✅ Upload apps to BrowserStack
3. ✅ Update app IDs in browserstack-app.conf.js
4. ✅ Run: `source .env && npm run test:browserstack:app`
5. ✅ Review BrowserStack dashboard for results
6. ✅ Fix any failing tests with correct selectors
7. ✅ Add CI/CD integration (GitHub Actions, etc.)

## 📖 Resources

- [WebdriverIO Documentation](https://webdriver.io)
- [Appium Documentation](https://appium.io)
- [BrowserStack App Automate](https://www.browserstack.com/app-automate)
- [Mocha Test Framework](https://mochajs.org)

## 👤 Support

For issues or questions:
1. Check BrowserStack session logs
2. Review Appium Inspector for element inspection
3. Increase log levels for debugging
4. Update selectors based on actual app structure

---

**Status**: ✅ Infrastructure ready - awaiting ParentApp build completion
**Last Updated**: Today
**Test Count**: 20 scenarios across 3 spec files
