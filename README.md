# Vyora — React Website (Vite)

A fast, responsive **React + Vite** frontend for Vyora's FMCG wholesale website. Builds to a static `dist/` folder ready for **Netlify**, **GitHub Pages**, or **Cloudflare Pages**.

## Getting Started

```bash
npm install
npm run dev      # start local dev server
npm run build    # build static production bundle into dist/
npm run preview  # preview the production build locally
```

*(On Windows PowerShell with restricted script policies, use `npm.cmd` instead of `npm`.)*

## Project Structure

- `index.html` — Page title, SEO meta description, favicon, and Google Fonts.
- `vite.config.js` — Uses `base: './'` for clean relative asset paths on any static host.
- `public/assets/` — Logo, favicon, hero slideshow images, and gallery placeholder SVGs.
- `src/data/siteData.js` — **Single file to edit** all text, placeholders, stats, categories, slides, and image paths.
- `src/hooks/useReducedMotion.js` — Respects `prefers-reduced-motion`.
- `src/components/` — Modular components:
  - `Navbar.jsx`, `HeroSlideshow.jsx`, `StatsStrip.jsx`, `AboutSection.jsx`, `ProductsSection.jsx`, `GalleryMarquee.jsx`, `ContactSection.jsx`, `HowItWorksSection.jsx`, `Footer.jsx`, and `Icons.jsx`.
- `src/styles/styles.css` — Full responsive styling and `:root` brand color variables (no green anywhere).
- `src/App.jsx` & `src/main.jsx` — App entry point and section ordering.

## Where to Edit

1. **Text, Contact Details & GST Number**: open `src/data/siteData.js` and replace `[YOUR PHONE NUMBER]`, `[YOUR EMAIL]`, `[YOUR ADDRESS]`, `[YOUR GST NUMBER]`, sample statistics, company story, and product tags.
2. **Logo & Images**: replace files inside `public/assets/` (`logo.svg`, `favicon.svg`, `hero-warehouse.jpg`, `hero-supply.jpg`, `hero-shelves.jpg`, and `gallery/*.svg`). If you change a filename or extension, update its path in `src/data/siteData.js`.
3. **Colors & Fonts**: update the `:root` CSS variables at the top of `src/styles/styles.css`.
4. **Slideshow Speed**: adjust `SLIDE_INTERVAL_MS` (`5500` ms) in `src/data/siteData.js`.

## Hosting
- **Netlify / Cloudflare Pages**: connect the repo with build command `npm run build` and publish directory `dist`.
- **GitHub Pages**: run `npm run build` and publish the `dist/` folder (relative paths already work on project subpaths).
