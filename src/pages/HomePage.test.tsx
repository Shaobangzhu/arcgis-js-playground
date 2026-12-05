import { render, screen, within } from "@testing-library/react";
import { tutorialRegistry } from "../data/tutorialRegistry";
import { HomePage } from "./HomePage";

describe("HomePage", () => {
  it("shows all five learning modules and 0/23 progress with the production registry", () => {
    expect(tutorialRegistry).toHaveLength(0);
    render(<HomePage tutorials={tutorialRegistry} />);

    expect(screen.getByRole("heading", { name: "ArcGIS JavaScript Playground" })).toBeInTheDocument();
    expect(screen.getByText("0/23")).toBeInTheDocument();
    expect(screen.getByText(/React 19.*TypeScript.*ArcGIS Maps SDK for JavaScript/)).toBeInTheDocument();

    const expectedModules = [
      { title: "Maps, Components, and Portal", count: 7 },
      { title: "Cartography, Query, and Editing", count: 6 },
      { title: "Geocoding and Geometry", count: 5 },
      { title: "Authentication and 3D", count: 2 },
      { title: "Business Analyst", count: 3 },
    ];

    expect(screen.getAllByRole("region")).toHaveLength(expectedModules.length);
    for (const { title, count } of expectedModules) {
      const module = within(screen.getByRole("region", { name: title }));
      expect(module.getByText(`0/${count} completed`)).toBeInTheDocument();
      expect(module.getByText("No tutorials have been implemented yet.")).toBeInTheDocument();
    }

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
