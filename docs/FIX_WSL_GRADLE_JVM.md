# Fix: Gradle JVM Configuration for WSL Projects

## Problem
When opening a WSL-based Android project in Windows Android Studio, you get this error:
```
Gradle JVM option is incorrect: 'C:\Program Files\Android\Android Studio\jbr'.
The project is located on WSL(Ubuntu-22.04 - '\\wsl.localhost\Ubuntu-22.04\').
Use the JDK installed on the same WSL distribution.
```

## Solution

You need to configure Android Studio to use the JDK installed in WSL instead of the Windows JDK.

### Step 1: Verify JDK in WSL

✅ **Already done!** JDK 17 is installed in WSL at:
```
/usr/lib/jvm/java-17-openjdk-amd64
```

### Step 2: Configure Gradle JVM in Android Studio

#### Option A: Project-Level Configuration (Recommended)

1. **Open Android Studio** with your project
2. Go to **File** → **Settings** (or **File** → **Project Structure**)
3. Navigate to **Build, Execution, Deployment** → **Build Tools** → **Gradle**
4. Under **Gradle JDK**, click the dropdown
5. Select **Add JDK...**
6. In the file picker, navigate to WSL:
   ```
   \\wsl.localhost\Ubuntu-22.04\usr\lib\jvm\java-17-openjdk-amd64
   ```
   Or:
   ```
   \\wsl$\Ubuntu-22.04\usr\lib\jvm\java-17-openjdk-amd64
   ```
7. Click **OK** to add the JDK
8. Select the newly added JDK from the dropdown
9. Click **Apply** and **OK**

#### Option B: Using gradle.properties (Alternative)

1. Open the file in WSL:
   ```
   /home/yzhan/gits/metlink-realtime-webapp/transit-app/android/gradle.properties
   ```

2. Add this line:
   ```properties
   org.gradle.java.home=/usr/lib/jvm/java-17-openjdk-amd64
   ```

3. Save the file
4. In Android Studio: **File** → **Sync Project with Gradle Files**

### Step 3: Verify Configuration

1. **File** → **Invalidate Caches / Restart**
2. Select **Invalidate and Restart**
3. After restart, open your project again
4. Gradle should sync successfully now

---

## Alternative: Copy Project to Windows

If you continue to have issues with WSL paths, you can copy the project to Windows:

### 1. Copy Project to Windows

```powershell
# In PowerShell
xcopy "\\wsl.localhost\Ubuntu-22.04\home\yzhan\gits\metlink-realtime-webapp" "C:\Projects\metlink-realtime-webapp" /E /I /H
```

### 2. Install Node.js and pnpm on Windows

1. Download Node.js from: https://nodejs.org/
2. Install pnpm:
   ```powershell
   npm install -g pnpm
   ```

### 3. Build and Open in Android Studio

```powershell
cd C:\Projects\metlink-realtime-webapp\transit-app
pnpm install
pnpm build
pnpm cap:sync
```

Then open `C:\Projects\metlink-realtime-webapp\transit-app\android` in Android Studio.

---

## Recommended Approach

**For simplicity, I recommend copying the project to Windows** if you plan to do Android development primarily on Windows. This avoids WSL path complications.

**If you want to keep code in WSL**, use Option A above to configure the WSL JDK in Android Studio.

---

## Quick Reference

| Item | WSL Path | Windows Path |
|------|----------|--------------|
| JDK 17 in WSL | `/usr/lib/jvm/java-17-openjdk-amd64` | `\\wsl.localhost\Ubuntu-22.04\usr\lib\jvm\java-17-openjdk-amd64` |
| Project Root | `/home/yzhan/gits/metlink-realtime-webapp` | `\\wsl.localhost\Ubuntu-22.04\home\yzhan\gits\metlink-realtime-webapp` |
| Android Project | `/home/yzhan/gits/metlink-realtime-webapp/transit-app/android` | `\\wsl.localhost\Ubuntu-22.04\home\yzhan\gits\metlink-realtime-webapp\transit-app\android` |

---

## Troubleshooting

### Can't find WSL path in file picker

- Try `\\wsl$\Ubuntu-22.04\...` instead of `\\wsl.localhost\...`
- Ensure WSL is running (open WSL terminal first)
- Type the path manually in the file picker address bar

### Gradle sync still fails

- Try Option B (gradle.properties method)
- Or copy project to Windows filesystem
- Ensure JDK 17 is properly installed in WSL

### Permission issues

- Run Android Studio as Administrator
- Check file permissions in WSL
