import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import ViewWithComponents from "./ViewWithComponents";

type PortalItemFixture = {
  title?: string | null;
  snippet?: string | null;
  thumbnailUrl?: string | null;
  itemPageUrl?: string | null;
};

// Use the same constructor for the production instanceof check
// and the synthetic WebMap instances.
const { MockWebMap } = vi.hoisted(() => {
  class MockWebMap {
    portalItem: PortalItemFixture | null;

    constructor(portalItem: PortalItemFixture | null) {
      this.portalItem = portalItem;
    }
  }

  return { MockWebMap };
});

vi.mock("@arcgis/core/WebMap.js", () => ({
  default: MockWebMap,
}));

// Prevent real ArcGIS and Calcite component initialization.
vi.mock("@arcgis/map-components/components/arcgis-map", () => ({}));

vi.mock("@arcgis/map-components/components/arcgis-legend", () => ({}));

vi.mock("@esri/calcite-components/components/calcite-shell", () => ({}));

vi.mock("@esri/calcite-components/components/calcite-navigation", () => ({}));

vi.mock(
  "@esri/calcite-components/components/calcite-navigation-logo",
  () => ({}),
);

vi.mock("@esri/calcite-components/components/calcite-loader", () => ({}));

// Minimal property-aware custom elements for React 19.
class MockArcgisMap extends HTMLElement {
  ready = false;

  map: object | null = null;

  loadErrorSources: object[] = [];

  aria:
    | {
        label: string;
        description: string;
      }
    | undefined = undefined;
}

class MockNavigationLogo extends HTMLElement {
  heading: string | undefined = undefined;
  description: string | undefined = undefined;
  thumbnail: string | undefined = undefined;
  href: string | undefined = undefined;
  label: string | undefined = undefined;
  target: string | undefined = undefined;
  rel: string | undefined = undefined;
}

beforeAll(() => {
  customElements.define("arcgis-map", MockArcgisMap);

  customElements.define("calcite-navigation-logo", MockNavigationLogo);
});

const sampleMetadata: PortalItemFixture = {
  title: "  Educational Attainment  ",
  snippet: "  Synthetic map description  ",
  thumbnailUrl: "https://example.invalid/thumbnail.png",
  itemPageUrl: "https://example.invalid/web-map",
};

type MapEventName =
  "arcgisViewReadyChange" | "arcgisViewReadyError" | "arcgisLoadError";

function emitMapEvent(map: MockArcgisMap, eventName: MapEventName): void {
  fireEvent(
    map,
    new CustomEvent(eventName, {
      bubbles: true,
      composed: true,
    }),
  );
}

function renderView() {
  const { container } = render(<ViewWithComponents />);

  const map = container.querySelector<Element>("arcgis-map");

  const logo = container.querySelector<Element>("calcite-navigation-logo");

  if (
    !(map instanceof MockArcgisMap) ||
    !(logo instanceof MockNavigationLogo)
  ) {
    throw new Error("Expected S03 custom element test doubles.");
  }

  return { container, map, logo };
}

function makeViewReady(
  map: MockArcgisMap,
  portalItem: PortalItemFixture | null = sampleMetadata,
): void {
  map.map = new MockWebMap(portalItem);
  map.ready = true;

  emitMapEvent(map, "arcgisViewReadyChange");
}

describe("S03 ViewWithComponents", () => {
  // UT-S03-04
  it("configures the official WebMap and component slots", () => {
    const { container, map, logo } = renderView();

    expect(map).toHaveAttribute("item-id", "05e015c5f0314db9a487a9b46cb37eca");

    expect(
      container.querySelector("calcite-shell > calcite-navigation"),
    ).toHaveAttribute("slot", "header");

    expect(logo).toHaveAttribute("slot", "logo");

    expect(container.querySelector("calcite-shell > arcgis-map")).toBe(map);

    expect(map.querySelector("arcgis-legend")).toHaveAttribute(
      "slot",
      "bottom-right",
    );
  });

  // UT-S03-05
  it("shows the loader while keeping the map mounted", () => {
    const { container, map, logo } = renderView();

    const loader = container.querySelector("calcite-loader");

    expect(loader).toBeInTheDocument();

    expect(loader).toHaveAttribute("label", "Loading web map");

    expect(loader).toHaveAttribute("type", "indeterminate");

    expect(map).toBeInTheDocument();
    expect(logo.heading).toBe("Web map");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  // UT-S03-06
  it("ignores a ready event when the view is not ready", () => {
    const { container, map, logo } = renderView();

    map.map = new MockWebMap(sampleMetadata);

    emitMapEvent(map, "arcgisViewReadyChange");

    expect(container.querySelector("calcite-loader")).toBeInTheDocument();

    expect(logo.heading).toBe("Web map");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  // UT-S03-07
  it("binds normalized PortalItem metadata and accessibility properties", () => {
    const { container, map, logo } = renderView();

    makeViewReady(map);

    expect(container.querySelector("calcite-loader")).not.toBeInTheDocument();

    expect(logo.heading).toBe("Educational Attainment");

    expect(logo.description).toBe("Synthetic map description");

    expect(logo.thumbnail).toBe(sampleMetadata.thumbnailUrl);
    expect(logo.href).toBe(sampleMetadata.itemPageUrl);

    expect(logo.label).toBe(
      "Open ArcGIS Online item for Educational Attainment",
    );

    expect(logo.target).toBe("_blank");

    expect(logo.rel?.split(/\s+/)).toEqual(
      expect.arrayContaining(["noopener", "noreferrer"]),
    );

    expect(map.aria).toEqual({
      label: "Educational Attainment",
      description: "Synthetic map description",
    });

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  // UT-S03-08 through UT-S03-10
  it.each([null, undefined, "   "])(
    "normalizes missing or blank metadata fields (%s)",
    (value) => {
      const { container, map, logo } = renderView();

      makeViewReady(map, {
        title: value,
        snippet: value,
        thumbnailUrl: value,
        itemPageUrl: value,
      });

      expect(logo.heading).toBe("Web map");
      expect(logo.description ?? "").toBe("");
      expect(logo.thumbnail ?? "").toBe("");
      expect(logo.href ?? "").toBe("");
      expect(logo.target ?? "").toBe("");
      expect(logo.rel ?? "").toBe("");
      expect(logo.label).toBe("Web map");

      expect(map.aria).toEqual({
        label: "Web map",
        description: "",
      });

      expect(container.querySelector("calcite-loader")).not.toBeInTheDocument();

      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    },
  );

  // UT-S03-11
  it("reports an unexpected map type", () => {
    const { container, map } = renderView();

    map.ready = true;
    map.map = {};

    emitMapEvent(map, "arcgisViewReadyChange");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "The loaded map is not a WebMap.",
    );

    expect(container.querySelector("calcite-loader")).not.toBeInTheDocument();
  });

  // UT-S03-12
  it("reports unavailable PortalItem metadata", () => {
    const { container, map } = renderView();

    makeViewReady(map, null);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Web map metadata is unavailable.",
    );

    expect(container.querySelector("calcite-loader")).not.toBeInTheDocument();
  });

  // UT-S03-13
  it("handles a view initialization error", () => {
    const { container, map } = renderView();

    emitMapEvent(map, "arcgisViewReadyError");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Unable to initialize the web map.",
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Unload the map and try again.",
    );

    expect(container.querySelector("calcite-loader")).not.toBeInTheDocument();

    expect(map).toBeInTheDocument();
  });

  // UT-S03-14
  it("reports a load failure associated with the current WebMap", () => {
    const { container, map } = renderView();

    const webMap = new MockWebMap(sampleMetadata);

    map.map = webMap;
    map.loadErrorSources = [webMap];

    emitMapEvent(map, "arcgisLoadError");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Unable to load the web map.",
    );

    expect(container.querySelector("calcite-loader")).not.toBeInTheDocument();
  });

  // UT-S03-15
  it("preserves the ready state after an isolated layer load failure", () => {
    const { container, map, logo } = renderView();

    makeViewReady(map);

    const failedLayer = {};

    map.loadErrorSources = [failedLayer];

    emitMapEvent(map, "arcgisLoadError");

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    expect(container.querySelector("calcite-loader")).not.toBeInTheDocument();

    expect(logo.heading).toBe("Educational Attainment");
  });

  // UT-S03-16
  it("recovers from an error when a valid ready event arrives", () => {
    const { container, map, logo } = renderView();

    makeViewReady(map);

    emitMapEvent(map, "arcgisViewReadyError");

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(logo.heading).toBe("Web map");
    expect(logo.href ?? "").toBe("");

    makeViewReady(map, {
      ...sampleMetadata,
      title: "Recovered web map",
    });

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    expect(container.querySelector("calcite-loader")).not.toBeInTheDocument();

    expect(logo.heading).toBe("Recovered web map");

    expect(map.aria).toEqual({
      label: "Recovered web map",
      description: "Synthetic map description",
    });
  });
});
