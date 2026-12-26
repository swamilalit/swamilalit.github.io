# swamilalit.github.io

Personal site of Lalit Swami, Data Science Lead in Dubai: https://swamilalit.github.io

Built with [Astro](https://astro.build) and Tailwind CSS. Static HTML, no client framework, light and dark themes. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```
npm ci
npm run dev      # http://localhost:4321
npm run build    # type-check + build to dist/
```

Content lives in `src/data/profile.json`, which is generated from a private facts file; edit that, not the page. Colours and the font in `src/styles/look.css` are generated the same way. `public/llms.txt` gives AI answer engines a plain-text version of the profile.
