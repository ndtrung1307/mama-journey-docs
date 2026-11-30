# mama-journey-docs

VitePress site with QC/QE checklists and editorial docs for the Mama Journey app. Live: https://ndtrung1307.github.io/mama-journey-docs/

- `npm run dev` (http://localhost:5173), `npm run build`
- `docs/qc/` per-screen QC checklists · `docs/editorial/` V2 content rules + schema · `docs/deploy/` TestFlight · sidebar/config in `docs/.vitepress/`
- Push to `main` → GitHub Pages deploys automatically.
- Content is in Vietnamese. Editorial source of truth lives in the app repo (`../mama-journey/docs/content/`); keep this site in sync with it, not the other way round.
