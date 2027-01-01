# NGOMetrics by Patriot Snark

A watchdog on how openly NGOs and civil society organizations in Indonesia disclose who runs them, who funds them, and how they spend. English and Indonesian. Plain HTML, CSS, and JavaScript.

## Put it online

1. Create a **public** repository named `ngometrics` at https://github.com/new.
2. Choose **uploading an existing file**, drag in everything inside this folder, including `logos`, and commit to `main`.
3. Open **Settings > Pages**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and save.

About a minute later the site is at https://patriotsnark.github.io/ngometrics/. If you use another repository name, change `SITE` at the top of `build-pages.mjs` and run it again.

## Files

| File | What it holds |
|---|---|
| `index.html`, `style.css`, `app.js` | Page frame, styles, and site logic |
| `data.js` | Every NGO, check, donor, case, and source. The notes at the top explain each field |
| `build-pages.mjs` | Writes one page per NGO and section, in English and under `id/` in Indonesian, plus `sitemap.xml` and `404.html` |
| `logos/` | One PNG per NGO, named by its id. Donor logos and flags are in `logos/d/` |
| `logo-ngometrics.png`, `icon.svg`, `icon-180.png`, `og.png` | Brand files |
| `logo.png`, `archivo.woff2` | Patriot Snark logo, and the Archivo font (OFL license) |

## Add or change an NGO

Edit its entry in `data.js`. To add a logo, save it as `logos/<id>.png` and set `"logo": 1`. To add a donor logo, save it in `logos/d/` and add the donor's name to `DLOGO` in `data.js`. Scores, rankings, the donor table, and the cases page update by themselves. Then run `node build-pages.mjs`, which rewrites the page of every NGO and section, and `sitemap.xml`, for Google.

## Before you announce it

- Open the source documents behind the lowest scores and every case.
- Give each NGO a chance to reply, and disclose any you have worked for.

Logos belong to their organizations and are used only to identify them. Flags are from flag-icons (MIT license).
