# MATH KB: installable offline web app

One Keyboard. Three Sciences. By Infinite X.

## What is in this folder
| File | What it does |
|---|---|
| index.html | The whole app (one file) |
| sw.js | The offline engine (service worker). It saves the app on the phone |
| manifest.webmanifest | Tells the phone the app name, colours and icons |
| icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png | Home-screen icons |
| .nojekyll | Tells GitHub Pages to serve the files exactly as they are |

Keep all of these files together in the same folder. Do not rename index.html or sw.js.

## Put it on GitHub Pages (about 5 minutes, free)
1. Go to github.com and sign in (or create a free account).
2. Click the **+** at the top right, then **New repository**.
3. Name it, for example `mathkb`. Choose **Public**. Click **Create repository**.
4. On the new repository page click **uploading an existing file**.
5. Drag in **every file from this folder**, including `.nojekyll` (if your computer hides files that start with a dot, upload it last from the file picker, or skip it: the app also works without it).
6. Scroll down and click **Commit changes**.
7. Open **Settings**, then **Pages** (left menu).
8. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Set **Branch** to `main` and the folder to `/ (root)`. Click **Save**.
9. Wait about one to two minutes. Refresh the Pages screen. It shows your address:
   `https://YOUR-USERNAME.github.io/mathkb/`
10. Open that address on your phone **while online**. Wait a few seconds, then reload once. The app is now saved on the phone.

### Using git instead
```
git init
git add .
git commit -m "MATH KB"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mathkb.git
git push -u origin main
```
Then do steps 7 to 9 above.

## Install it on the phone
* **Android (Chrome):** open the address, tap the menu (three dots), then **Install app** or **Add to Home screen**. Or open the app, go to **Apps, Install and Offline**, and tap **Install MATH KB**.
* **iPhone or iPad (Safari only):** tap **Share**, then **Add to Home Screen**, then **Add**.
* **Computer (Chrome or Edge):** click the install icon in the address bar.

After the first visit it opens with no internet. Inside the app, **Apps, Install and Offline** shows whether it is ready.

## Checking that it works offline
1. Open the app once online and reload it once.
2. Turn on aeroplane mode.
3. Open the app from the home screen or the browser. It should open and work normally. A small **Offline mode** badge appears at the top.

## Updating the app later
Replace `index.html` in the repository with the new version (open the file in GitHub, click the pencil or **Upload files**, then commit). The next time someone opens the app while online, the new version loads and is saved. If you ever change `sw.js`, also change the first line `const V='mathkb-v1'` to `mathkb-v2` so old copies are cleared.

## What still needs internet
* Live currency rates (the last downloaded rates are kept for offline use).
* Fonts you have never used. Open **Apps, Install and Offline** while online and tap **Save fonts offline**.

## Good to know
* The address must be **https**. GitHub Pages is https automatically.
* A project site lives under `/mathkb/`. This kit uses relative paths, so that works with no changes.
* To use your own domain, add it under **Settings, Pages, Custom domain**.
* Everything the user saves stays on their own device. Nothing is sent to a server.
