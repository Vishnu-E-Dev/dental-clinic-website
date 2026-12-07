import { expect, test } from "@playwright/test";

test("home page loads with website chrome", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#main-content")).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Exceptional Dental Care. Beautiful, Confident Smiles.",
    }),
  ).toBeVisible();
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
});
