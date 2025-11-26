# Quick Fix: Building Android App from WSL Project

## ❌ Don't Do This:
```bash
# Don't build from WSL command line - Android SDK is not in WSL
cd android && ./gradlew assembleDebug
```

## ✅ Do This Instead:

### Step 1: Configure Gradle JDK in Android Studio (One-time setup)

1. **Open Android Studio** on Windows
2. **Open your project**:
   - File → Open
   - Navigate to: `\\wsl.localhost\Ubuntu-22.04\home\yzhan\gits\metlink-realtime-webapp\transit-app\android`
   - Click OK

3. **Configure Gradle JDK**:
   - File → Settings (Ctrl+Alt+S)
   - Build, Execution, Deployment → Build Tools → Gradle
   - Under "Gradle JDK", click dropdown
   - Click "Add JDK..."
   - Navigate to: `\\wsl.localhost\Ubuntu-22.04\usr\lib\jvm\java-17-openjdk-amd64`
   - Click OK
   - Select the newly added JDK
   - Click Apply and OK

4. **Sync Project**:
   - File → Sync Project with Gradle Files
   - Wait for sync to complete

### Step 2: Build the APK

1. **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. Wait for build to complete
3. Click "locate" to find the APK

**APK Location:**
```
\\wsl.localhost\Ubuntu-22.04\home\yzhan\gits\metlink-realtime-webapp\transit-app\android\app\build\outputs\apk\debug\app-debug.apk
```

---

## Why This Works

| Component | Location | Why |
|-----------|----------|-----|
| **Project Files** | WSL | Keep in WSL for Git, development |
| **JDK** | WSL (`/usr/lib/jvm/java-17-openjdk-amd64`) | Gradle needs JDK in same filesystem as project |
| **Android SDK** | Windows (`C:\Users\...\Android\Sdk`) | Android Studio on Windows provides this |
| **Build Tool** | Android Studio (Windows) | GUI handles SDK/JDK coordination |

---

## Workflow Summary

### When you make changes to the web app:

**In WSL Terminal:**
```bash
cd /home/yzhan/gits/metlink-realtime-webapp/transit-app
# Make your React code changes in src/
pnpm cap:sync  # Build web app and sync to Android
```

**In Android Studio (Windows):**
1. Gradle will auto-detect changes
2. Build → Rebuild Project
3. Run on emulator or device

---

## Alternative: Copy Project to Windows

If you want to avoid WSL complications entirely:

```powershell
# In PowerShell on Windows
xcopy "\\wsl.localhost\Ubuntu-22.04\home\yzhan\gits\metlink-realtime-webapp" "C:\Projects\metlink-realtime-webapp" /E /I /H
```

Then:
1. Install Node.js and pnpm on Windows
2. Open `C:\Projects\metlink-realtime-webapp\transit-app\android` in Android Studio
3. Build normally (no WSL JDK configuration needed)

---

## Troubleshooting

### "Gradle sync failed"
- Ensure you've configured the WSL JDK (Step 1)
- File → Invalidate Caches / Restart

### "SDK location not found"
- This means you're trying to build from WSL command line
- Use Android Studio GUI instead

### "Can't find WSL JDK path"
- Try `\\wsl$\Ubuntu-22.04\...` instead of `\\wsl.localhost\...`
- Ensure WSL is running (open WSL terminal first)
- Type the path manually in the file picker

---

## Summary

✅ **Use Android Studio on Windows to build**  
✅ **Configure Gradle to use WSL JDK**  
✅ **Keep project files in WSL**  
❌ **Don't build from WSL command line** (requires complex Android SDK setup in WSL)
