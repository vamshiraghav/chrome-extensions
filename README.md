# Chrome Extensions

A collection of useful Chrome extensions.

## 🕒 Polymarket Time Converter (ET → IST)

Automatically converts Eastern Time (ET) to Indian Standard Time (IST) on [Polymarket](https://polymarket.com).

### Features

- **Auto EDT/EST Detection** — Dynamically detects whether New York is in Eastern Daylight Time (EDT) or Eastern Standard Time (EST) and adjusts the offset accordingly (+9.5h for EDT, +10.5h for EST).
- **Real-time Conversion** — Converts time ranges (e.g., `9:00AM-4:00PM ET`) to IST as the page loads and as new content appears.
- **Toggle Switch** — Enable/disable the converter via a popup toggle without uninstalling the extension.
- **MutationObserver** — Watches for dynamically loaded content and converts times on-the-fly.

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/vamshiraghav/chrome-extensions.git
   ```
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked**
5. Select the `Polymarket-IST-Converter` folder

### Usage

- Visit [polymarket.com](https://polymarket.com) — times will be automatically converted to IST.
- Click the extension icon to toggle the converter ON/OFF.

### Files

| File | Description |
|------|-------------|
| `manifest.json` | Extension manifest (v3) with permissions and content script config |
| `content.js` | Core logic — ET→IST conversion with EDT/EST auto-detection |
| `popup.html` | Toggle switch UI |
| `popup.js` | Toggle state management with Chrome Storage API |

## License

MIT
