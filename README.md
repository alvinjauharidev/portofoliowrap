# 2026 Wrapped Portfolio

A responsive, chapter-based developer portfolio for Alvin Jauhari. The experience takes inspiration from year-in-review storytelling, with bold editorial typography, expressive color, and natural scrolling. It does not use Spotify branding or proprietary assets.

## Project status

The initial frontend foundation and visual prototype are implemented. Personal content that has not been provided or verified is intentionally labeled as pending rather than invented. Review [`docs/2026_wrapped_portfolio_technical_documentation.md`](docs/2026_wrapped_portfolio_technical_documentation.md) for the product requirements, architecture, design system, roadmap, and acceptance criteria.

## Technology

- React 19, Vite, and TypeScript
- Tailwind CSS v4
- GSAP is included as the intended animation engine; the current prototype uses lightweight CSS animation and native scroll observation
- Lucide React icons

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local development

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Type-check and create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run lint` | Run the configured Oxlint check (currently requires investigation; see known issues). |

## Content editing

The initial typed portfolio data lives in [`src/data/portfolio.ts`](src/data/portfolio.ts). Update it with owner-approved information. Do not add unverified claims, metrics, model rankings, dates, or external links. The current project, AI workflow, experience, and contact content is placeholder-safe by design.

Presentation is in `src/App.tsx`; styling and responsive behavior are in `src/App.css` and `src/index.css`.

## Documentation

Project documentation is collected in [`docs/`](docs/):

- `2026_wrapped_portfolio_technical_documentation.md` — source-of-truth requirements and technical plan.

## Deployment

The intended hosting target is Vercel. Connect the GitHub repository in Vercel or use the Vercel CLI after authenticating through its supported login flow. Do not put access tokens in source files, commits, or chat. No production deployment is currently verified.

## Known issues / follow-up

- `npm run build` succeeds, but Vite reports a CSS `@import` ordering warning for the external Google Fonts stylesheet.
- `npm run lint` currently exits with an output parsing error and has not been validated.
- GSAP is installed, but the current prototype does not yet use GSAP/ScrollTrigger choreography.
- Add owner-confirmed content and complete responsive, keyboard, reduced-motion, and browser QA before release.
