# S.P.R. Siri Dhanya — Google Play Store (Android) & Apple App Store (iOS) Publishing Guide

Your live storefront (`https://spr-siridhanya.com`) is now configured as:
1. **An instant installable PWA** for both Android (Chrome → *Install App*) and iOS (Safari → *Share → Add to Home Screen*).
2. **A native Capacitor Mobile App project** (`mobile-app/`, App ID: `com.sprsiridhanya.app`) ready for **Google Play Store** and **Apple App Store**.

---

## Option 1: Publish on Google Play Store (Android `.aab`)

### Step 1 — Create Your Google Play Developer Account
1. Go to [play.google.com/console](https://play.google.com/console) and sign in with your business Google account (`sprsiridhanya6@gmail.com`).
2. Pay the one-time **\$25 registration fee** and complete Google's identity verification.

### Step 2 — Generate Your Release Signing Keystore (One-Time)
Run this once in PowerShell / Terminal on your computer (save the `.keystore` file and passwords safely forever!):
```powershell
keytool -genkey -v -keystore spr-release.keystore -alias sprkey -keyalg RSA -keysize 2048 -validity 10000
```
Convert it to Base64 for GitHub Secrets:
```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("spr-release.keystore")) | Set-Clipboard
```
Add these 4 secrets in **GitHub → `SPR-SRI-DHANYA` → Settings → Secrets → Actions**:
- `ANDROID_KEYSTORE_BASE64` *(paste clipboard)*
- `ANDROID_KEYSTORE_PASSWORD` *(your keystore password)*
- `ANDROID_KEY_ALIAS` = `sprkey`
- `ANDROID_KEY_PASSWORD` *(your key password)*

### Step 3 — Build Your Play Store `.aab` & Test `.apk` Automatically on GitHub
1. Go to **GitHub → Actions → Build Android App (APK & Play Store AAB) → Run workflow**.
2. Download the built artifacts:
   - `spr-siri-dhanya-android-apk` → Install directly on any Android phone to test!
   - `spr-siri-dhanya-playstore-aab` → Upload directly to Google Play Console!

*(Alternative no-code method: Visit [pwabuilder.com](https://www.pwabuilder.com/), enter `https://spr-siridhanya.com`, and click **Package for Stores → Android** — it now detects `manifest.json` and `sw.js` automatically!)*

### Step 4 — Upload to Google Play Console
1. Create App: **S.P.R. Siri Dhanya**, Category: **Shopping**, Free App.
2. Upload `app-release.aab` under **Testing → Closed Testing** (or **Production**).
3. Copy your **App Signing SHA-256 certificate fingerprint** from **Play Console → Setup → App signing** and paste it into `website/.well-known/assetlinks.json`, then push to GitHub.
4. Complete Store Listing (app icon `website/assets/icons/icon-512.png`, phone screenshots, Privacy Policy URL `https://spr-siridhanya.com`, Data Safety form) and submit for review.

---

## Option 2: Publish on Apple App Store (iOS `.ipa`)

Apple requires an **Apple Developer Account (\$99/year)** and **macOS with Xcode** (or a cloud macOS builder like [Codemagic](https://codemagic.io/) or [PWABuilder iOS](https://www.pwabuilder.com/)).

### Using macOS + Xcode:
```bash
cd mobile-app
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```
1. In Xcode, select the **App** target → **Signing & Capabilities** → choose your Apple Developer Team (`com.sprsiridhanya.app`).
2. Add the official app icon from `website/assets/icons/icon-512.png` into `AppIcon` in `Assets.xcassets`.
3. Select **Any iOS Device (arm64)** → **Product → Archive** → **Distribute App → App Store Connect**.
4. In [appstoreconnect.apple.com](https://appstoreconnect.apple.com/), complete the App Store listing and submit for Apple review.

*(Note: Because `S.P.R. Siri Dhanya` sells **physical millet food products** delivered to customers, Apple allows Razorpay UPI/Card/NetBanking directly inside the app — Apple's 30% In-App Purchase rule only applies to digital goods, NOT physical groceries!)*
