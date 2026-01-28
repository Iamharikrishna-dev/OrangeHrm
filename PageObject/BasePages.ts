import { Page, Locator, expect } from '@playwright/test';

export default class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ================= LOCATOR BUILDERS =================

  protected byLocator(selector: string): Locator {
    return this.page.locator(selector);
  }

  protected byRole(role: string, name?: string): Locator {
    return name
      ? this.page.getByRole(role as any, { name })
      : this.page.getByRole(role as any);
  }

  protected byText(text: string, exact = false): Locator {
    return this.page.getByText(text, { exact });
  }

  protected byPlaceholder(text: string): Locator {
    return this.page.getByPlaceholder(text);
  }

  protected byLabel(text: string): Locator {
    return this.page.getByLabel(text);
  }

  protected byTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  // ================= ACTIONS =================

  async click(selector: string) {
    await this.byLocator(selector).click();
  }

  async fill(selector: string, value: string) {
    await this.byLocator(selector).fill(value);
  }

  async clickByRole(role: string, name: string) {
    await this.byRole(role, name).click();
  }

  async fillByRole(role: string, name: string, value: string) {
    await this.byRole(role, name).fill(value);
  }

  async clickByText(text: string, exact = false) {
    await this.byText(text, exact).click();
  }

  async fillByPlaceholder(text: string, value: string) {
    await this.byPlaceholder(text).fill(value);
  }

  async clickByLabel(label: string) {
    await this.byLabel(label).click();
  }

  async clickByTestId(id: string) {
    await this.byTestId(id).click();
  }

  // ================= WAITS =================

  async waitForVisibleByLocator(selector: string) {
    await expect(this.byLocator(selector)).toBeVisible();
  }

  async waitForVisibleByRole(role: string, name: string) {
    await expect(this.byRole(role, name)).toBeVisible();
  }

  async waitForVisibleByText(text: string, exact = false) {
    await expect(this.byText(text, exact)).toBeVisible();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  // ================= ASSERTIONS =================

  async expectText(selector: string, text: string) {
    await expect(this.byLocator(selector)).toHaveText(text);
  }

  async expectTextByRole(role: string, name: string) {
    await expect(this.byRole(role, name)).toBeVisible();
  }

  async expectTextByText(text: string) {
    await expect(this.byText(text)).toBeVisible();
  }

  async expectTitle(title: string) {
    await expect(this.page).toHaveTitle(title);
  }

  async expectUrl(url: string) {
    await expect(this.page).toHaveURL(url);
  }

  // ================= UTILS =================

  async getText(selector: string): Promise<string> {
    return (await this.byLocator(selector).textContent()) ?? '';
  }

  async isVisible(selector: string): Promise<boolean> {
    return await this.byLocator(selector).isVisible();
  }

  async navigate(url: string) {
    await this.page.goto(url);
  }

  async screenshot(name: string) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }
}
