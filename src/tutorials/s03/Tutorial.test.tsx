import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Tutorial from "./Tutorial";

vi.mock("./ViewWithComponents", () => ({
  default: () => <div>Mock view with components</div>,
}));

describe("S03 Tutorial", () => {
  it("does not mount the GIS implementation initially", () => {
    render(<Tutorial />);

    expect(
      screen.getByRole("button", { name: "Load web map" }),
    ).toBeInTheDocument();

    expect(
      screen.queryByText("Mock view with components"),
    ).not.toBeInTheDocument();
  });

  it("loads and unloads the GIS implementation on request", async () => {
    render(<Tutorial />);

    fireEvent.click(screen.getByRole("button", { name: "Load web map" }));

    expect(
      await screen.findByText("Mock view with components"),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Unload web map" }));

    expect(
      screen.queryByText("Mock view with components"),
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Load web map" }),
    ).toBeInTheDocument();
  });

  it("creates a new GIS component instance after reloading", async () => {
    render(<Tutorial />);

    fireEvent.click(screen.getByRole("button", { name: "Load web map" }));

    const firstInstance = await screen.findByText("Mock view with components");

    fireEvent.click(screen.getByRole("button", { name: "Unload web map" }));

    expect(firstInstance).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Load web map" }));

    const secondInstance = await screen.findByText("Mock view with components");

    expect(secondInstance).toBeInTheDocument();
    expect(secondInstance).not.toBe(firstInstance);
  });
});
