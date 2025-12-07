# ParentApp Selectors Reference

This document outlines the selectors needed for testing the ParentApp on iOS and Android.

## How to Find Selectors

### iOS (Accessibility IDs)
Use Xcode's **Accessibility Inspector** or Appium Inspector:
1. Open app in iOS Simulator
2. Enable Accessibility Inspector in Xcode
3. Inspect elements to find **Accessibility Identifier**
4. Use format: `~accessibilityID` in Appium

### Android (Resource IDs)
Use **Android Studio Inspector** or Appium Inspector:
1. Open app in Android Emulator
2. Connect device with `adb devices`
3. Open Android Studio Device Explorer
4. Inspect elements to find **Resource ID**
5. Use format: `new UiSelector().resourceId('package:id/elementId')` in Appium

---

## Page Object Selectors

### AppPage (Navigation Hub)

| Component | iOS Accessibility ID | Android Resource ID | Current Status |
|-----------|----------------------|---------------------|-----------------|
| Home Tab | `homeTab` | `com.parentapp:id/home_tab` | ❌ Update needed |
| Messages Tab | `messagesTab` | `com.parentapp:id/messages_tab` | ❌ Update needed |
| Settings Tab | `settingsTab` | `com.parentapp:id/settings_tab` | ❌ Update needed |
| Back Button | `backButton` | `com.parentapp:id/back_button` | ❌ Update needed |
| Logout Button | `logoutButton` | `com.parentapp:id/logout_button` | ❌ Update needed |

### HomePage (Home Screen)

| Component | iOS Accessibility ID | Android Resource ID | Current Status |
|-----------|----------------------|---------------------|-----------------|
| Welcome Message | `welcomeText` | `com.parentapp:id/welcome_message` | ❌ Update needed |
| Child List | `childList` | `com.parentapp:id/child_list` | ❌ Update needed |
| Child Card | `childCard_0` | `com.parentapp:id/child_card_0` | ❌ Update needed |
| Refresh Button | `refreshButton` | `com.parentapp:id/refresh_button` | ❌ Update needed |
| Notifications Badge | `notificationsBadge` | `com.parentapp:id/notifications_badge` | ❌ Update needed |
| Announcements | `announcements` | `com.parentapp:id/announcements` | ❌ Update needed |

### MessagesPage (Messaging)

| Component | iOS Accessibility ID | Android Resource ID | Current Status |
|-----------|----------------------|---------------------|-----------------|
| Message List | `messageList` | `com.parentapp:id/message_list` | ❌ Update needed |
| Message Item | `messageItem_0` | `com.parentapp:id/message_item_0` | ❌ Update needed |
| Compose Button | `composeButton` | `com.parentapp:id/compose_button` | ❌ Update needed |
| Search Field | `messageSearch` | `com.parentapp:id/message_search` | ❌ Update needed |
| Message Count | `messageCount` | `com.parentapp:id/message_count` | ❌ Update needed |

### SettingsPage (User Settings)

| Component | iOS Accessibility ID | Android Resource ID | Current Status |
|-----------|----------------------|---------------------|-----------------|
| User Name Field | `userNameField` | `com.parentapp:id/user_name_field` | ❌ Update needed |
| User Email Field | `userEmailField` | `com.parentapp:id/user_email_field` | ❌ Update needed |
| Settings Header | `settingsHeader` | `com.parentapp:id/settings_header` | ❌ Update needed |
| Preferences Toggle | `preferencesToggle` | `com.parentapp:id/preferences_toggle` | ❌ Update needed |
| Logout Button | `logoutButton` | `com.parentapp:id/logout_button` | ❌ Update needed |

---

## Update Process

### Step 1: Build ParentApp
```bash
cd ../ParentApp
dotnet publish Apps/ParentApp/src/ParentApp/ParentApp.csproj -c Release -f net9.0-android
```

### Step 2: Find Actual Selectors
Use Appium Inspector to inspect the app UI and find the actual accessibility IDs and resource IDs.

### Step 3: Update Page Objects

Edit the corresponding page object file:
- `/test/pageobjects/app.page.js`
- `/test/pageobjects/home.page.js`
- `/test/pageobjects/messages.page.js`
- `/test/pageobjects/settings.page.js`

Replace placeholder selectors with actual IDs found in the built app.

### Step 4: Verify Selectors Work

Run a quick test:
```bash
npm run test:browserstack:app
```

---

## Common Selector Patterns

### iOS (Appium Inspector > Selectors tab)
```javascript
// Accessibility ID (recommended)
const element = await $('~accessibilityID');

// Predicate
const element = await $('-ios predicate string:...');

// Class Chain
const element = await $('-ios class chain:...');
```

### Android (Appium Inspector > Selectors tab)
```javascript
// Resource ID (recommended)
const element = await $('android=new UiSelector().resourceId("id")');

// Text
const element = await $('android=new UiSelector().text("text")');

// Class
const element = await $('android=new UiSelector().className("className")');
```

---

## Tips

1. **Use Accessibility IDs for iOS** - Most reliable and maintainable
2. **Use Resource IDs for Android** - Most reliable and maintainable
3. **Avoid XPath** - Slower and brittle
4. **Avoid Text-based selectors** - Break with translations
5. **Test selectors in Appium Inspector first** - Before adding to code
6. **Keep this document updated** - As app UI changes

---

## Next Steps

1. Build ParentApp from source
2. Open in Appium Inspector
3. Find actual selector values for each element
4. Update `PARENTAPP_SELECTORS.md` with real values
5. Update page object files with real selectors
6. Run tests to verify

