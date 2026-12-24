import { test, expect } from "@playwright/test";
test("homepage loads", async ({ page }) => {
  await page.goto("");
  await expect(page).toHaveTitle(/UrbanKart/);
  await expect(page.getByAltText("Practice Store logo")).toBeVisible();
});
