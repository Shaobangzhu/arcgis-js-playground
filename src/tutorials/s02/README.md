# S02 — Display a web map

## Objective

Display a preconfigured ArcGIS Online web map in a React 19 and TypeScript application using ArcGIS Maps SDK for JavaScript 5.2.

## Official Tutorial

https://developers.arcgis.com/javascript/latest/tutorials/display-a-web-map/

## Implementation

- Load a Web Map using its ArcGIS Online item ID.
- Display the map using the `arcgis-map` web component.
- Add zoom controls and a legend using component slots.
- Inspect feature attributes through interactive pop-ups.
- Load the GIS implementation only after explicit user interaction.

## Key Concepts

| Concept        | Responsibility                                 |
| -------------- | ---------------------------------------------- |
| Portal Item    | Represents a resource stored in ArcGIS Online. |
| WebMap         | Defines map content and configuration.         |
| MapView        | Handles 2D visualization and interaction.      |
| Web Components | Provide reusable map UI elements.              |
| Slots          | Control the placement of child components.     |

## Design Decisions

The tutorial uses declarative Web Components instead of manually constructing a MapView and legacy widgets.

The ArcGIS implementation is lazy-loaded after user interaction to avoid external GIS requests during initial application loading.

## Runtime Requirements

- A supported WebGL2 browser.
- Network access to ArcGIS services.
- Appropriate permissions for the web map and its referenced layers.

## Validation

- Unit tests validate component configuration and React behavior.
- Playwright verifies tutorial navigation without external services.
- Manual verification covers live map rendering, zoom, legend, pop-ups, and navigation.

## What I Learned

Complete this section after manually implementing and verifying the tutorial.
