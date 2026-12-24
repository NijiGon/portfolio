# portfolio

A game-menu style portfolio built with React, GSAP and Vite. The art and lettering are original.

## Run
```bash
npm install
npm run dev      # local preview
npm run build    # output in dist/
```

## Make it yours
- All text, projects, skills and links are in `src/data.js`. Projects is hidden until you add one.
- The background words are `shouts` in `src/data.js`.
- Visitors can switch animation off with the **Motion** button; it starts off if their system asks for reduced motion.
- Menu names are in `src/sections.js`; colors are at the top of `src/styles.css`.
- The avatar is `src/components/Silhouette.jsx`.
- Keep in step: `<title>` and the description in `index.html`.

## Deploy to GitHub Pages
1. In the repo: Settings → Pages → Source: **GitHub Actions**.
2. Merge to `main`. `.github/workflows/deploy.yml` builds and publishes the site.
