# St Joseph Gikumbo Finance Dashboard

Financial tracking and ledger app for Saint Joseph Gikumbo Catholic Church Youths, configured to automatically build a downloadable Android **APK** using GitHub Actions and Capacitor.

## Get the Downloadable APK

Once this repository is pushed to GitHub, the **Build Android APK** workflow runs automatically:

1. Open the **Releases** tab on your GitHub repository to download **`St-Joseph-Gikumbo-Finance.apk`** directly.
   *(If Releases are disabled by your repository settings, open the **Actions** tab, click the latest **Build Android APK** run, and download **`St-Joseph-Gikumbo-Finance-APK`** under Artifacts.)*
2. Transfer or download the `.apk` file onto your Android phone.
3. Tap the file, allow **Install unknown apps** if prompted, and tap **Install**.

You can also trigger a fresh build anytime from **Actions → Build Android APK → Run workflow**.

## Local Web Development

```bash
npm install
npm run dev
npm run build
```
