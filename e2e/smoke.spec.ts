import { expect, test } from "@playwright/test";

test("home page shows 0/23 on mobile without external services", async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const externalRequests: string[] = [];
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin === baseURL) {
      return route.continue();
    }
    externalRequests.push(url.origin);
    return route.abort();
  });
  await page.goto("/");

  await expect(page).toHaveTitle("ArcGIS JavaScript Playground");
  await expect(page.getByRole("heading", { name: "ArcGIS JavaScript Playground" })).toBeVisible();
  await expect(page.getByText("0/23")).toBeVisible();
  await expect(page.getByRole("region")).toHaveCount(5);
  await expect(page.getByText("No tutorials have been implemented yet.")).toHaveCount(5);
  await expect(page.getByRole("main").getByRole("link")).toHaveCount(0);
  expect(await page.locator("html").evaluate((root) => root.scrollWidth)).toBe(360);
  expect(externalRequests).toEqual([]);
});

const unregisteredPaths = [
  "/tutorials/s02",
  "/tutorials/s99",
  "/labs/01-hello-map",
  "/labs/02-graphics-geometries",
  "/labs/03-feature-layer",
  "/labs/04-mapview-vs-sceneview",
];

for (const path of unregisteredPaths) {
  test(`${path} shows the not-found page`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
    await page.getByRole("link", { name: "Return to the homepage" }).click();
    await expect(page.getByRole("heading", { name: "ArcGIS JavaScript Playground" })).toBeVisible();
  });
}
