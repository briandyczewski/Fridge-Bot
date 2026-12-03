# FridgeSight — Website

Marketing website for **FridgeSight**, a small camera that lives inside the fridge you already own. AI reads every shelf and your phone tells you what you have and what to eat first.

A static, dependency-free front end: plain HTML, CSS and a little vanilla JavaScript. Light and dark themes, responsive down to phone width, and ready for GitHub Pages.

## Pages

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | Hero with the animated "camera view", the food-waste problem, comparison, how it works, app preview, waitlist |
| How it works | `how-it-works.html` | Five-step pipeline, detailed capture → recognize → track → remind walkthrough, shelf-life logic |
| The app | `app.html` | Interactive phone demo (Use first, All items with shelf filter, Recipes, Savings) and feature grid |
| Hardware | `hardware.html` | Labeled device illustration, specs, privacy, setup steps, compatibility |
| About | `about.html` | Mission, design principles, roadmap, key stats |
| FAQ | `faq.html` | Searchable, filterable questions by topic |
| Waitlist | `waitlist.html` | Full sign-up form with fridge type and interests |
| Privacy | `privacy.html` | Plain-language privacy promise |
| 404 | `404.html` | Not-found page (GitHub Pages uses it automatically) |

## Project structure

```
assets/
  css/base.css     design tokens, typography, core components
  css/site.css     multi-page nav, inner-page components, responsive rules
  js/main.js       theme toggle, mobile menu, scroll reveal, forms, FAQ search, app demo
  img/favicon.svg
src/
  partials/        shared head, header and footer
  pages/           page bodies (edit these)
build.mjs          assembles src/ into the root *.html files and sitemap.xml
serve.mjs          tiny local preview server
```

## Editing

The root `*.html` files are generated. Edit files in `src/`, then rebuild:

```bash
node build.mjs
```

Preview locally at http://localhost:4173:

```bash
node serve.mjs
```

Requires Node.js 18+ for the build and preview scripts only; the site itself has no dependencies.

## Deploying to fridgesight.com

The live site is served by **GitHub Pages** straight from this repository. The generated `*.html` files are committed, so there is no build step. The `CNAME` file tells Pages the site's address.

1. In the repository, go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save. Check that **Custom domain** shows `fridgesight.com`.
2. In Cloudflare DNS for fridgesight.com, add four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, plus a `CNAME` record for `www` pointing to `briandyczewski.github.io`. Set them to **DNS only** (grey cloud) so GitHub can issue the HTTPS certificate.
3. When GitHub shows the domain as verified, tick **Enforce HTTPS**.

Every merge to `main` redeploys the site within a minute or two.

`robots.txt`, `sitemap.xml` and each page's canonical URL point at `https://fridgesight.com`. The address is set once, as `SITE` in `build.mjs`.

## Before launch

- **Waitlist sign-ups are saved in Supabase** (project `fridgesight`, table `waitlist`). See them in the Supabase dashboard under Table Editor. The table is defined in `supabase/waitlist.sql`, and the site's key can only add rows, never read them.
- **Specs are design targets** and will change after prototype testing.
- **Privacy Policy** (`src/pages/privacy.html`) describes exactly what the site collects and which services see it. Update it whenever you add a service that handles personal information (for example an email tool or analytics), and before the camera and app launch. Requests go to privacy@fridgesight.com, which must forward to a monitored inbox.
- Stats are cited on the page (EPA, 2025; Bosch survey of 2,000 adults). Re-check sources before publishing widely.
