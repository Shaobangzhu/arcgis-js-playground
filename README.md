# ArcGIS JavaScript Playground

A personal learning playground for the ArcGIS Maps SDK for JavaScript Associate 2026 certification and the Esri TypeScript Software Development Engineer II — ArcGIS Business Analyst interview. The playground starts with zero implemented tutorials.

## Technology

- React 19, TypeScript, and Vite
- ArcGIS Maps SDK for JavaScript and ArcGIS Map Components
- Calcite Components
- React Router
- Vitest and React Testing Library
- Playwright
- ESLint, Prettier, and GitHub Actions

## Getting started

```bash
npm ci
npm run dev
```

The homepage runs without credentials. If a future exercise uses a secured ArcGIS service, copy `.env.example` to `.env` and provide the appropriate value without committing it.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm test` | Run unit/component tests once |
| `npm run test:watch` | Run unit/component tests in watch mode |
| `npm run test:e2e` | Run the Playwright smoke test |

For the first local Playwright run, install its browser with `npx playwright install chromium`.

## Learning roadmap

1. GIS fundamentals
2. ArcGIS SDK core architecture
3. 2D visualization
4. Cartography and renderers
5. Queries and spatial analysis
6. 3D with `<arcgis-scene>`
7. Terrain and elevation
8. ArcGIS Online, `WebMap`, and `WebScene`
9. Experience Builder
10. WebGL
11. Interview preparation

## ArcGIS SDK integration

When adding a map or scene, import the custom elements that the page uses from `@arcgis/map-components/components/` and give their container an explicit height. The npm components load their ArcGIS and Calcite styles. Use React 19 component events such as `onarcgisViewReadyChange` and add `@arcgis/map-components/types/react` when introducing the first ArcGIS element in TSX. Follow [Esri’s React integration guide](https://developers.arcgis.com/javascript/latest/react/).

### Register a completed tutorial

1. Find the selected ID and its module in `src/data/learningModules.ts`.
2. Create a lower-case directory for the ID under `src/tutorials/` and default-export the React component. Keep SDK imports, view events, and cleanup inside the tutorial.
3. Add one record to `src/data/tutorialRegistry.ts` with the selected ID, title, description, module ID, official source URL, and a `load` function that uses `import()` to load the component. The dashboard card, counts, and URL are generated from that record.

## Interview Focus

The goal is not simply to reproduce ArcGIS tutorials. For each experiment, practice explaining why an API was selected, its architectural tradeoffs, and where work happens. In particular, develop a working understanding of:

- client-side versus server-side operations
- `Map` versus `View`, and `Layer` versus `LayerView`
- 2D versus 3D visualization choices
- cartographic and data-visualization decisions
- performance implications
- developer experience and reusable UI boundaries

## Notes and future work

Use [docs](docs/) for personal study notes and interview questions. Experience Builder Developer Edition has its own runtime and development environment in [experience-builder](experience-builder/README.md).
