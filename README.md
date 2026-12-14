# 4li — Ali Jalali Portfolio

A responsive bilingual (Persian/English) static portfolio website.

## 1) Personalize before publishing
Open `index.html` and replace these placeholders:
- `YOUR_EMAIL@example.com`
- `YOUR_GITHUB` (GitHub username)
- `YOUR_LINKEDIN` (LinkedIn profile slug)
- `YOUR_TELEGRAM` (Telegram username)

In the Projects section, replace the two `https://github.com/` links with the actual repositories when ready.

Review the wording and dates in the Experience section before publishing. The page intentionally describes REST as basic familiarity and avoids claiming advanced expertise.

## 2) Create a GitHub repository
1. Sign in to GitHub.
2. Create a new **public** repository named `4lijalali-portfolio`.
3. Upload all files and folders from this package (`index.html`, `style.css`, `script.js`, `README.md`).
4. Commit the files to the `main` branch.

## 3) Deploy with Cloudflare Pages
1. Open Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Choose the `4lijalali-portfolio` repository.
3. Framework preset: **None**.
4. Build command: leave empty.
5. Build output directory: `/` (or `.` if the dashboard requires a relative path).
6. Deploy.

## 4) Connect your domain
In the Pages project: **Custom domains** → **Set up a custom domain** → enter `4lijalali.cv`.
Follow Cloudflare's on-screen DNS instructions. Do not add a guessed DNS record manually; associate the domain with the Pages project first.

## Notes
- This is a static site: no server, database, or paid hosting is required.
- Google Fonts are loaded from Google Fonts; the page remains usable if they are unavailable, with fallback fonts.
- No CV PDF is included yet. Add one later if you want a downloadable résumé.
