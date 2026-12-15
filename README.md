# ArcGIS JavaScript Playground

A personal, hands-on playground for the ArcGIS Maps SDK for JavaScript Associate 2026 certification and the Esri TypeScript Software Development Engineer II — ArcGIS Business Analyst interview. Each completed exercise should build a GIS capability and leave enough notes to explain the implementation and its tradeoffs in an interview.

## Learning progress

**2 of 23 tutorials implemented.** The homepage shows progress from the tutorial registry.

| Learning module                 | Planned |
| ------------------------------- | ------: |
| Maps, Components, and Portal    |       7 |
| Cartography, Query, and Editing |       6 |
| Geocoding and Geometry          |       5 |
| Authentication and 3D           |       2 |
| Business Analyst                |       3 |

See the [learning roadmap](docs/learning-roadmap.md) for the selected IDs.

### Implemented tutorials

| ID  | Tutorial                     | Learning notes                       |
| --- | ---------------------------- | ------------------------------------ |
| S02 | Display a web map            | [Notes](src/tutorials/s02/README.md) |
| S03 | Using a View with components | [Notes](src/tutorials/s03/README.md) |

## Technology

The lockfile resolves React and React DOM 19.3.0, React Router 7.18.4, TypeScript 6.0.3, and Vite 8.3.1. The quality tools include ESLint, Vitest, React Testing Library, Playwright, and GitHub Actions.

| SDK package                | Locked version |
| -------------------------- | -------------- |
| `@arcgis/core`             | `5.2.12`       |
| `@arcgis/map-components`   | `5.2.12`       |
| `@esri/calcite-components` | `5.2.2`        |

## Getting started

Use Node.js 24 to match CI. Install from the committed lockfile and open the local URL printed by Vite.

```sh
npm ci
npm run dev
```

The homepage runs without an ArcGIS account, credentials, or live GIS services.

## Development and validation

| Command              | Purpose                              |
| -------------------- | ------------------------------------ |
| `npm ci`             | Install the locked dependency tree   |
| `npm run dev`        | Start the local Vite server          |
| `npm run lint`       | Run ESLint                           |
| `npm run typecheck`  | Check TypeScript                     |
| `npm test`           | Run Vitest once                      |
| `npm run test:watch` | Run Vitest in watch mode             |
| `npm run build`      | Type-check and build the application |
| `npm run preview`    | Serve the production build locally   |
| `npm run test:e2e`   | Run the Playwright Chromium suite    |

Before the first browser test, run `npx playwright install chromium`. On Linux, use `npx playwright install --with-deps chromium` if the browser system dependencies are missing. GitHub Actions runs the static checks, unit tests, and build in one job and the Chromium suite in a separate job.

## Repository architecture

- [Module configuration](src/data/learningModules.ts) defines the learning plan and selected IDs.
- [Tutorial registry](src/data/tutorialRegistry.ts) contains completed, owner-approved tutorials. One record generates the dashboard card and the lazy route.
- [Route builder](src/app/routes.tsx) supplies the homepage, registered tutorial routes, and the Not Found fallback. [TutorialLayout](src/components/TutorialLayout.tsx) provides shared navigation and attribution.
- [Tutorial implementations](src/tutorials/) each live in a directory named after their lower-case ID. [Experience Builder](experience-builder/README.md) has a separate runtime. [Study notes](docs/) cover GIS and interview topics.

For a new tutorial, verify its official source, personally implement the GIS functionality, and add one registry entry and appropriate tests. See the [contribution guide](docs/adding-a-tutorial.md) and [architecture notes](docs/architecture.md).

## SDK and credential policies

- Use compatible stable npm releases. Keep exact SDK versions in `package.json`, update the existing lockfile with npm, and validate with `npm ci`. Check npm metadata for all three packages and match the core and component peer requirements before upgrading. See the [SDK and credential policies](docs/architecture.md#sdk-and-credential-policies).
- Treat values exposed through `VITE_` variables as browser-visible. Keep tokens, API secrets, and OAuth client secrets out of Git, browser bundles, logs, and test artifacts. A browser API key used in a future exercise must be scoped to the required privileges, items, and allowed referrers. [Vite environment variables](https://vite.dev/guide/env-and-mode.html) · [Esri API key authentication](https://developers.arcgis.com/documentation/security-and-authentication/api-key-authentication/)
- Keep application startup free of credential-dependent requests. Default CI uses local fixtures and browser routes and makes no billable or external GIS calls.

## Official Esri resources

- [ArcGIS Maps SDK for JavaScript tutorials](https://developers.arcgis.com/javascript/latest/tutorials/)
- [React integration guide](https://developers.arcgis.com/javascript/latest/react/)
- [SDK release notes](https://developers.arcgis.com/javascript/latest/release-notes/)
- [SDK system requirements](https://developers.arcgis.com/javascript/latest/system-requirements/)
- [Authentication and access tokens](https://developers.arcgis.com/javascript/latest/secure-resources/)
