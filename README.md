<p align="center"><img src="public/brand/banner_rblvince.png" alt="rblvince pixel-art title card" width="720"></p>

# rblvince.github.io

**Logline:** a one-page portfolio. Seven public projects, each with what it shows and the tests it ships with.

**Live:** https://rblvince.github.io

| | |
|---|---|
| **Cast** | Astro · Tailwind CSS · Playwright |
| **Set** | GitHub Pages, deployed by GitHub Actions on every push to `main` |
| **Data** | `src/data/projects.ts`: one entry per project |

## Run it

```sh
npm install
npm run dev      # local preview
npm test         # build + Playwright checks
```

## What the tests check

- the name, all seven projects and the contact links render;
- every outbound link is https and points to GitHub or LinkedIn;
- every image has alt text and loads;
- no horizontal scroll at 320, 400, 768 and 1440 px;
- no email address or phone number in the page.

The pixel art is drawn in code with a small JavaScript DSL.
