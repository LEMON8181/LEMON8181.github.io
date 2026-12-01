# Sarfaraz Hussain — Portfolio Architecture & Maintenance Guide

Clean static editorial portfolio (`index.html`, `styles.css`, `main.js`) with zero external build steps.

---

## Where to Make Future Changes

| What You Want to Edit | File to Open | Exact Section / Block |
| :--- | :--- | :--- |
| **Hero headline, Featured Works (6 cards), Case Studies, Operating Model** | `index.html` | Edit directly inside `<section class="hero-section">`, `#works`, `#case-study`, or `#approach` |
| **Add / Update Any of the 28 Archive Films** | `main.js` | Top array `ARCHIVE_PROJECTS` (update `idx`, YouTube `id` or `assets/*.mp4`, `title`, `channel`, `telemetry`, `notes`) |
| **Edit NLE Timeline Clips & Retention Metrics** | `main.js` | Object `NLE_CASE_STUDIES` (`tnc`, `lobster`, `gurubaa`, `ivystudio`, `music`, `fintech`, `kisan`) |
| **Change Colors, Dark Pine Theme, Paper Light Theme, Fonts** | `styles.css` | CSS variables at the top (`:root` for Paper Light, `body.theme-dark` for Deep Pine Dark) |
| **Update Collaborators / Channel Logos (`roster.html`)** | `roster.html` | Swap `<img src="assets/logos/...">` and update YouTube ID in `data-video-src="..."` |
| **Update Email, WhatsApp Number, Availability (`commission.html` / Footer)** | `commission.html`, `index.html`, `main.js` | Search `hussainsheikhsarfaraz@gmail.com` or `+977 9749357338` |
| **Add New Videos, Reels, Thumbnails, or Photos** | `assets/` | Drop `.mp4` or `.jpg` into `assets/` and reference `"assets/your-file.mp4"` |

---

## How to Preview Locally
Run inside this folder:
```bash
node serve.js
```
Open `http://localhost:5500`.

---

## How to Publish & Redeploy Updates
- **Netlify (Instant Drag & Drop or Plugin)**: Drag this folder (excluding `_legacy_backup`) onto Netlify Drop, or connect via GitHub / Antigravity Netlify plugin. `_redirects` handles clean URLs automatically (`/archive`, `/nle`, `/roster`, `/commission`).
- **Cloudflare Pages**: Upload folder directly or connect GitHub repository (root build, no build command needed).
- **Vercel**: Run `vercel --prod` or link GitHub (`vercel.json` handles clean URLs).
