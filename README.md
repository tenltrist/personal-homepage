# Long Yujie — AI Product Portfolio

A bilingual React + Vite portfolio for an AI product practitioner and Agent Native Builder based in Kobe.

## Design direction

- Japanese editorial restraint × AI instruments
- A real color portrait establishes identity
- Real screenshots and system diagrams establish credibility
- Generated visuals unify atmosphere but never substitute for product evidence
- Three lead cases: AI Hot Tracker, Obsidian Second Brain, and MCP × JD Match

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
