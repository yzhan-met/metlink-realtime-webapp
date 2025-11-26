# Simple Solution: Move Project to Windows

Since the WSL + Windows Android Studio setup is causing issues, let's move the project to Windows filesystem for easier Android development.

## Step 1: Copy Project to Windows

### Option A: Using File Explorer (Easiest)

1. Open **File Explorer** on Windows
2. Navigate to: `\\wsl.localhost\Ubuntu-22.04\home\yzhan\gits\metlink-realtime-webapp`
3. Copy the entire `metlink-realtime-webapp` folder
4. Paste it to: `C:\Projects\` (create this folder if it doesn't exist)

### Option B: Using PowerShell

Open PowerShell on Windows and run:
```powershell
# Create Projects folder
New-Item -ItemType Directory -Force -Path C:\Projects

# Copy project from WSL to Windows
xcopy "\\wsl.localhost\Ubuntu-22.04\home\yzhan\gits\metlink-realtime-webapp" "C:\Projects\metlink-realtime-webapp" /E /I /H /Y
```

---

## Step 2: Install Node.js and pnpm on Windows

### Install Node.js
1. Download from: https://nodejs.org/ (LTS version)
2. Run the installer
3. Follow the installation wizard (use default settings)

### Install pnpm
Open PowerShell or Command Prompt:
```powershell
npm install -g pnpm
```

---

## Step 3: Build the Web App on Windows

Open PowerShell and navigate to the project:
```powershell
cd C:\Projects\metlink-realtime-webapp\transit-app
pnpm install
pnpm build
pnpm cap:sync
```

---

## Step 4: Open in Android Studio

1. **Launch Android Studio** on Windows
2. Click **Open**
3. Navigate to: `C:\Projects\metlink-realtime-webapp\transit-app\android`
4. Click **OK**
5. Wait for Gradle sync to complete (should work automatically now)

---

## Step 5: Build APK

1. **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. Wait for build to complete
3. APK will be at: `C:\Projects\metlink-realtime-webapp\transit-app\android\app\build\outputs\apk\debug\app-debug.apk`

---

## Development Workflow (Windows)

When you make changes:

```powershell
# Navigate to project
cd C:\Projects\metlink-realtime-webapp\transit-app

# Make your React code changes in src/

# Build and sync
pnpm cap:sync
```

Then in Android Studio:
- Build → Rebuild Project
- Run on emulator or device

---

## Syncing Between WSL and Windows (Optional)

If you want to keep the main development in WSL and just use Windows for Android builds:

### From WSL to Windows:
```bash
# In WSL terminal
rsync -av --delete /home/yzhan/gits/metlink-realtime-webapp/ /mnt/c/Projects/metlink-realtime-webapp/
```

### From Windows to WSL:
```bash
# In WSL terminal
rsync -av --delete /mnt/c/Projects/metlink-realtime-webapp/ /home/yzhan/gits/metlink-realtime-webapp/
```

Or use Git to sync:
```bash
# In WSL: commit and push
git add .
git commit -m "changes"
git push

# In Windows: pull
git pull
```

---

## Why This Works Better

| Aspect | WSL + Windows AS | Windows Only |
|--------|------------------|--------------|
| Android SDK | ✅ Windows | ✅ Windows |
| JDK | ⚠️ Need WSL JDK | ✅ Windows JDK (bundled) |
| File Access | ⚠️ Network path | ✅ Direct |
| Build Speed | ⚠️ Slower | ✅ Faster |
| Complexity | ❌ High | ✅ Low |

---

## Quick Commands Reference

```powershell
# Install dependencies
pnpm install

# Run dev server (web)
pnpm dev

# Build web app
pnpm build

# Sync to Android
pnpm cap:sync

# Open Android Studio
pnpm cap:open:android

# Build and run on device
pnpm cap:run:android
```

---

## Next Steps

1. ✅ Copy project to `C:\Projects\metlink-realtime-webapp`
2. ✅ Install Node.js and pnpm on Windows
3. ✅ Run `pnpm install && pnpm build && pnpm cap:sync`
4. ✅ Open `C:\Projects\metlink-realtime-webapp\transit-app\android` in Android Studio
5. ✅ Build APK

This approach eliminates all WSL-related complications and gives you a smooth Android development experience!
