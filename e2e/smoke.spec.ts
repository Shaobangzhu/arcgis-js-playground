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
