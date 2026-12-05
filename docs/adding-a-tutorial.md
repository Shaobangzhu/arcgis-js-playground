# Adding a tutorial

1. Find the planned ID in the [learning roadmap](learning-roadmap.md). Read the official Esri tutorial and verify its title, URL, and relationship to the selected ID before registering an implementation.
2. Personally implement the core GIS functionality. Use the exercise to explain the chosen API, where processing runs, and how data and view state interact.
3. Create one directory under `src/tutorials/` using the lower-case ID, for example `src/tutorials/s02/`. Default-export the React entry component from a readable TSX file. Keep implementation-specific helpers, styles, and assets with the tutorial.
4. Register the completed, owner-approved exercise in [`src/data/tutorialRegistry.ts`](../src/data/tutorialRegistry.ts). Use the uppercase configured ID, its exact module identifier, the verified source URL, and a dynamic import of the entry component.
5. Test the behavior that matters for the exercise. Prefer deterministic fixtures or mocks. Exercise the relevant component behavior and add browser coverage for user interactions when needed.
6. Record what you learned in a short note. Include the official source, the API choices and tradeoffs, and any service, permission, or rendering requirements.
7. Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run test:e2e` before committing. Check the tutorial on a supported WebGL2 browser when it renders an interactive view.

## Illustrative registry entry

The title, description, and source URL below stand for verified values from the completed exercise. The example directory and component will exist after you implement the tutorial.

```ts
{
  id: "S02",
  title: verifiedTitle,
  description: tutorialDescription,
  module: "maps-components-portal",
  sourceUrl: verifiedEsriUrl,
  load: () => import("../tutorials/s02/Tutorial"),
}
```

The registry supplies the card and the `/tutorials/s02` route. Credit the direct Esri tutorial page through `sourceUrl` and link to it in the learning notes. Attribute any reused sample data or assets according to their terms.

## TypeScript, components, and layout

- Use strict TypeScript and ESM imports. Import ArcGIS types from their defining modules and use typed React event handlers. Add `@arcgis/map-components/types/react` when introducing ArcGIS custom elements in TSX.
- Import the custom elements used by the tutorial, such as `arcgis-map` or `arcgis-scene`, from `@arcgis/map-components/components/`. Use React 19 component events such as `onarcgisViewReadyChange`. Keep deprecated widgets and legacy view UI out of new tutorials. [Esri React integration guide](https://developers.arcgis.com/javascript/latest/react/)
- Give the map or scene a usable height and let its width follow the layout. Check narrow and wide screens. Keep SDK subscriptions, cancellable requests, and any explicit resources within the tutorial's lifecycle. See the [architecture and credential policies](architecture.md#sdk-and-credential-policies).
