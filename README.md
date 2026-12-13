# First Frame

A beginner photography guide: an interactive exposure triangle, beginner gear tips,
a "camera stores near me" map link, the phone apps I use, and books you can borrow
from your local library.

Built with [Astro](https://astro.build), with React for the interactive parts.

## Editing the content

Most content lives in simple data files, so you can update it without touching the page code:

| File | What it holds |
| --- | --- |
| `src/data/picks.json` | "My current pick": camera, lenses and accessories |
| `src/data/apps.json` | Phone apps, descriptions and store links |
| `src/data/resources.json` | Books (with library search) and free guides |

Page layout and text: `src/pages/index.astro`. Colors and styles: `src/styles/global.css`.

## Publishing on GitHub Pages (free)

1. On github.com, signed in to your **personal** account, create a new public repository named `first-frame`.
2. Click **Add file › Upload files** and drag in everything from this folder
   (including the hidden `.github` folder; on a Mac press Cmd+Shift+. in Finder to see it). Commit to `main`.
3. Go to **Settings › Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to turn green (about a minute).
   Your site is live at `https://<your-username>.github.io/first-frame/`.

Every later change you commit to `main` republishes the site automatically.

If you name the repository `<your-username>.github.io` instead, change `BASE_PATH`
in `.github/workflows/deploy.yml` to `/`.

## Getting found on Google

1. Open [Google Search Console](https://search.google.com/search-console) and add your site's address as a **URL prefix** property.
2. Verify with the **HTML tag** option: paste the `<meta name="google-site-verification" ...>` tag into the `<head>` in `src/layouts/Base.astro`, commit, wait for the deploy, then click Verify.
3. Under **Sitemaps**, submit `sitemap-index.xml`.

Google usually starts showing a new site within a few days to a few weeks.

## Running it on your computer (optional)

Needs [Node.js](https://nodejs.org) 22 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:4321.
