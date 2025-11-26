# Android App Setup Guide

This guide explains how to build and run the Wellington Transit Android app.

## Prerequisites

Before building the APK, you need to install Android Studio and configure the Android development environment.

### 1. Install Android Studio

**Download and Install:**
```bash
# Download from: https://developer.android.com/studio

# Extract the archive
tar -xzf android-studio-*.tar.gz

# Move to /opt (optional)
sudo mv android-studio /opt/

# Run Android Studio
/opt/android-studio/bin/studio.sh
```

**Initial Setup:**
1. Follow the Android Studio setup wizard
2. Install Android SDK (API 33 or higher)
3. Install Android SDK Build-Tools
4. Install Android Emulator (optional)

**Configure Environment Variables:**

Add to `~/.bashrc` or `~/.zshrc`:
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Then reload:
```bash
source ~/.bashrc  # or source ~/.zshrc
```

## Building the Android App

### Method 1: Using Android Studio (Recommended)

1. **Open the project:**
   ```bash
   cd /home/yzhan/gits/metlink-realtime-webapp/transit-app
   pnpm cap:open:android
   ```

2. **Wait for Gradle sync** to complete

3. **Build APK:**
   - Click **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
   - APK location: `android/app/build/outputs/apk/debug/app-debug.apk`

### Method 2: Command Line

```bash
cd /home/yzhan/gits/metlink-realtime-webapp/transit-app/android
./gradlew assembleDebug
```

APK will be at: `app/build/outputs/apk/debug/app-debug.apk`

## Running the App

### On Android Emulator

1. Create an emulator in Android Studio (Tools → AVD Manager)
2. Start the emulator
3. Run:
   ```bash
   cd /home/yzhan/gits/metlink-realtime-webapp/transit-app
   pnpm cap:run:android
   ```

### On Physical Device

1. Enable **Developer Options** on your Android device
2. Enable **USB Debugging**
3. Connect device via USB
4. Run:
   ```bash
   pnpm cap:run:android
   ```

### Manual Installation

1. Build the APK (see above)
2. Transfer `app-debug.apk` to your device
3. Install and run

## Development Workflow

When you make changes to the web app:

```bash
# 1. Make changes to React code in src/

# 2. Build and sync to Android
pnpm cap:sync

# 3. Run on device/emulator
pnpm cap:run:android
```

## Available Scripts

- `pnpm cap:sync` - Build web app and sync to Android
- `pnpm cap:open:android` - Open in Android Studio
- `pnpm cap:run:android` - Build, sync, and run on device
- `pnpm android:build` - Build and sync for Android

## App Information

- **App Name:** Wellington Transit
- **Package ID:** com.metlink.transit
- **Min SDK:** API 22 (Android 5.1)
- **Target SDK:** API 33 (Android 13)

## Troubleshooting

**Gradle sync fails:**
- Ensure Android SDK is properly installed
- Check that `ANDROID_HOME` is set correctly
- Try: File → Invalidate Caches / Restart in Android Studio

**App won't install:**
- Check that USB debugging is enabled
- Try: `adb devices` to verify device connection
- Uninstall previous version if exists

**Build errors:**
- Clean build: `cd android && ./gradlew clean`
- Rebuild: `./gradlew assembleDebug`
