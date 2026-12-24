# No Shorts for YouTube

This Microsoft Edge extension hides Shorts shelves, individual cards, and navigation links on YouTube. Opening a Shorts link takes you to YouTube Home. Regular watch links remain available regardless of video length.

## Install on Windows

1. Download [NoShorts-Edge.zip](./NoShorts-Edge.zip) and extract it to a permanent folder, or clone this repository.
2. Open `edge://extensions` in Edge and enable **Developer mode**.
3. Click **Load unpacked** and choose the `NoShorts` folder containing `manifest.json`.
4. Refresh open YouTube tabs. Visit [the Shorts feed](https://www.youtube.com/shorts/) to check that it redirects to Home.

Keep the folder in place. After updating the files, click **Reload** on the extension card and refresh YouTube. You can disable or remove the extension at `edge://extensions`.

## Privacy and compatibility

The extension runs locally on YouTube's desktop and mobile sites. It stores no browsing data and sends no analytics. Changes to YouTube's layout may affect filtering.

## Test

With Node.js and Microsoft Edge installed, run these commands from the repository root.

```powershell
npm install --no-save --package-lock=false playwright
node test.cjs
```

The tests use a temporary Edge profile and simulated YouTube pages.
