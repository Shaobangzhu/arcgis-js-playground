import { render, screen } from "@testing-library/react";
import { HomePage } from "./HomePage";

describe("HomePage", () => {
  it("shows the playground heading and tutorial empty state", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { name: "ArcGIS JavaScript Playground" })).toBeInTheDocument();
    expect(screen.getByText("No tutorials have been implemented yet.")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
