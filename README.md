# Lexic Portfolio

Shuyu Jin / Lexic's static portfolio website.

## Project root

The deployable project root is this folder—the directory containing:

- `index.html`
- `styles.css`
- `script.js`
- `vercel.json`
- `assets/`
- `projects/`

Do not upload only `projects/` or one individual project folder. The complete root is required so the homepage, shared assets, and all routes remain connected.

## Local preview

From the project root:

```bash
python3 -m http.server 8003 --bind 0.0.0.0
```

Open:

```text
http://localhost:8003/
```

## Production routes

- `/` — Homepage Exhibition
- `/five-senses.html` — Prophet's Handbook for the Five Senses
- `/wenzhou-dialect.html` — Wenzhou Dialect
- `/projects/fantasy-tax/` — Fantasy Tax
- `/projects/manufactured-truth/` — Manufactured Truth

## GitHub

Create an empty GitHub repository without a generated README, license, or `.gitignore`. Then run from this project root:

```bash
git add .
git commit -m "Prepare portfolio for production"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

All deployable assets are stored inside this repository. No build step or environment variable is required.

## Vercel

1. In Vercel, choose **Add New → Project**.
2. Import the GitHub repository.
3. Leave **Framework Preset** as **Other**.
4. Leave **Root Directory** as `./`.
5. Leave **Build Command** empty.
6. Leave **Output Directory** empty.
7. Deploy.

Vercel serves this project directly as a static multi-page website. The included `vercel.json` adds production-safe response headers without changing routing or page content.
