# S03 — Using a View with components

## Objective

Build a GIS application using ArcGIS and Calcite web components,
access the WebMap created by the map component, and use its
PortalItem metadata to dynamically update the application UI.

## Official Tutorial

https://developers.arcgis.com/javascript/latest/tutorials/using-view-with-components/

## Implementation

- Display a preconfigured ArcGIS Online WebMap using its item ID.
- Compose the application layout using Calcite Shell, Navigation,
  and Navigation Logo components.
- Display the map legend in the bottom-right slot.
- Handle the `arcgisViewReadyChange` event through React 19.
- Access the component-managed WebMap and its PortalItem.
- Normalize metadata and bind it to Calcite component properties.
- Bind map accessibility information to the same metadata.
- Manage loading, ready, and error states.
- Support explicit loading, unloading, and recovery.

## Data Source

The WebMap is provided by the official Esri tutorial.

- Portal: ArcGIS Online
- Item ID: `05e015c5f0314db9a487a9b46cb37eca`
- [WebMap item](https://www.arcgis.com/home/item.html?id=05e015c5f0314db9a487a9b46cb37eca)

The WebMap provides the configured layers, symbology, pop-ups,
and item metadata. The application does not recreate these
configurations or perform additional spatial analysis.

Data availability and attribution remain subject to the
original item and its referenced services.

## Key Concepts

| Concept             | Responsibility                                         |
| ------------------- | ------------------------------------------------------ |
| PortalItem          | Describes a resource stored in an ArcGIS portal.       |
| WebMap              | Defines map content and configuration.                 |
| MapView             | Manages 2D visualization and interaction.              |
| Calcite Components  | Provide reusable application UI elements.              |
| Slots               | Assign child elements to component layout regions.     |
| CustomEvent         | Communicates SDK lifecycle changes to the application. |
| Type Narrowing      | Safely identifies the expected WebMap type.            |
| Discriminated Union | Represents mutually exclusive application states.      |
| ARIA                | Provides accessible map metadata.                      |

## Component Structure

- `Tutorial.tsx`: Controls explicit GIS loading and unloading
  through React state, lazy loading, and Suspense.
- `ViewWithComponents.tsx`: Manages GIS events, metadata,
  application state, and Calcite UI composition.
- `ViewWithComponents.css`: Defines a scoped, responsive
  container for the embedded GIS application.

## Data Flow

1. The user explicitly requests the web map.
2. React lazy-loads the GIS implementation.
3. The ArcGIS map component initializes the WebMap and MapView.
4. The SDK dispatches a view-ready event.
5. The event handler validates the WebMap and PortalItem.
6. PortalItem metadata is normalized into application state.
7. React updates the navigation logo and map accessibility properties.

## Design Decisions

### Declarative Web Components

The application uses ArcGIS and Calcite web components instead
of manually constructing a MapView and legacy widgets.

The Calcite Shell manages the application layout, while
ArcGIS component slots control map-specific UI placement.

### Two-Level Lazy Loading

The tutorial registry lazy-loads the tutorial entry point.

The entry point separately lazy-loads the GIS implementation
after explicit user interaction.

This keeps the dashboard and initial tutorial page independent
of live GIS services.

React Suspense represents implementation-module loading.
The Calcite Loader represents GIS initialization.

### Type-Safe Metadata Extraction

The event handler accesses the map component through
`event.currentTarget`.

An `instanceof WebMap` check narrows the map type before
accessing its PortalItem.

Nullable or blank metadata fields are normalized into safe
display values. React state stores only the metadata needed
by the application instead of retaining SDK objects.

### Reactive State Management

A discriminated union represents three application states:

- `loading`: GIS initialization is in progress.
- `ready`: Valid WebMap metadata is available.
- `error`: Initialization or metadata extraction has failed.

Navigation and accessibility properties are derived from
the same state, avoiding duplicated state and imperative
DOM updates.

The ready state does not imply that every map layer or
network request has finished updating.

### Error Handling

The application handles view initialization errors and
unexpected WebMap or PortalItem configurations.

WebMap load failures are distinguished from isolated layer
failures through the SDK's load error sources.

The loader and error message are rendered independently
of the mounted map component.

Users can unload and reload the map to recover from errors.

### Resource Lifecycle

React controls whether the GIS component is mounted.

The ArcGIS web component retains responsibility for its
internally managed View and automatic destruction.

The application does not manually destroy component-owned
SDK resources or disable automatic destruction.

### Responsive Layout and Accessibility

The Calcite Shell is embedded within the existing tutorial
layout rather than replacing the entire application shell.

A scoped CSS container provides responsive dimensions.

The map's ARIA properties and the navigation logo are
derived from the same PortalItem metadata. Loading and
error messages provide accessible status information.

External item links use appropriate new-tab link protection.

## Runtime Requirements

- A supported WebGL2 browser.
- Network access to the required ArcGIS services.
- Appropriate access permissions for the WebMap and its layers.

No additional application credentials are introduced by
this tutorial.

## Validation

### Automated Testing

| Test file                           | Tests |
| ----------------------------------- | ----: |
| `Tutorial.test.tsx`                 |     3 |
| `ViewWithComponents.test.tsx`       |    13 |
| `e2e/smoke.spec.ts` (S03 scenarios) |     2 |
| Total S03-specific tests            |    18 |

The Vitest component tests use synthetic PortalItem metadata,
mocked SDK modules, property-aware custom element test doubles,
and synthetic SDK events.

Coverage includes component configuration, lazy mounting,
metadata normalization, accessibility bindings, loading,
error handling, recovery, and remount behavior.

The Playwright tests verify navigation, direct route access,
page reload, initial component absence, and network isolation.

Default automated tests do not require live ArcGIS services.

### Manual Verification

The owner verified the following using the live WebMap:

- Initial state and explicit GIS loading.
- Map initialization and loader behavior.
- Dynamic PortalItem metadata.
- Map visualization, legend, pop-ups, pan, and zoom.
- Accessibility and keyboard navigation.
- Desktop, tablet, and mobile layouts.
- Controlled network failures and recovery.
- Repeated mounting, unloading, and navigation.

### Regression Results

At the completion of Step 07:

- Vitest: 26 of 26 tests passed across six test files.
- Playwright: 5 of 5 Chromium tests passed.
- Total: 31 of 31 automated tests passed.
- Manual verification: 8 of 8 test groups accepted.

## Known Limitations

- Live map availability depends on the referenced ArcGIS
  services and their permissions.
- No automatic retry or application-level initialization
  timeout is implemented.
- Detailed per-layer error reporting is outside the scope
  of this tutorial.
- Automated tests do not validate actual WebGL rendering
  or internal SDK resource destruction.
- Lifecycle verification does not establish the complete
  absence of memory leaks.
- Basic accessibility verification is not a full WCAG audit.

## What I Learned

- How to combine ArcGIS and Calcite web components using
  named and default slots.
- How to access Core API objects created by a web component.
- How to handle SDK events through React 19.
- How to distinguish runtime type checking from TypeScript
  type assertions.
- How to use discriminated unions to model application state.
- How to transform GIS metadata into reactive application UI.
- How to distinguish application-owned resources from
  SDK-managed resources.
- How to test custom element properties and events without
  initializing the actual GIS SDK.
- How to avoid unintended intersection types when narrowing
  SDK-specific DOM elements to test doubles.

## References

- [Official Esri tutorial](https://developers.arcgis.com/javascript/latest/tutorials/using-view-with-components/)
- [ArcGIS React integration](https://developers.arcgis.com/javascript/latest/react/)
- [ArcGIS Map Component](https://developers.arcgis.com/javascript/latest/references/map-components/arcgis-map/)
- [WebMap](https://developers.arcgis.com/javascript/latest/references/core/WebMap/)
- [PortalItem](https://developers.arcgis.com/javascript/latest/references/core/portal/PortalItem/)
- [Calcite Design System](https://developers.arcgis.com/calcite-design-system/)
- [Application architecture](../../../docs/architecture.md)
