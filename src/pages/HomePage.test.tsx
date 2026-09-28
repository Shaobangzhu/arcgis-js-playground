import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HomePage } from "./HomePage";

describe("HomePage", () => {
  it("shows the playground heading and initial labs", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "ArcGIS JavaScript Playground" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /open lab/i })).toHaveLength(4);
  });
});
