# ArcGIS JavaScript Playground

A structured, hands-on learning environment for preparing for an Esri Application Developer – JavaScript role. The aim is to build understanding through small experiments with the ArcGIS Maps SDK for JavaScript, rather than to reproduce tutorials or ship a production application.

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
npm install
npm run dev
```

The initial scaffold does not need credentials. If a later lab uses a secured ArcGIS service, copy `.env.example` to `.env` and provide the appropriate value without committing it.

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
6. 3D with `SceneView`
7. Terrain and elevation
8. ArcGIS Online, `WebMap`, and `WebScene`
9. Experience Builder
10. WebGL
11. Interview preparation

## Initial labs

| Lab | Focus | Status |
| --- | --- | --- |
| 01 — Hello Map | `Map`, `MapView`, basemaps, lifecycle | Planned |
| 02 — Graphics & Geometries | geometries, `Graphic`, `GraphicsLayer`, symbols | Planned |
| 03 — Feature Layer | attributes, popups, renderer basics | Planned |
| 04 — MapView vs SceneView | shared `Map` model and 2D/3D | Planned |

Each route is deliberately a small shell with objectives and implementation TODOs. Adding a lab generally means adding its component, one metadata entry in `src/data/labs.ts`, and a route in `src/app/routes.tsx`.

## Interview Focus

The goal is not simply to reproduce ArcGIS tutorials. For each experiment, practice explaining why an API was selected, its architectural tradeoffs, and where work happens. In particular, develop a working understanding of:

- client-side versus server-side operations
- `Map` versus `View`, and `Layer` versus `LayerView`
- 2D versus 3D visualization choices
- cartographic and data-visualization decisions
- performance implications
- developer experience and reusable UI boundaries

## Notes and future work

Use [docs](docs/) for concise personal notes and questions as each lab develops. Experience Builder Developer Edition remains separate in [experience-builder](experience-builder/README.md), because it has its own runtime and development environment.
