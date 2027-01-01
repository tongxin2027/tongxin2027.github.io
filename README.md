# 童欣 TONGXIN — Visual Archive 2027

Live site: <https://tongxin2027.github.io/>

An interactive, zero-build portfolio site based on the 19-page PPT.

## Open / run

```powershell
cd <this folder>
python -m http.server 8799
```

Then open <http://127.0.0.1:8799/>.

The site can also be deployed as-is to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, etc.). Relative paths are used throughout.

## Mobile / LAN access

`127.0.0.1` is the computer itself, not the phone. The current preview server is also bound to `127.0.0.1`, so a phone on the same Wi-Fi cannot reach it.

To test on a phone:

```powershell
cd <this folder>
python -m http.server 8798 --bind 0.0.0.0
```

Then open `http://<computer-LAN-IP>:8798/` on the phone (this computer's current LAN IP is `192.168.1.5`, so `http://192.168.1.5:8798/`). Both devices must be on the same network, and Windows Firewall must allow Python on a private network. A public deploy is the reliable option if the phone is not on the same Wi-Fi. Port 8798 avoids the existing local-only preview on 8799.

Sending the ZIP to the phone and tapping `index.html` inside it is not a reliable way to view the site; unzip it and serve it over HTTP, or deploy it.

## Share it publicly

The site is fully static; upload the **contents of this folder**, not the parent folder. Keep `index.html` at the site root so the share URL opens directly.

### Easiest: Netlify Drop

1. Open <https://app.netlify.com/drop>.
2. Drag the `网页版` folder onto the page. Log in to keep and rename the site.
3. Netlify returns a URL like `https://your-site-name.netlify.app`; that link works on any phone or computer.

### Best for a permanent free link: GitHub Pages

1. Create a new GitHub repository.
2. Push this folder to the repository's `main` branch:
   ```powershell
   cd <this folder>
   git init
   git add .
   git commit -m "portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-name>/<repo>.git
   git push -u origin main
   ```
3. In the repository: Settings → Pages → Deploy from a branch → `main` / root.
4. The public URL is `https://<your-name>.github.io/<repo>/`.

### Vercel CLI

```powershell
npx vercel
npx vercel --prod
```

Choose the current folder, no build command, and output directory `.`.

Notes: the current folder is about 80 MB because it includes the source videos and the 68 original artwork images. GitHub Pages and Netlify are suitable for that size. Avoid dragging it into Cloudflare Pages without compressing the 27 MB reel first, because Cloudflare Pages rejects individual files over 25 MiB.

## Structure

- **Home / Field Terminal** — paper-white industrial archive interface with topographic / halftone / concentric field modes, large TONGXIN wordmark, five field tabs (01 SCULPT, 02 ILLUSTRATION, 03 VISUAL & RENDER, 04 GRAPHIC DESIGN, 05 MOTION), pointer coordinates, and a custom **moon-eye cursor**: blue curves extracted directly from the supplied eye reference for exact curvature (shortened outer tails and thickened while preserving the curve), a blue pupil, and all seven moon phases cropped from the latest `v18_4K_poster_row` strip, now with black circular bases and a thin black outer rim. Clicking advances to the next phase; the eye periodically looks left/right and blinks.
- **Archive Player** — the 19-page deck in a full-screen web player: keyboard / wheel / swipe navigation, thumbnail filmstrip, 19-sheet index, fullscreen, PDF, and pointer/touch.
- **Video** — top-right `REEL` plays the 2'14" portfolio film; the Blender sheet (page 8) has two video hotspots for the 20 s moon-phase strip and the 2.8 s cell-division study; `INDEX` also contains the reel entry.
- **Loader** — brief percentage-based boot screen; it does not gate the home screen on image timing and boots after about 650 ms. The intro poster, all seven moon phases and the eye outline are embedded in the document and shared by the intro and cursor, so phase changes need no network requests; the native cursor stays visible until the custom eye is decoded. The default resume preview starts as soon as the inline script runs, and the current-field slide starts at boot. Once those are ready, the cover slide is prefetched, then the active home texture; field entries, resume tabs and player links are also warmed on hover/focus. The rest of the deck and its 480px thumbs load on demand; a thumbnail is shown while a full slide loads. Failed image requests retry once, and a small inline watchdog removes the loader if the app script never arrives.

## Controls

- Home: `1 / 2 / 3 / 4 / 5` — switch field; click `进入档案` / nav to enter the player
- Home cursor: the moon-phase eye follows the pointer, blinks on its own and on click/pointer-down, cycles through all seven phases on click, looks left/right, and softly enlarges over interactive elements; desktop only
- Home artwork: click the large artifact to open the **original artwork** images used in that field
- Player: click the sheet image to open the **original artwork** images used on that sheet; click the thumbnails to browse all source works
- Video modal: plays the source video; `SOURCE FILE ↗` opens the original file
- Resume: the home `查看简历` button sits immediately to the right of `进入档案`; it opens the resume viewer with four versions (角色建模 / 灯光渲染 / 实时交互 / 美术) and an `OPEN PDF ↗` link. The player top bar also has a `查看简历` entry; video buttons use `视频` / `查看视频`.
- Motion intro: on a normal home load, a two-act sequence runs after the loader — Act 1 opens on a white screen, then the full-bleed **TLP-03 / 第三月相** key visual, right-side info cards and TLP-03 title fade in; text and info cards fade directly, without rising or tilted motion; Act 2 is the dark orbit / moon-eye / star flare / ripple / TONGXIN. Reference: the WeChat opening clip supplied in Dec 2026. `SKIP INTRO ↵` or Esc skips it; add `?intro=0` to skip automatically
- Player: `←` / `→`, `PageUp` / `PageDown`, `Home` / `End` — page navigation
- Mouse wheel / trackpad — page navigation
- Swipe left/right — page navigation on touch
- `G` — open the 19-sheet index
- `F` — fullscreen
- `R` — play the motion reel
- `H` — return home from the player
- `Esc` — close the intro, resume, original-image gallery or video modal
- Top-right `REEL` — 2'14" portfolio film
- Top-right `PDF` — opens the web-reading 19-page PDF (`assets/portfolio-web.pdf`, about 2.6 MB)

## Deep links

- `#p08` — open a specific sheet (for example the Blender page with video hotspots)
- `?index=1` — open the sheet index
- `?video=reel`, `?video=moon`, `?video=cluster` — open a video directly
- `?field=illustration` / `?field=visual` — open home in a specific field mode
- `?resume=character` / `?resume=lighting` / `?resume=interactive` — open a resume version directly
- `?image=1` — open the original-artwork gallery for the current field / sheet
- `?intro=0` — skip the motion intro

## Included media

- `assets/slides/01.webp` … `19.webp` — exact renders of the 19 current PPT pages (1920 × 1081)
- `assets/home/` — 4:5 home hero panels, eye curves, seven moon phases
- `assets/originals/` — original artwork images extracted from the 19-page PPT, used by the gallery (page 1–19; excludes signatures/barcodes)
- `assets/original-thumbs/` — 360px WebP thumbnails for the original-artwork gallery strip; the selected image still opens at full resolution
- `assets/thumbs/` — 480px WebP thumbnails for the 19-sheet filmstrip and index
- `assets/resume/` — the four one-page resumes (角色建模 / 灯光渲染 / 实时交互 / 美术), with optimized WebP previews, PDFs and Word sources documented in the desktop `简历` folder. Software names use Adobe Photoshop, Substance 3D Painter, Figma, Autodesk Maya and Clip Studio Paint.
- `assets/textures/` — topographic, halftone and concentric field textures
- `assets/video/source/` — the three original source videos (reel 1080p / moon 4K / cluster 1080p); the video modal plays these and exposes a `SOURCE FILE ↗` link
- `.nojekyll` — included so GitHub Pages serves the folder as pure static files
- `assets/portfolio.pdf` — current 19-page PDF
- `assets/portfolio-web.pdf` — 19-page web-reading PDF generated from the 1600px slides; kept lighter for the player's PDF button

## Reference notes

Interface references discussed for this round:

- [codex制作个人作品集网站教程](https://www.bilibili.com/video/BV1cME46tEwD)
- [Astra6.3生成的鹰角风味个人网站完整版](https://www.bilibili.com/video/BV1svUAzdEYC)
- [很装的作品集制作教程](https://www.bilibili.com/video/BV1KTuRzzEKr)
- [依旧 GPT 大人的动效设计](https://www.bilibili.com/video/BV1DgmozUEXw) — kinetic optical typography (Aperture / Exposure / Refraction / Focus / Iris)
- [仿 AE 短片 Reconstruct](https://www.bilibili.com/video/BV1fbyCz7EAs) — kinetic type, orbital geometry, monochrome 3D/identity motion

The implementation keeps the portfolio's own black / white / grey + Klein blue palette and its own artwork; the references are used for the loading treatment, white topo-field home, technical labels, chapter/field switching and player/playlist organization.
