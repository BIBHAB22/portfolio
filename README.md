# Portfolio

Personal site of Bibhab Mukhopadhyay: https://bibhab22.github.io/portfolio/

Built with React, TypeScript, Tailwind CSS and Vite, and pre-rendered to static HTML.

## Develop

```bash
npm install
npm run dev
```

`npm run build` type-checks, builds and pre-renders into `dist/`. `npm run preview` serves that build.

## Update content

- Copy, experience, case studies, skills and links: `app/src/data/content.ts`
- Resume: replace `app/public/assets/Resume-Bibhab.pdf`
- Photo: replace `app/src/assets/profile.jpg`, plus `favicon.png` and `apple-touch-icon.png` in `app/public/`
- Page title and link-preview metadata: `app/index.html`

## Deploy

GitHub Pages serves the root of `master`, so the built site is committed there. Edit files in `app/`, never the
generated `index.html`, `favicon.png`, `apple-touch-icon.png`, `og.png` or `assets/` in the root.

```bash
npm run release
```

This builds the site and copies it to the root. Commit and push the result to publish it.
