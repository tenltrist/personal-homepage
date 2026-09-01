# Long Yujie — AI Product & Workflow Portfolio

A bilingual React + Vite portfolio focused on real AI workflow practice across Japan-market and biopharma work.

## Design direction

- Japanese editorial restraint × evidence-led product storytelling
- Personal portrait slots remain intentionally empty until the owner approves real images
- Real product screenshots and internal work artifacts establish credibility
- Three lead cases: AI Hot Tracker, Medical Translator, and internal AI enablement
- Personal Cognition OS and smaller tools are presented with explicit maturity boundaries

## Run locally

Do not open `index.html` through a `file://` URL. Vite needs a local server:

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Build and deployment

```bash
npm run build
```

The GitHub Actions workflow publishes `dist` to GitHub Pages. The production site is:

https://tenltrist.github.io/personal-homepage/
