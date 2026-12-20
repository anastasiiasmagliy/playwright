import { test, expect } from "@playwright/test";

test.describe("Registration", () => {
  let registerButton;
  let errorMessage;

  const name = "Anastasiia";
  const lastName = "Smith";
  const email = `aqa-anastasiia-${Date.now()}@test.com`;
  const validPassword = "Test12345";
  const differentPassword = "Test12346";
  const invalidEmail = "aqa-anastasiia.com";
  const invalidName = "Анастасія";
  const invalidLastName = "12345";
  const invalidPassword = "abc";

  const fields = [
    "#signupName",
    "#signupLastName",
    "#signupEmail",
    "#signupPassword",
    "#signupRepeatPassword",
  ];

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Sign up" }).click();

    registerButton = page.getByRole("button", {
      name: "Register",
      exact: true,
    });

    errorMessage = page.locator(".invalid-feedback");

    await expect(page.locator(".modal-content")).toBeVisible();
    await expect(page.locator(".modal-content")).toContainText("Registration");
  });

  test("Successful registration", async ({ page }) => {
    await page.locator("#signupName").fill(name);
    await page.locator("#signupLastName").fill(lastName);
    await page.locator("#signupEmail").fill(email);
    await page.locator("#signupPassword").fill(validPassword);
    await page.locator("#signupRepeatPassword").fill(validPassword);
    await expect(registerButton).toBeEnabled();
    await registerButton.click();
    await expect(page).toHaveURL("/panel/garage");
  });

  test("Passwords do not match", async ({ page }) => {
    await page.locator("#signupName").fill(name);
    await page.locator("#signupLastName").fill(lastName);
    await page.locator("#signupEmail").fill(email);
    await page.locator("#signupPassword").fill(validPassword);
    await page.locator("#signupRepeatPassword").fill(differentPassword);
    await page.locator("#signupRepeatPassword").blur();
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText("Passwords do not match");
    await expect(registerButton).toBeDisabled();
  });

  test("Register button is disabled when Name is empty", async ({ page }) => {
    await page.locator("#signupLastName").fill(lastName);
    await page.locator("#signupEmail").fill(email);
    await page.locator("#signupPassword").fill(validPassword);
    await page.locator("#signupRepeatPassword").fill(validPassword);
    await expect(page.locator("#signupName")).toBeEmpty();

    await expect(registerButton).toBeDisabled();
  });

  test("Register button is disabled when Last Name is empty", async ({
    page,
  }) => {
    await page.locator("#signupName").fill(name);
    await page.locator("#signupEmail").fill(email);
    await page.locator("#signupPassword").fill(validPassword);
    await page.locator("#signupRepeatPassword").fill(validPassword);
    await expect(page.locator("#signupLastName")).toBeEmpty();

    await expect(registerButton).toBeDisabled();
  });

  test("Register button is disabled when Email is empty", async ({ page }) => {
    await page.locator("#signupName").fill(name);

    await page.locator("#signupLastName").fill(lastName);
    await page.locator("#signupPassword").fill(validPassword);
    await page.locator("#signupRepeatPassword").fill(validPassword);
    await expect(page.locator("#signupEmail")).toBeEmpty();

    await expect(registerButton).toBeDisabled();
  });

  test("Register button is disabled when Password is empty", async ({
    page,
  }) => {
    await page.locator("#signupName").fill(name);
    await page.locator("#signupLastName").fill(lastName);
    await page.locator("#signupEmail").fill(email);
    await page.locator("#signupRepeatPassword").fill(validPassword);
    await page.locator("#signupRepeatPassword").blur();

    await expect(page.locator("#signupPassword")).toBeEmpty();

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText("Passwords do not match");

    await expect(registerButton).toBeDisabled();
  });

  test("Register button is disabled when Re-enter password is empty", async ({
    page,
  }) => {
    await page.locator("#signupName").fill(name);

    await page.locator("#signupLastName").fill(lastName);
    await page.locator("#signupEmail").fill(email);
    await page.locator("#signupPassword").fill(validPassword);
    await expect(page.locator("#signupRepeatPassword")).toBeEmpty();

    await expect(registerButton).toBeDisabled();
  });

  test("Invalid email validation", async ({ page }) => {
    await page.locator("#signupName").fill(name);
    await page.locator("#signupLastName").fill(lastName);
    await page.locator("#signupEmail").fill(invalidEmail);
    await page.locator("#signupEmail").blur();
    await page.locator("#signupPassword").fill(validPassword);
    await page.locator("#signupRepeatPassword").fill(validPassword);

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText("Email is incorrect");
    await expect(registerButton).toBeDisabled();
  });

  test("Name contains Cyrillic characters", async ({ page }) => {
    await page.locator("#signupName").fill(invalidName);
    await page.locator("#signupName").blur();

    await page.locator("#signupLastName").fill(lastName);
    await page.locator("#signupEmail").fill(email);
    await page.locator("#signupPassword").fill(validPassword);
    await page.locator("#signupRepeatPassword").fill(validPassword);

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText("Name is invalid");
    await expect(registerButton).toBeDisabled();
  });

  test("All invalid fields have a red border", async ({ page }) => {
    const errorBorderColor = "rgb(220, 53, 69)";

    await page.locator("#signupName").fill(invalidName);
    await page.locator("#signupLastName").fill(invalidLastName);
    await page.locator("#signupEmail").fill(invalidEmail);
    await page.locator("#signupPassword").fill(invalidPassword);
    await page.locator("#signupRepeatPassword").fill(validPassword);
    await page.locator("#signupRepeatPassword").blur();

    for (const field of fields) {
      await expect(page.locator(field)).toHaveCSS(
        "border-color",
        errorBorderColor,
      );
    }
    await expect(registerButton).toBeDisabled();
  });
});
