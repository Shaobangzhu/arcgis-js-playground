# Application architecture

The Vite entry point, [`src/main.tsx`](../src/main.tsx), creates a React Router browser router. [`src/app`](../src/app/) holds the shell and route builder, [`src/pages`](../src/pages/) holds the homepage and Not Found page, and [`src/styles`](../src/styles/) holds shared application CSS. [`src/tutorials`](../src/tutorials/) holds individual implementations. [`e2e`](../e2e/) tests the browser application, and [`experience-builder`](../experience-builder/) documents a separate Developer Edition environment.

## Learning plan and registry

[`learningModules.ts`](../src/data/learningModules.ts) defines the stable module identifiers, display titles, and selected tutorial IDs. TypeScript derives the module and tutorial ID types from this file. The planned denominator is the sum of the selected IDs.

[`tutorialRegistry.ts`](../src/data/tutorialRegistry.ts) records completed, owner-approved tutorials with an ID, title, description, module, official source URL, and loader. Registry validation rejects duplicate IDs and IDs outside their assigned module. The production registry currently has two entries: S02 and S03.

## Dashboard and routing

[`createAppRoutes`](../src/app/routes.tsx) validates the registry once when constructing the router. The homepage groups those same entries by module to build cards and completion counts. Both cards and route definitions call the shared path helper, so an ID such as `S02` has the URL `/tutorials/s02`. Unregistered paths reach the Not Found page. A deployed host must serve the SPA entry point for direct requests to client-side routes.

Each registered route wraps its loader in `React.lazy`. A matching route starts the dynamic import. Suspense announces the loading state, and the route error element displays a message if the implementation fails to load or render. [`TutorialLayout`](../src/components/TutorialLayout.tsx) supplies the heading, back link, description, source attribution, and a flexible implementation area.

### Explicit GIS loading

S02 and S03 use two levels of lazy loading.

The router loads the tutorial entry point when its route
is opened. The entry point loads the GIS implementation
only after explicit user interaction.

React Suspense represents implementation-module loading.
Tutorial-specific loading indicators represent SDK
initialization.

This keeps the dashboard and initial tutorial pages
independent of live GIS services.

## Ownership of ArcGIS resources

Future tutorials should register the ArcGIS web components they use inside their own implementation modules. Each tutorial owns its layers, watchers, request cancellation, and any SDK objects it explicitly creates. Remove effect-owned handles and listeners, abort outstanding requests when supported, and dispose of resources the tutorial owns when dependencies change or the component unmounts. Follow each web component's lifecycle for resources it manages. [Esri React integration guide](https://developers.arcgis.com/javascript/latest/react/)

The shell and homepage handle navigation and metadata. Sharing ends at the layout and registry because map, scene, and analysis examples may have different lifecycles. Extract common behavior when implemented tutorials demonstrate a concrete reuse case.

S03 demonstrates the separation between application state
and SDK-managed resources.

React owns the loading, ready, error, and display metadata
states. The ArcGIS map component manages its internal View,
WebMap, rendering, and interaction lifecycle.

PortalItem metadata is copied into a lightweight application
state model instead of storing SDK objects in React state.

Component-owned resources follow the SDK's default automatic
destruction behavior when the component is removed.

See the [S03 learning notes](../src/tutorials/s03/README.md)
for the implementation details and validation strategy.

## SDK and credential policies

Check npm versions and dependency metadata during an intentional upgrade.

```sh
npm view @arcgis/core versions --json
npm view @arcgis/map-components versions --json
npm view @esri/calcite-components versions --json
npm view @arcgis/core@5.2.12 version peerDependencies dependencies
npm view @arcgis/map-components@5.2.12 version peerDependencies
npm view @esri/calcite-components@5.2.2 version peerDependencies
```

Select compatible stable npm versions. Check each exact version independently because the SDK CDN patch does not determine the npm versions for all packages. Update the three exact pins and the existing lockfile together, then run `npm ci` and inspect the resolved graph with `npm ls @arcgis/core @arcgis/map-components @esri/calcite-components`. [Esri system requirements](https://developers.arcgis.com/javascript/latest/system-requirements/) · [Esri release notes](https://developers.arcgis.com/javascript/latest/release-notes/)

- Use ignored local environment files for local configuration. Values referenced through Vite's `VITE_` prefix are browser-visible. Store secrets outside the frontend and keep credentials out of source control, logs, and artifacts. OAuth client secrets must remain server-side. [Vite environment variables](https://vite.dev/guide/env-and-mode.html)
- If a future tutorial requires a browser API key, use a dedicated key with the minimum privileges and items, restrict allowed referrers, set an expiration, and rotate or revoke an exposed key. Use the placeholder-only environment example for documenting variable names. [Esri API key authentication](https://developers.arcgis.com/documentation/security-and-authentication/api-key-authentication/)
- Keep credential-dependent requests out of application startup. Make live or billable service usage an explicit local opt-in for the relevant exercise. Use synthetic inputs and mocked responses in default tests. The Chromium suite blocks requests to origins outside its local Vite server.
