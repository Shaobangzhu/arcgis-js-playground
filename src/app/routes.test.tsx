import { fireEvent, render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { vi } from "vitest";
import type { Tutorial } from "../data/tutorialRegistry";
import { createAppRoutes } from "./routes";

const fixtureTutorial = {
  id: "S02",
  title: "Synthetic tutorial",
  description: "Content for the registry integration test.",
  module: "maps-components-portal",
  sourceUrl: "https://example.com/synthetic-tutorial",
  load: () => import("../test/SyntheticTutorial"),
} satisfies Tutorial;

describe("createAppRoutes", () => {
  it("derives the card and route from one entry and loads the implementation on navigation", async () => {
    let finishLoading!: () => void;
    const loading = new Promise<void>((resolve) => { finishLoading = resolve; });
    const load = vi.fn(async () => {
      await loading;
      return fixtureTutorial.load();
    });
    const router = createMemoryRouter(createAppRoutes([{ ...fixtureTutorial, load }]));
    render(<RouterProvider router={router} />);

    const module = within(screen.getByRole("region", { name: "Maps, Components, and Portal" }));
    const card = module.getByRole("link", { name: "S02 · Synthetic tutorial" });
    expect(card).toHaveAttribute("href", "/tutorials/s02");
    expect(module.getByText("1/7 completed")).toBeInTheDocument();
    expect(screen.getByText("1/23")).toBeInTheDocument();
    expect(load).not.toHaveBeenCalled();

    fireEvent.click(card);
    expect(await screen.findByRole("status")).toHaveTextContent("Loading tutorial…");
    expect(load).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("heading", { name: fixtureTutorial.title })).toBeInTheDocument();
    expect(screen.getByText(fixtureTutorial.description)).toBeInTheDocument();
    expect(screen.getByText("S02")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Official tutorial source" })).toHaveAttribute(
      "href",
      fixtureTutorial.sourceUrl,
    );

    finishLoading();
    expect(await screen.findByText("Synthetic tutorial content")).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "Back to home" }));
    expect(await screen.findByRole("heading", { name: "ArcGIS JavaScript Playground" })).toBeInTheDocument();
  });

  it("shows a readable error when an implementation fails to load", async () => {
    const load = async () => { throw new Error("Synthetic import failure"); };
    const router = createMemoryRouter(createAppRoutes([{ ...fixtureTutorial, load }]), {
      initialEntries: ["/tutorials/s02"],
    });
    render(<RouterProvider router={router} onError={() => {}} />);

    expect(await screen.findByRole("alert")).toHaveTextContent("The tutorial could not be displayed.");
    expect(screen.getByRole("heading", { name: fixtureTutorial.title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  });

  it("rejects duplicate tutorial IDs", () => {
    expect(() => createAppRoutes([fixtureTutorial, fixtureTutorial])).toThrow("Duplicate tutorial ID S02.");
  });

  it("shows Not Found for a planned tutorial without a registry entry", () => {
    const router = createMemoryRouter(createAppRoutes([]), {
      initialEntries: ["/tutorials/s02"],
    });
    render(<RouterProvider router={router} />);

    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Return to the homepage" })).toHaveAttribute("href", "/");
  });

  it("rejects tutorial IDs assigned to the wrong learning module", () => {
    expect(() => createAppRoutes([{ ...fixtureTutorial, module: "business-analyst" }])).toThrow(
      "Tutorial S02 is outside module business-analyst.",
    );
  });
});
