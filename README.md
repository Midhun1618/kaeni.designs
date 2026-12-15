# KAENI website (React + Vite)

Run it locally (needs Node.js):

    npm install
    npm run dev

Build for hosting: `npm run build`, then upload the `dist` folder. A ready-made `dist` is included.

- Text and photos: `src/content.js`
- Sections: `src/components/`
- Colours, type, layout: `src/styles.css`
- Textures and logo: `public/assets/`


## SEO

- The page title, description, social sharing metadata, favicon and Brand structured data are configured in `index.html`.
- `public/robots.txt` allows search engines to crawl the site.
- Add your final production domain and a sitemap when the domain is live. Do not publish a placeholder canonical URL.
- Replace the current logo-based social preview with a dedicated 1200×630 social image when available.
