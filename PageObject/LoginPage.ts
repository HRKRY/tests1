import { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutButton: Locator;
  readonly avatarLogin: Locator;
  readonly nameLogin: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('input[name="login"]');
    this.passwordInput = page.locator('input[name="pass"]');
    this.loginButton = page.locator('button[type="button"]');
    this.logoutButton = page.locator('button:has-text("Выйти")');
    this.avatarLogin = page.getByAltText('Tester');
    this.nameLogin = page.getByText('Tester');
  }

  async goto() {
    await this.page.goto('https://dev.topklik.online/');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await expect(this.logoutButton).toBeVisible();
    await expect(this.avatarLogin).toBeVisible();
    await expect(this.nameLogin).toBeVisible();
  }
}
