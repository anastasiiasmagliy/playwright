import { test, expect } from "@playwright/test";
import { RegistrationPage } from "../pages/RegistrationPage.js";

test.describe("Registration", () => {
  let registrationPage;

  const name = "Anastasiia";
  const lastName = "Smith";
  const email = `aqa-anastasiia-${Date.now()}@test.com`;
  const validPassword = "Test12345";
  const differentPassword = "Test12346";
  const invalidEmail = "aqa-anastasiia.com";
  const invalidName = "Анастасія";
  const invalidLastName = "12345";
  const invalidPassword = "abc";

  const validUser = {
  name: "Anastasiia",
  lastName: "Smith",
  email: `aqa-anastasiia-${Date.now()}@test.com`,
  password: "Test12345",
  repeatPassword: "Test12345",
};

const emptyFields = [
  { field: "name", title: "Name" },
  { field: "lastName", title: "Last Name" },
  { field: "email", title: "Email" },
  { field: "password", title: "Password" },
  { field: "repeatPassword", title: "Re-enter password" },
];

  test.beforeEach(async ({ page }) => {
    registrationPage = new RegistrationPage(page);
    await registrationPage.open();
    await registrationPage.openRegistrationModal();
    await expect(registrationPage.registrationModal).toBeVisible();
    await expect(registrationPage.registrationModal).toContainText(
      "Registration",
    );
  });

  test("Successful registration", async ({ page }) => {
  await registrationPage.fillForm(validUser);
  await expect(registrationPage.registerButton).toBeEnabled();
  await registrationPage.registerFinish();
  await expect(page).toHaveURL("/panel/garage");
});

  test("Passwords do not match", async () => {
    await registrationPage.fillName(name);
    await registrationPage.fillLastName(lastName);
    await registrationPage.fillEmail(email);
    await registrationPage.fillPassword(validPassword);
    await registrationPage.fillRepeatedPassword(differentPassword);
    await registrationPage.signupRepeatPasswordInput.blur();
    await expect(registrationPage.errorMessage).toBeVisible();
    await expect(registrationPage.errorMessage).toContainText(
      "Passwords do not match",
    );
    await expect(registrationPage.registerButton).toBeDisabled();
  });

  for (const item of emptyFields) {
  test(`Register button is disabled when ${item.title} is empty`, async () => {
    await registrationPage.fillForm({
      ...validUser,
      [item.field]: "",
    });

    await expect(registrationPage.registerButton).toBeDisabled();
  });
}

  test("Invalid email validation", async () => {
    await registrationPage.fillName(name);
    await registrationPage.fillLastName(lastName);
    await registrationPage.fillEmail(invalidEmail);
    await registrationPage.emailInput.blur();
    await registrationPage.fillPassword(validPassword);
    await registrationPage.fillRepeatedPassword(validPassword);

    await expect(registrationPage.errorMessage).toBeVisible();
    await expect(registrationPage.errorMessage).toContainText(
      "Email is incorrect",
    );
    await expect(registrationPage.registerButton).toBeDisabled();
  });

  test("Name contains Cyrillic characters", async () => {
    await registrationPage.fillName(invalidName);
    await registrationPage.nameInput.blur();

    await registrationPage.fillLastName(lastName);
    await registrationPage.fillEmail(email);
    await registrationPage.fillPassword(validPassword);
    await registrationPage.fillRepeatedPassword(validPassword);

    await expect(registrationPage.errorMessage).toBeVisible();
    await expect(registrationPage.errorMessage).toContainText(
      "Name is invalid",
    );
    await expect(registrationPage.registerButton).toBeDisabled();
  });

  test("All invalid fields have a red border", async () => {
    const errorBorderColor = "rgb(220, 53, 69)";

    await registrationPage.fillName(invalidName);
    await registrationPage.fillLastName(invalidLastName);
    await registrationPage.fillEmail(invalidEmail);
    await registrationPage.fillPassword(invalidPassword);
    await registrationPage.fillRepeatedPassword(validPassword);
    await registrationPage.signupRepeatPasswordInput.blur();

    for (const field of registrationPage.fields) {
      await expect(field).toHaveCSS("border-color", errorBorderColor);
    }
    await expect(registrationPage.registerButton).toBeDisabled();
  });
});
