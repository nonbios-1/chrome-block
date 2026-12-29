# Chrome Block ⏱

An open-source, privacy-respecting Chrome extension that blocks distracting websites after a daily time limit you set. **All data stays on your computer — nothing is ever sent anywhere.**

## 🔒 Privacy First

- **Zero network calls** — no analytics, no tracking, no telemetry
- **No data collection** — only stores time counters locally on your device
- **No remote code** — everything runs from local files, no CDN or external scripts
- **Minimal permissions** — only `storage` and `scripting`, nothing else
- **Open source** — read every line of code yourself

## ✨ Features

- ⏱ **Per-site daily time limits** — set different limits for different sites
- 🎯 **Easy popup UI** — add/remove sites, set limits, see today's usage
- 📊 **Usage progress bars** — blue → orange (75%) → red (blocked)
- 🎬 **Video-aware** — counts background video playback, pauses videos when blocked
- 🕛 **Auto-reset at midnight** — fresh limits every day
- 🧠 **Smart counting** — two open tabs on the same site don't double-count time
- 🔌 **Dynamic injection** — content script only runs on sites you've configured

## 📦 Installation

### From Source (Developer Mode)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/nonbios-1/chrome-block.git
   ```

2. Open Chrome and go to `chrome://extensions/`

3. Enable **Developer mode** (toggle in top-right corner)

4. Click **Load unpacked**

5. Select the cloned `chrome-block` folder

6. The extension icon appears in your toolbar — click it to start adding sites!

## 🚀 Usage

1. **Click** the extension icon in your Chrome toolbar
2. **Type** a domain (e.g. `youtube.com`) and a time limit in minutes
3. **Click Add** — the site is now tracked
4. **Browse normally** — the timer counts while the tab is visible or a video is playing
5. **When time's up** — the site is blocked with a fullscreen overlay until midnight
6. **Remove** any site anytime by clicking ✕

## 📁 Project Structure

```
chrome-block/
├── manifest.json    # Extension config — permissions, service worker, popup
├── background.js    # Dynamically registers content scripts for configured sites
├── content.js       # Runs on tracked sites — counts time, blocks when limit hit
├── popup.html       # Clean popup UI for managing sites and limits
├── popup.js         # Popup logic — add/remove sites, display usage
├── LICENSE          # MIT License
└── README.md        # This file
```

## 🔐 Security Audit Summary

| Check | Status |
|-------|--------|
| No network calls | ✅ |
| No data collection | ✅ |
| No remote/dynamic code | ✅ |
| No eval() or innerHTML with user input | ✅ |
| Local-only chrome.storage.local | ✅ |
| Minimal permissions | ✅ |
| Manifest V3 strict CSP | ✅ |

## 🤝 Contributing

Contributions welcome! Feel free to open issues or submit pull requests.

## 📄 License

[MIT License](LICENSE) — use it however you want.

## 👥 Authors

- **nonbios-1** — creator
- **nonbios-pro-1.1** (AI) — co-author
