# Foreleads Leadership Consulting — Vite + React + Tailwind (Build Setup)

This project includes a full Tailwind build pipeline (TailwindCSS, PostCSS, Autoprefixer) and is ready for deployment to Netlify or Vercel. Netlify Forms are enabled on the Contact form.

## Commands

```bash
npm install
npm run dev
npm run build
```

## Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Forms: The form named `contact` uses Netlify Forms.

## Notes
- Brand fonts (Montserrat, Open Sans) are loaded in `index.html`.
- Colors extended in `tailwind.config.js` (navy, gold, lightgray).


## Added Features
- React Router with `/blog` and dynamic posts (`/blog/:slug`)
- Markdown-powered posts with frontmatter (title, date, excerpt)
- Open Graph/Twitter meta tags in `index.html`
- Public assets: `public/og-image.svg`, `public/sitemap.xml`, `public/robots.txt`
- Google Analytics (gtag) + Google Tag Manager placeholders in `index.html` (replace IDs)
