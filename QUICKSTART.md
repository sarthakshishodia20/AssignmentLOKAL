# Quick Start Guide

## Installation

```bash
# Install dependencies
npm install

# Start development server
npx expo start
```

## Running the App

### Option 1: Expo Go (Easiest)
1. Install "Expo Go" app on your Android/iOS device
2. Scan the QR code shown in terminal
3. App will load on your device

### Option 2: Android Emulator
1. Make sure Android Studio is installed
2. Start an Android emulator
3. In terminal, press 'a' to open on Android

### Option 3: iOS Simulator (Mac only)
1. Make sure Xcode is installed
2. In terminal, press 'i' to open on iOS

## Building APK for Submission

### Method 1: EAS Build (Recommended)

```bash
# Install EAS CLI globally
npm install -g eas-cli

# Login to Expo account
eas login

# Configure EAS build
eas build:configure

# Build APK
eas build --platform android --profile preview
```

The APK will be available for download from the provided link.

### Method 2: Local Build with Expo

```bash
# Build APK locally (requires Android SDK)
expo build:android -t apk
```

## Testing the App

1. **Search**: Use the search tab to find songs
2. **Play**: Tap any song to start playback
3. **Player**: Tap the mini player to open full player
4. **Queue**: In the player, tap the queue icon to manage queue
5. **Shuffle/Repeat**: Toggle shuffle and cycle through repeat modes
6. **Background**: Minimize the app - music continues playing
7. **Downloads**: Long press a song to download for offline

## Troubleshooting

### "Unable to resolve module"
```bash
# Clear cache and restart
npx expo start -c
```

### "Network request failed"
- Check internet connection
- Verify API endpoint is accessible

### Build fails
```bash
# Clear node modules and reinstall
rm -rf node_modules
npm install
```

## APK Location

After building, the APK will be:
- **EAS Build**: Download link provided in terminal
- **Expo Build**: Download from expo.dev build page

## Demo Video

Record a 2-3 minute demo showing:
1. App launch
2. Search functionality
3. Playing a song
4. Mini player and full player sync
5. Queue management (add, reorder, remove)
6. Shuffle and repeat modes
7. Background playback
8. Offline downloads
