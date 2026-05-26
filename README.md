# Spotless ✨

Clean up Spotify's Mini Player experience by automatically removing the Premium resize blocker.

Spotless watches for Spotify's dynamically injected overlay and removes it instantly, allowing uninterrupted resizing of the Mini Player / popup window.

## Features

-   Automatically removes the **"You discovered a Premium feature"** blocker
-   Works with Spotify Mini Player popup windows
-   Lightweight — no tracking, no background services
-   Runs only on Spotify

---

## Installation (Developer Mode)

### 1. Clone / Download

Download the extension folder:

```bash
git clone https://github.com/sanjai4334/spotless.git
```

or download the ZIP and extract it.

Folder structure:

```txt
spotless/
├── manifest.json
├── content.js
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

---

### 2. Open Extensions Page

Open:

```txt
chrome://extensions
```

or in Brave:

```txt
brave://extensions
```

Enable:

```txt
Developer mode
```

---

### 3. Load Extension

Click:

```txt
Load unpacked
```

Select:

```txt
spotless/
```

---

### 4. Reload Spotify

Open Spotify:

```txt
https://open.spotify.com
```

Refresh the page once.

Open the Mini Player / popup and Spotless should begin working automatically.

---

## How it works

Spotify dynamically inserts a Premium resize blocker into the Mini Player popup.

Spotless:

1. Injects into Spotify and popup windows
2. Watches for DOM changes
3. Detects the Premium blocker
4. Removes it immediately

---

## Disclaimer

Spotless is an independent project and is not affiliated with Spotify.
Spotify is a trademark of Spotify AB.
