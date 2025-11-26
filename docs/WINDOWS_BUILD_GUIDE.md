# Windows Build Guide for Wellington Transit Android App

This guide explains how to build the Android app on Windows using WSL (Windows Subsystem for Linux) and Android Studio.

## Prerequisites

- Windows 10/11 with WSL installed
- Your project is in WSL (currently at `/home/yzhan/gits/metlink-realtime-webapp`)
- Internet connection for downloads

## Setup Overview

1. Install Android Studio on Windows
2. Configure Android SDK
3. Access WSL project from Windows
4. Build the Android app

---

## Part 1: Install Android Studio on Windows

### 1.1 Download Android Studio

1. Open a web browser on Windows
2. Go to: https://developer.android.com/studio
3. Download **Android Studio** for Windows
4. Run the installer (`android-studio-*.exe`)

### 1.2 Initial Setup

1. **Launch Android Studio** after installation
2. Follow the **Setup Wizard**:
   - Choose "Standard" installation
   - Select your preferred UI theme
   - Let it download required components
3. **Install required SDK components**:
   - Android SDK Platform (API 33 or higher)
   - Android SDK Build-Tools
   - Android Emulator (optional, for testing)

### 1.3 Verify Installation

Android Studio will be installed at:
```
C:\Program Files\Android\Android Studio
```

Android SDK will be at:
```
C:\Users\YourUsername\AppData\Local\Android\Sdk
```

---

## Part 2: Access WSL Project from Windows

### 2.1 Locate Your Project

Your project in WSL can be accessed from Windows at:
```
\\wsl$\Ubuntu\home\yzhan\gits\metlink-realtime-webapp
```

Or if using a different WSL distribution, replace `Ubuntu` with your distro name.

### 2.2 Open in File Explorer

1. Open **File Explorer** in Windows
2. In the address bar, type:
   ```
   \\wsl$\Ubuntu\home\yzhan\gits\metlink-realtime-webapp
   ```
3. Press Enter
4. You should see your project files

**Tip:** Pin this location to Quick Access for easy access later.

---

## Part 3: Build the Android App

### Method 1: Using Android Studio (Recommended)

#### Step 1: Open the Android Project

1. **Launch Android Studio** on Windows
2. Click **"Open"** (or File → Open)
3. Navigate to:
   ```
   \\wsl$\Ubuntu\home\yzhan\gits\metlink-realtime-webapp\transit-app\android
   ```
4. Click **OK**

#### Step 2: Wait for Gradle Sync

- Android Studio will automatically sync the project
- This may take a few minutes on first run
- Wait for "Gradle sync finished" message

#### Step 3: Build the APK

1. Click **Build** in the menu bar
2. Select **Build Bundle(s) / APK(s)**
3. Click **Build APK(s)**
4. Wait for the build to complete
5. Click **"locate"** in the notification to find the APK

**APK Location:**
```
\\wsl$\Ubuntu\home\yzhan\gits\metlink-realtime-webapp\transit-app\android\app\build\outputs\apk\debug\app-debug.apk
```

### Method 2: Command Line from WSL

If you prefer using the command line:

1. **Open WSL terminal** (Ubuntu, etc.)
2. Navigate to the Android directory:
   ```bash
   cd /home/yzhan/gits/metlink-realtime-webapp/transit-app/android
   ```
3. Build the APK:
   ```bash
   ./gradlew assembleDebug
   ```

**Note:** This requires Android SDK to be accessible from WSL, which is more complex. Using Android Studio on Windows is recommended.

---

## Part 4: Running the App

### Option 1: Android Emulator (Windows)

1. **Create an emulator** in Android Studio:
   - Tools → Device Manager
   - Click "Create Device"
   - Select a device (e.g., Pixel 5)
   - Select a system image (API 33 recommended)
   - Finish setup

2. **Run the app**:
   - Click the **Run** button (green play icon) in Android Studio
   - Select your emulator
   - App will install and launch

### Option 2: Physical Android Device

1. **Enable Developer Mode** on your Android device:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
   - Developer Options will be enabled

2. **Enable USB Debugging**:
   - Settings → Developer Options
   - Enable "USB Debugging"

3. **Connect device** to Windows PC via USB

4. **Run from Android Studio**:
   - Click the **Run** button
   - Select your connected device
   - App will install and launch

### Option 3: Manual APK Installation

1. **Copy the APK** to your Android device:
   - Connect device via USB
   - Copy `app-debug.apk` to device storage
   - Or use cloud storage (Google Drive, etc.)

2. **Install on device**:
   - Open file manager on Android
   - Navigate to the APK file
   - Tap to install
   - Allow installation from unknown sources if prompted

---

## Part 5: Development Workflow

### Making Changes to the Web App

When you want to update the app after making changes:

#### From WSL Terminal:

```bash
# Navigate to project
cd /home/yzhan/gits/metlink-realtime-webapp/transit-app

# Make your changes to React code in src/

# Build and sync to Android
pnpm cap:sync
```

#### Then in Android Studio (Windows):

1. Android Studio will detect the changes
2. Click **Build → Rebuild Project**
3. Run the app again

### Quick Rebuild Script

You can create a script in WSL for quick rebuilds:

```bash
# In WSL terminal
cd /home/yzhan/gits/metlink-realtime-webapp/transit-app
pnpm cap:sync
```

Then rebuild in Android Studio on Windows.

---

## Part 6: Useful Commands

### From WSL:

```bash
# Build web app and sync to Android
pnpm cap:sync

# Just build the web app
pnpm build

# Run development server (for web testing)
pnpm dev
```

### From Windows PowerShell/CMD:

```powershell
# Access WSL and run commands
wsl cd /home/yzhan/gits/metlink-realtime-webapp/transit-app && pnpm cap:sync
```

---

## Troubleshooting

### Issue: Can't access \\wsl$\ path

**Solution:**
- Ensure WSL is running: Open WSL terminal first
- Try: `\\wsl.localhost\Ubuntu\...` instead
- Restart File Explorer

### Issue: Gradle sync fails in Android Studio

**Solution:**
- Check internet connection
- File → Invalidate Caches / Restart
- Ensure Android SDK is properly installed
- Try: Build → Clean Project, then Rebuild

### Issue: "SDK location not found"

**Solution:**
1. In Android Studio, go to File → Project Structure
2. Set SDK Location to: `C:\Users\YourUsername\AppData\Local\Android\Sdk`

### Issue: Can't run gradlew from WSL

**Solution:**
- Android Studio on Windows is the recommended approach
- If you need WSL builds, you'd need to install Android SDK in WSL (complex)

### Issue: Changes not reflected in app

**Solution:**
1. Run `pnpm cap:sync` in WSL
2. In Android Studio: Build → Clean Project
3. Build → Rebuild Project
4. Run app again

---

## App Information

- **App Name:** Wellington Transit
- **Package ID:** com.metlink.transit
- **Min SDK:** API 22 (Android 5.1)
- **Target SDK:** API 33 (Android 13)

---

## File Locations Reference

| Item | Location |
|------|----------|
| WSL Project Root | `\\wsl$\Ubuntu\home\yzhan\gits\metlink-realtime-webapp` |
| Android Project | `\\wsl$\Ubuntu\home\yzhan\gits\metlink-realtime-webapp\transit-app\android` |
| Built APK | `\\wsl$\Ubuntu\home\yzhan\gits\metlink-realtime-webapp\transit-app\android\app\build\outputs\apk\debug\app-debug.apk` |
| Android Studio (Windows) | `C:\Program Files\Android\Android Studio` |
| Android SDK (Windows) | `C:\Users\YourUsername\AppData\Local\Android\Sdk` |

---

## Next Steps

1. ✅ Install Android Studio on Windows
2. ✅ Open the Android project from WSL path
3. ✅ Build the APK
4. ✅ Test on emulator or device
5. 🎯 Customize and publish (optional)

---

## Tips for Best Experience

- **Keep WSL running** when working with the project in Android Studio
- **Use Android Studio on Windows** for building (easier than configuring Android SDK in WSL)
- **Edit code in WSL** using your preferred editor (VS Code with WSL extension works great)
- **Build and run from Windows** Android Studio
- **Pin the WSL project folder** to Quick Access in File Explorer

---

## Publishing to Google Play (Optional)

When you're ready to publish:

1. **Create a release build** with signing key
2. **Generate signed APK/Bundle** in Android Studio
3. **Create Google Play Developer account** ($25 one-time fee)
4. **Upload and publish** your app

See Android documentation for detailed publishing steps.
