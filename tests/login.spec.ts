import { test, expect } from "@playwright/test";

const URL = "https://the-internet.herokuapp.com/login";

test.describe("Login Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
  });

  test("valid credentials log in successfully", async ({ page }) => {
    await page.getByLabel("Username").fill("tomsmith");
    await page.getByLabel("Password").fill("SuperSecretPassword!");
    await page.getByRole("button", { name: /login/i }).click();

    await expect(page).toHaveURL(/secure/);
    await expect(page.locator(".flash.success")).toContainText(
      "You logged into a secure area!"
    );
  });

  test("invalid credentials show an error message", async ({ page }) => {
    await page.getByLabel("Username").fill("wronguser");
    await page.getByLabel("Password").fill("wrongpassword");
    await page.getByRole("button", { name: /login/i }).click();

    await expect(page).toHaveURL(URL); // stays on login page
    await expect(page.locator(".flash.error")).toContainText(
      "Your username is invalid!"
    );
  });
});