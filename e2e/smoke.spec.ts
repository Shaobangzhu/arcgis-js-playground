import { expect, test } from "@playwright/test";

test("home page shows the tutorial empty state", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("ArcGIS JavaScript Playground");
  await expect(page.getByRole("heading", { name: "ArcGIS JavaScript Playground" })).toBeVisible();
  await expect(page.getByText("No tutorials have been implemented yet.")).toBeVisible();
  await expect(page.getByRole("main").getByRole("link")).toHaveCount(0);
});

const retiredLabPaths = [
  "/labs/01-hello-map",
  "/labs/02-graphics-geometries",
  "/labs/03-feature-layer",
  "/labs/04-mapview-vs-sceneview",
];

for (const path of retiredLabPaths) {
  test(`${path} shows the not-found page`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
    await page.getByRole("link", { name: "Return to the homepage" }).click();
    await expect(page.getByRole("heading", { name: "ArcGIS JavaScript Playground" })).toBeVisible();
  });
}
