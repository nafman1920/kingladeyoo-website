# Kingladeyoo Website / EPK

Static website matching the Kingladeyoo EPK. No build step.

## Files
- `index.html` — page
- `styles.css` — styles
- `script.js` — bio tabs + copy button
- `assets/hero.webp` — hero image
- `assets/press-photo.jpg` — press photo / social preview

## Deploy: GitHub + Cloudflare Pages (free)
1. Create a GitHub repository, e.g. `kingladeyoo-website`.
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Kingladeyoo website"
   git branch -M main
   git remote add origin https://github.com/<username>/kingladeyoo-website.git
   git push -u origin main
   ```
3. In Cloudflare Dashboard: Workers & Pages → Create → Pages → Connect to Git.
4. Select the repo. Framework preset: None. Build command: leave blank. Build output directory: `/` (root).
5. Project name: `kingladeyoo` → site at https://kingladeyoo.pages.dev (if available; otherwise kingladeyoo-epk).
6. Every push to `main` auto-deploys.

## Later: custom domain
When ready, buy `kingladeyoo.com` (e.g. Cloudflare Registrar), then in Pages project → Custom domains → add `kingladeyoo.com` and `www.kingladeyoo.com`. No rebuild needed. Update `og:url`/`og:image` in `index.html` to the .com.

## Local preview
```bash
python3 -m http.server 8000
# open http://localhost:8000
```
