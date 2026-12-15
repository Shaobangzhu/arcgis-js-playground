import {
  learningModules,
  plannedTutorialCount,
} from "../src/data/learningModules";
import { tutorialRegistry } from "../src/data/tutorialRegistry";
import { expect, test as base } from "@playwright/test";

const test = base.extend<{ localRequestsOnly: void }>({
  localRequestsOnly: [
    async ({ context, baseURL }, use) => {
      const externalOrigins = new Set<string>();
      await context.route("**/*", (route) => {
        const { origin } = new URL(route.request().url());
        if (origin === baseURL) {
          return route.continue();
        }
        externalOrigins.add(origin);
        return route.abort();
      });

      await use();
      expect(
        [...externalOrigins],
        "Unexpected browser request origins",
      ).toEqual([]);
    },
    { auto: true },
  ],
});

test("home page reflects the tutorial registry on mobile without external services", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");

  await expect(page).toHaveTitle("ArcGIS JavaScript Playground");
  await expect(
    page.getByRole("heading", { name: "ArcGIS JavaScript Playground" }),
  ).toBeVisible();
  await expect(
    page.getByText(`${tutorialRegistry.length}/${plannedTutorialCount}`, {
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.getByRole("region")).toHaveCount(learningModules.length);

  for (const module of learningModules) {
    const section = page.getByRole("region", {
      name: module.title,
      exact: true,
    });
    const tutorials = tutorialRegistry.filter(
      (tutorial) => tutorial.module === module.id,
    );

    await expect(
      section.getByText(
        `${tutorials.length}/${module.tutorialIds.length} completed`,
        { exact: true },
      ),
    ).toBeVisible();
    await expect(
      section.getByText("No tutorials have been implemented yet.", {
        exact: true,
      }),
    ).toHaveCount(tutorials.length === 0 ? 1 : 0);
    await expect(section.getByRole("link")).toHaveCount(tutorials.length);

    for (const tutorial of tutorials) {
      const link = section.getByRole("link", {
        name: `${tutorial.id} · ${tutorial.title}`,
        exact: true,
      });
      await expect(link).toHaveAttribute(
        "href",
        `/tutorials/${tutorial.id.toLowerCase()}`,
      );
    }
  }

  expect(await page.locator("html").evaluate((root) => root.scrollWidth)).toBe(
    360,
  );
});

// Verify that the ArcGIS map is not mounted
// before the user explicitly requests it.
test("S02 opens without loading external GIS services", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", { name: "S02 · Display a web map" }).click();

  await expect(page).toHaveURL("/tutorials/s02");

  await expect(
    page.getByRole("heading", { name: "Display a web map" }),
  ).toBeVisible();

  await expect(
    page.getByRole("button", { name: "Load web map" }),
  ).toBeVisible();

  await expect(page.locator("arcgis-map")).toHaveCount(0);

  await expect(
    page.getByRole("link", { name: "Official tutorial source" }),
  ).toHaveAttribute(
    "href",
    "https://developers.arcgis.com/javascript/latest/tutorials/display-a-web-map/",
  );

  await page.getByRole("link", { name: "Back to home" }).click();

  await expect(page).toHaveURL("/");
});

// Verify that S03 can be opened without initializing GIS services.
test("S03 opens without loading external GIS services", async ({ page }) => {
  await page.goto("/");

  await page
    .getByRole("link", {
      name: "S03 · Using a View with components",
      exact: true,
    })
    .click();

  await expect(page).toHaveURL("/tutorials/s03");

  await expect(
    page.getByRole("heading", {
      name: "Using a View with components",
      exact: true,
    }),
  ).toBeVisible();

  await expect(
    page.getByRole("button", {
      name: "Load web map",
      exact: true,
    }),
  ).toBeVisible();

  await expect(page.locator("arcgis-map")).toHaveCount(0);

  await expect(page.locator("arcgis-legend")).toHaveCount(0);

  await expect(page.locator("calcite-shell")).toHaveCount(0);

  await expect(page.locator("calcite-loader")).toHaveCount(0);

  await expect(
    page.getByRole("link", {
      name: "Official tutorial source",
    }),
  ).toHaveAttribute(
    "href",
    "https://developers.arcgis.com/javascript/latest/tutorials/using-view-with-components/",
  );

  await page.getByRole("link", { name: "Back to home" }).click();

  await expect(page).toHaveURL("/");

  await expect(
    page.getByRole("heading", {
      name: "ArcGIS JavaScript Playground",
    }),
  ).toBeVisible();
});

test("S03 supports direct access and reload without external GIS services", async ({
  page,
}) => {
  await page.goto("/tutorials/s03");

  await expect(
    page.getByRole("heading", {
      name: "Using a View with components",
      exact: true,
    }),
  ).toBeVisible();

  await expect(
    page.getByRole("button", {
      name: "Load web map",
      exact: true,
    }),
  ).toBeVisible();

  await expect(
    page.locator("arcgis-map, calcite-shell, calcite-loader"),
  ).toHaveCount(0);

  await page.reload();

  await expect(page).toHaveURL("/tutorials/s03");

  await expect(
    page.getByRole("heading", {
      name: "Using a View with components",
      exact: true,
    }),
  ).toBeVisible();

  await expect(
    page.getByRole("button", {
      name: "Load web map",
      exact: true,
    }),
  ).toBeVisible();

  await expect(
    page.locator("arcgis-map, calcite-shell, calcite-loader"),
  ).toHaveCount(0);
});

const unregisteredPaths = ["/tutorials/s99"];

for (const path of unregisteredPaths) {
  test(`${path} shows the not-found page`, async ({ page }) => {
    await page.goto(path);

    await expect(
      page.getByRole("heading", { name: "Page not found" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Return to the homepage" }).click();
    await expect(page).toHaveURL("/");
    await expect(
      page.getByRole("heading", { name: "ArcGIS JavaScript Playground" }),
    ).toBeVisible();
  });
}
