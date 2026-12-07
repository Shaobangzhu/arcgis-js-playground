import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import WebMap from "./WebMap";

vi.mock("@arcgis/map-components/components/arcgis-map", () => ({}));
vi.mock("@arcgis/map-components/components/arcgis-zoom", () => ({}));
vi.mock("@arcgis/map-components/components/arcgis-legend", () => ({}));

describe("S02 WebMap", () => {
  it("configures the official web map item", () => {
    const { container } = render(<WebMap />);

    expect(container.querySelector("arcgis-map")).toHaveAttribute(
      "item-id",
      "237b9584339446a0b56317b5962a4971",
    );
  });

  it("positions the zoom and legend components", () => {
    const { container } = render(<WebMap />);

    expect(container.querySelector("arcgis-map arcgis-zoom")).toHaveAttribute(
      "slot",
      "top-left",
    );

    expect(container.querySelector("arcgis-map arcgis-legend")).toHaveAttribute(
      "slot",
      "bottom-right",
    );
  });
});
