# YK Apps website

Static site for [www.ykapps.ist](https://www.ykapps.ist/). Plain HTML, CSS and JavaScript with no build step. Every push to `main` deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Run it locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Design

- Paper `#f1f0ec`, ink `#111110` and near-black `#0b0b0b`, with a grain texture (`assets/img/grain.png`) on dark surfaces.
- Type: Red Hat Display for headings and labels, Red Hat Text for body copy, Poiret One for display lines. The fonts are self-hosted in `assets/fonts` (SIL Open Font License), so the site makes no request to Google.
- Buttons are pill outlines. Each app is shown as a tall pill with its icon and a blurred glow of the icon behind it.
- The homepage hero is a blurred photo of Istanbul with a focus frame that moves over each app icon (`script.js`). The footer carries a night photo of Galata and the Bosphorus.

## Brand files

- `assets/brand`: wordmark and YK mark in white and black, plus the app icon as SVG.
- Root: `favicon.ico`, `favicon.svg`, `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` and the social image `og-image.jpg`.
- `assets/apps`: app icons. `<app>.png` (512 px) is used on the site; `<app>-icon.png` is the 1024 px master.

## Pages

- `index.html`: homepage (hero, apps, how we build, contact).
- `apps.html`: all apps. `legal.html`: every policy page in one place.
- `<app>.html` with `<app>-support`, `-privacy`, `-terms`, `-subscriptions` and `-data` pages for Fontly, Loveloop, Mihrab, TypeSwap and Sapore.
- `company.html`, `privacy.html` (website privacy), `support.html`, `404.html`.

Friendly URL folders (`sapore/index.html` and so on) and old URLs redirect to the `.html` pages.

## Store links

Set App Store and Google Play URLs in `site-config.js`. A download button stays hidden until its URL is filled in.

## Add an app

1. Add the icon as `assets/apps/<app>.png` (512 px).
2. Copy an existing app page and its five policy pages, then change the copy.
3. Add a pill to `index.html` and `apps.html`, a spot to the hero list in `script.js` and an `<img class="hi">` pair in the hero, a group to `legal.html`, an option to the support form in `support.html`, and the URLs to `sitemap.xml` and `_redirects`.
