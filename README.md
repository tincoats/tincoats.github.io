# ianscott.co.uk — 3D Game Development & Babylon.js Tutorials

Static GitHub Pages site hosting playable 3D Babylon.js games, Havok physics demos, project notes, and historical builds matched to YouTube tutorials.

## Site Structure

```text
tincoats.github.io/
├── .nojekyll                      # Serves static files directly on GitHub Pages
├── index.html                     # Homepage showcasing all 3D projects
├── css/site.css                   # Responsive dark theme & player shell styles
├── js/version-switcher.js         # Build version tabs & #hash deep-linking
├── assets/
│   ├── thumbs/                    # 16:9 card thumbnails for homepage
│   └── license-*.txt              # Model attribution licences
├── projects/                      # Notes, YouTube embeds & embedded preview pages
│   ├── mars-walker.html
│   ├── walk-around-collecting.html
│   ├── bowling.html
│   ├── retargeting.html
│   └── 3d-tiles.html
├── play/                          # 100% full-screen touch-friendly game builds
│   ├── mars-walker/
│   │   ├── latest/                # Redirects to current newest build
│   │   ├── v1.0-mars-only/        # Frozen build (commit 384e736)
│   │   └── v1.1-four-landscapes/  # Frozen build (commit 119a011)
│   ├── walk-around/
│   │   ├── latest/
│   │   ├── v1-majd/               # Original March 2026 YouTube tutorial build
│   │   ├── v2a-virtual-joystick/  # Touch virtual-joystick build
│   │   └── v2-havok-typescript/   # Tin Man + TypeScript + Havok Physics V2
│   ├── bowling/
│   │   ├── latest/
│   │   └── v1-tutorial/           # July 2026 YouTube tutorial build
│   ├── retargeting/
│   │   ├── latest/
│   │   └── v1-demo/               # Live animation retargeting demo
│   └── 3d-tiles/
│       ├── latest/
│       └── v1.0-mars-demo/        # NASA Dingo Gap 3D Tiles viewer
└── game.html, gamev2a/, bowling/, retargeting/
                                   # Lightweight redirects keeping old YouTube URLs alive
```

## Adding a New Build (While Keeping Older Tutorial Builds Online)

1. Build your Vite project with `base: './'` (already configured in `mars` and `walk-around-collecting-game-v2`) and copy its `dist/` output into a new version folder such as `play/mars-walker/v1.2-new-feature/`.
2. Update `play/mars-walker/latest/index.html` to point to `../v1.2-new-feature/`.
3. Add a new `<button class="version-tab" ...>` on `projects/mars-walker.html` so visitors can switch between `v1.2`, `v1.1`, and `v1.0` (or link directly from a YouTube description using `#v1.1-four-landscapes`).

## Publishing & Pointing `ianscott.co.uk` DNS from UK2.net

### Stage 1 — Preview on `https://tincoats.github.io/`
1. Create a public repository on GitHub named **`tincoats.github.io`** under your `tincoats` account (leave *Add a README* unchecked).
2. Push this folder:
   ```powershell
   git remote add origin https://github.com/tincoats/tincoats.github.io.git
   git push -u origin main
   ```
3. Within ~1 minute, test everything live at **https://tincoats.github.io/** while `ianscott.co.uk` on UK2 remains untouched.

### Stage 2 — Switch `ianscott.co.uk` Domain DNS to GitHub Pages
Once you are happy with `https://tincoats.github.io/`:
1. Log into your **UK2.net** domain DNS settings for `ianscott.co.uk`.
2. Replace the old web-hosting `A` record(s) on `@` (`ianscott.co.uk`) with GitHub Pages' four `A` records:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Set the `www` record as a `CNAME` pointing to `tincoats.github.io`.
4. On GitHub (`tincoats/tincoats.github.io` → **Settings → Pages → Custom domain**), enter `ianscott.co.uk`, save, and tick **Enforce HTTPS** once the DNS check finishes.
5. Once `https://ianscott.co.uk/` serves from GitHub Pages, you can cancel the UK2 web-hosting plan while keeping your `ianscott.co.uk` domain registration with UK2.
