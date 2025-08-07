# Testing Guide - MyHealthCompanion Mobile App

## 🚀 Quick Start for Testing

This guide will help you get the React Native app running on your mobile device for testing.

## Prerequisites

### 1. Install Expo Go on Your Phone
- **iPhone**: Download "Expo Go" from the App Store
- **Android**: Download "Expo Go" from Google Play Store

### 2. Development Environment
- Node.js 18+ installed
- Expo CLI installed (`npm install -g @expo/cli`)
- Your phone and computer on the same WiFi network

## 🏃‍♂️ Running the App

### Step 1: Navigate to Project Directory
```bash
cd /Users/nitingoel/AI/experiments/myhc_app_mobile/MyHealthCompanion
```

**⚠️ Important**: Always run commands from the `MyHealthCompanion` directory, not the parent directory.

### Step 2: Start the Development Server
```bash
npx expo start --lan
```

### Step 3: Connect Your Phone

**For iPhone:**
1. Open the **Camera app** on your iPhone
2. Point it at the QR code in your terminal
3. Tap the notification that appears
4. It will open in Expo Go

**For Android:**
1. Open the **Expo Go app** on your Android phone
2. Tap "Scan QR Code"
3. Point it at the QR code in your terminal

## 📱 What You Should See

### Current App Features (Sprint 1)
- **Bottom tab navigation** with three tabs:
  - **Dashboard** - Shows "Health Dashboard" with subtitle
  - **Profile** - Shows "My Profile" with subtitle  
  - **Settings** - Shows "Settings" with subtitle
- **Smooth navigation** between tabs
- **Professional appearance** with light gray background

### Testing Checklist
- [ ] App loads without errors
- [ ] Bottom tabs are visible
- [ ] Can tap between tabs
- [ ] Each screen shows correct title and subtitle
- [ ] Navigation is smooth and responsive
- [ ] No crashes or error messages

## 🔧 Troubleshooting

### Common Issues

**1. "ConfigError: package.json does not exist"**
```bash
# Solution: Make sure you're in the right directory
cd /Users/nitingoel/AI/experiments/myhc_app_mobile/MyHealthCompanion
pwd  # Should show: /Users/nitingoel/AI/experiments/myhc_app_mobile/MyHealthCompanion
```

**2. "Port 8081 is running"**
```bash
# Solution: Use a different port
npx expo start --lan --port 8082
```

**3. Can't connect to development server**
```bash
# Solution: Try tunnel mode
npx expo start --tunnel
```

**4. App won't load on phone**
- Check that phone and computer are on same WiFi
- Try restarting Expo Go app
- Clear Expo Go cache in app settings

**5. QR code not scanning**
- Make sure terminal window is large enough to show full QR code
- Try refreshing the terminal: `npx expo start --clear`

### Development Commands

```bash
# Start development server
npx expo start --lan

# Start with tunnel (works from anywhere)
npx expo start --tunnel

# Clear cache and restart
npx expo start --clear

# Open in iOS simulator (if you have Xcode)
npx expo start --ios

# Open in Android emulator (if you have Android Studio)
npx expo start --android

# Open in web browser
npx expo start --web
```

## 📊 Testing Different Features

### Sprint 1: Basic Navigation ✅
- Test tab navigation
- Verify each screen loads correctly
- Check for smooth transitions

### Sprint 2: Authentication (Coming Soon)
- Test login/logout flow
- Verify authentication state
- Test form validation

### Sprint 3: Health Data (Coming Soon)
- Test data entry forms
- Verify data persistence
- Test data visualization

## 🎯 Development Workflow

### 1. Make Code Changes
Edit files in the `src/` directory:
- `src/screens/` - Screen components
- `src/navigation/` - Navigation logic
- `src/components/` - Reusable components

### 2. See Changes Instantly
- Changes appear automatically on your phone
- No need to rebuild or restart
- Hot reload works for most changes

### 3. Debug Issues
- Check terminal for error messages
- Use `console.log()` for debugging
- Press `j` in terminal to open debugger

## 📱 Device Testing

### Test on Multiple Devices
- **iPhone** - Test iOS-specific features
- **Android** - Test Android-specific features
- **Different screen sizes** - Test responsive design

### Performance Testing
- Test app startup time
- Check memory usage
- Verify smooth animations

## 🔍 Quality Assurance

### Visual Testing
- [ ] All text is readable
- [ ] Colors have good contrast
- [ ] Layout works on different screen sizes
- [ ] No visual glitches or artifacts

### Functional Testing
- [ ] All buttons respond to touch
- [ ] Navigation works correctly
- [ ] No crashes or freezes
- [ ] App handles errors gracefully

### User Experience Testing
- [ ] App feels responsive
- [ ] Navigation is intuitive
- [ ] Loading states are clear
- [ ] Error messages are helpful

## 📝 Reporting Issues

When reporting issues, include:
1. **Device**: iPhone/Android model and OS version
2. **Steps**: Exact steps to reproduce
3. **Expected**: What should happen
4. **Actual**: What actually happens
5. **Screenshots**: If applicable

## 🚀 Next Steps

After testing Sprint 1:
1. **Continue to Sprint 2** - Add authentication
2. **Test new features** as they're added
3. **Provide feedback** on user experience
4. **Report bugs** early and often

## 📞 Getting Help

If you encounter issues:
1. Check this troubleshooting guide
2. Look at terminal error messages
3. Try restarting the development server
4. Clear Expo Go cache on your phone
5. Ask for help with specific error messages

---

**Happy Testing! 🎉**

The app should now be running smoothly on your device. Each sprint will add new features to test, so keep this guide handy as we build out the full healthcare application.
