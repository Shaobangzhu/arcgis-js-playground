import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Tutorial from "./Tutorial";

vi.mock("./WebMap", () => ({
  default: () => <div>Mock web map</div>,
}));

describe("S02 Tutorial", () => {
  it("does not mount the web map initially", () => {
    render(<Tutorial />);

    expect(
      screen.getByRole("button", { name: "Load web map" }),
    ).toBeInTheDocument();

    expect(screen.queryByText("Mock web map")).not.toBeInTheDocument();
  });

  it("loads and unloads the web map on request", async () => {
    render(<Tutorial />);

    fireEvent.click(screen.getByRole("button", { name: "Load web map" }));

    expect(await screen.findByText("Mock web map")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Unload web map" }));

    expect(screen.queryByText("Mock web map")).not.toBeInTheDocument();
  });
});
