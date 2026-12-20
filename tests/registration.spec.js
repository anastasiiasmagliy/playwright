import { test, expect } from "@playwright/test";

test.describe("Registration", () => {
  const name = "Anastasiia";
  const lastName = "Smith";
  const email = `aqa-anastasiia-${Date.now()}@test.com`;
  const validPassword = "Test12345";

  const registerButton = page.getByRole("button", {
    name: "Register",
    exact: true,
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Sign up" }).click();
  });

  test("Successful registration", async ({ page }) => {
    await page.getByRole("button", { name: "Sign up", exact: true }).click();
    await expect(page.locator(".modal-content")).toBeVisible();
    await expect(page.locator(".modal-content")).toContainText("Registration");
    await page.locator("#signupName").fill(name);
    await page.locator("#signupLastName").fill(lastName);
    await page.locator("#signupEmail").fill(email);
    await page.locator("#signupPassword").fill(validPassword);
    await page.locator("#signupRepeatPassword").fill(validPassword);
    await expect(registerButton).toBeEnabled();
    await registerButton.click();
    await expect(page).toHaveURL("/panel/garage");
  });
});
