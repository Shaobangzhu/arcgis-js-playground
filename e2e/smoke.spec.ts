import { expect, test } from "@playwright/test";

test("home page exposes the initial lab list", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("ArcGIS JavaScript Playground");
  await expect(page.getByRole("heading", { name: "ArcGIS JavaScript Playground" })).toBeVisible();
  await expect(page.getByRole("link", { name: /open lab/i }).first()).toBeVisible();
});
