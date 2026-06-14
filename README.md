# Quiet Earth Studio

**"Explore nature. Restore the mind."**

A nature soundscape + wellness + photography immersive landing page.
Built for GitHub Pages — pure HTML, CSS, vanilla JS.

---

## Brand Identity

### Studio Name
**Quiet Earth Studio**

### Tagline
*Explore nature. Restore the mind.*

### Mission Statement
We record the living sound of wild places — rainforests, mountains, coastlines —
and return them to people who have forgotten what stillness feels like.
This is not ambient music. These are real places, preserved in sound.

### Tone of Voice
- **Grounded, not mystical.** Rooted in real places and scientific understanding, not vague spiritual language.
- **Spare, not sparse.** Every word earns its place. Nothing decorative.
- **Observational.** Describe what you hear, smell, feel — not what you should feel.
- **Patient.** Short sentences. Long pauses implied. Trust the listener.
- **Never sell.** Offer. Invite. Let the experience speak.

---

## Design System

### Color Palette
| Name     | Hex       | Use                          |
|----------|-----------|------------------------------|
| Stone    | `#1C1C1A` | Primary text, dark surfaces  |
| Moss     | `#3D4A38` | Deep green accent             |
| Sage     | `#7A9471` | Mid green, interactive states |
| Mist     | `#C8D4C0` | Pale green-grey, overlays     |
| Cloud    | `#F0EDE6` | Warm off-white sections       |
| Earth    | `#A89880` | Supporting, muted text        |
| Silence  | `#FAFAF7` | Near-white, main backgrounds  |

### Typography
| Role     | Typeface                 | Use                          |
|----------|--------------------------|------------------------------|
| Display  | Cormorant Garamond 300   | Headlines, titles, quotes    |
| Body     | DM Sans 300/400          | Body copy, navigation        |
| Utility  | DM Mono 300/400          | Labels, platform links, data |

### Design Signature
The **1.5px gap grid** — sections of photography are separated by near-invisible
hairline gaps (not borders, not padding) that create a mosaic-like effect while
maintaining visual continuity. This is the one unmistakable layout element.

---

## Folder Structure

```
quiet-earth-studio/
├── index.html          # Main one-page site
├── styles.css          # Full design system + layout
├── script.js           # Scroll, nav, animations
└── README.md           # This file
```

For GitHub Pages, you only need these four files in the root of your repo.

---

## Deployment — GitHub Pages

### Step 1: Create a GitHub Repository
1. Go to [github.com](https://github.com) → New Repository
2. Name it: `quiet-earth-studio` (or `yourusername.github.io` for a root domain)
3. Set it to **Public**
4. Do NOT initialise with a README (you already have one)

### Step 2: Upload your files
**Option A — GitHub web UI (simplest):**
1. Open your new repo
2. Click **Add file → Upload files**
3. Drag all four files (`index.html`, `styles.css`, `script.js`, `README.md`)
4. Click **Commit changes**

**Option B — Git CLI:**
```bash
git init
git add .
git commit -m "Initial site launch"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/quiet-earth-studio.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repo → **Settings → Pages**
2. Under **Source**, select: `Deploy from a branch`
3. Branch: `main` / Folder: `/ (root)`
4. Click **Save**
5. Wait ~60 seconds, then visit: `https://YOUR-USERNAME.github.io/quiet-earth-studio/`

### Custom Domain (optional)
1. Add a file named `CNAME` to your repo root containing your domain:
   ```
   quietearth.studio
   ```
2. Point your domain's DNS to GitHub's servers (see GitHub Pages docs)

---

## Customisation Checklist

Before going live, replace all placeholder content:

### Links (search for `YOUR-` in index.html)
- [ ] `YOUR-PROFILE` → Your Spotify artist/profile URL
- [ ] `YOUR-CALM-PLAYLIST` → Calm playlist Spotify URL
- [ ] `YOUR-FOCUS-PLAYLIST` → Focus playlist Spotify URL
- [ ] `YOUR-RESTORE-PLAYLIST` → Restore playlist Spotify URL
- [ ] `YOUR-JOURNEY-TRACK` → Featured track Spotify URL
- [ ] `YOUR-JOURNEY-TRACK` → Featured track SoundCloud URL
- [ ] `YOUR-JOURNEY-VIDEO` → Featured recording YouTube URL
- [ ] `YOUR-PROFILE` (SoundCloud) → Your SoundCloud URL
- [ ] `YOUR-CHANNEL` → Your YouTube channel URL
- [ ] `YOUR-NAME.myportfolio.com` → Your Adobe Portfolio URL
- [ ] `YOUR-HANDLE` (Instagram) → Your Instagram URL
- [ ] `YOUR-HANDLE` (Twitter/X) → Your Twitter URL
- [ ] `hello@quietearth.studio` → Your real contact email

### Place card links (4x `href="#"` in the places grid)
Replace the `#` with links to your Adobe Portfolio gallery per location,
or to a YouTube playlist for that region.

### Images
All images currently use free Unsplash URLs. Replace with your own:
- Hero background: `hero-bg` background-image in `styles.css` (or add inline)
- State cards: `background-image` in each `.state-card-img` div
- Journey images: `<img src="...">` in the journey section
- Place cards: `background-image` in each `.place-card-img` div

To self-host images, create an `assets/` folder and reference:
`url('assets/hero-rainforest.jpg')`

### Text content
- Journey description (currently Malaysia — update if your featured recording differs)
- Place names and regions
- Contact email in footer

---

## Performance Notes
- No external JS libraries
- Google Fonts loaded via CSS @import (can be moved to `<link>` for speed)
- All images lazy-loaded except hero
- Animations respect `prefers-reduced-motion`
- Lighthouse score targets: Performance 90+, Accessibility 95+, Best Practices 100

---

*Built with attention, from the field.*
