export class RegistrationPage {
  constructor(page) {
    this.page = page;
    this.nameInput = page.locator("#signupName");
    this.lastNameInput = page.locator("#signupLastName");
    this.emailInput = page.locator("#signupEmail");
    this.passwordInput = page.locator("#signupPassword");
    this.signupRepeatPasswordInput = page.locator("#signupRepeatPassword");
    this.errorMessage = page.locator(".invalid-feedback");
    this.registerButton = page.getByRole("button", {
      name: "Register",
      exact: true,
    });
    this.signUpButton = page.getByRole("button", {
      name: "Sign up",
    });

    this.registrationModal = page.locator(".modal-content");

    this.fields = [
  this.nameInput,
  this.lastNameInput,
  this.emailInput,
  this.passwordInput,
  this.signupRepeatPasswordInput,
];
  }

  async open() {
    await this.page.goto("/");
  }

  async openRegistrationModal() {
    await this.signUpButton.click();
  }

  async fillForm({ name, lastName, email, password, repeatPassword }) {
  await this.fillName(name);
  await this.fillLastName(lastName);
  await this.fillEmail(email);
  await this.fillPassword(password);
  await this.fillRepeatedPassword(repeatPassword);
}

  async fillName(name) {
    await this.nameInput.fill(name);
  }
  async fillLastName(lastName) {
    await this.lastNameInput.fill(lastName);
  }
  async fillEmail(email) {
    await this.emailInput.fill(email);
  }
  async fillPassword(validPassword) {
    await this.passwordInput.fill(validPassword);
  }
  async fillRepeatedPassword(validPassword) {
    await this.signupRepeatPasswordInput.fill(validPassword);
  }

  async registerFinish() {
    await this.registerButton.click();
  }
}
