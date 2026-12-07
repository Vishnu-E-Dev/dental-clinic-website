import { expect, test } from "@playwright/test";

const mainRoutes = [
  "/",
  "/about-us",
  "/doctors",
  "/dental-services",
  "/smile-gallery",
  "/patient-corner",
  "/blog",
  "/book-appointment",
  "/contact-us",
];

const treatmentRoutes = [
  "/dental-services/general-dentistry",
  "/dental-services/cosmetic-dentistry",
  "/dental-services/dental-implants",
  "/dental-services/orthodontics-clear-aligners",
  "/dental-services/root-canal-treatment",
  "/dental-services/pediatric-dentistry",
  "/dental-services/teeth-whitening",
  "/dental-services/crowns-and-bridges",
  "/dental-services/oral-surgery",
  "/dental-services/preventive-dentistry",
];

test.describe("public routing", () => {
  for (const route of mainRoutes) {
    test(`loads ${route}`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.ok()).toBeTruthy();
      await expect(page.locator("#main-content")).toBeVisible();
    });
  }

  for (const route of treatmentRoutes) {
    test(`loads treatment ${route}`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.ok()).toBeTruthy();
      await expect(page.locator("#main-content")).toBeVisible();
    });
  }

  test("invalid treatment slug returns not found", async ({ page }) => {
    const response = await page.goto("/dental-services/not-a-real-treatment");
    expect(response?.status()).toBe(404);
  });
});

test.describe("header and footer", () => {
  test("desktop header exposes booking CTA and footer links", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await expect(
      page.getByRole("banner").getByRole("link", { name: /book appointment/i }).or(
        page.getByRole("banner").getByRole("button", { name: /book appointment/i }),
      ),
    ).toBeVisible();
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: "About Us" }),
    ).toBeVisible();
    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Dental Implants" }),
    ).toBeVisible();
  });

  test("mobile navigation opens and navigates", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog", { name: /DentalCare/i })).toBeVisible();
    await page.getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL(/\/contact-us$/);
  });

  test("mobile quick actions are present", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await expect(page.getByRole("link", { name: /book appointment/i }).last()).toBeVisible();
    await expect(page.getByRole("button", { name: /call clinic/i })).toBeDisabled();
    await expect(page.getByRole("button", { name: /whatsapp/i })).toBeDisabled();
  });
});
