import { Page } from "@playwright/test";
import { config } from "../config/env";

export async function login(page: Page) {
  await page.goto(config.url);

  await page.getByTitle("Cloud Identities").click();

  await page.locator('[data-test-id="login-username"]').click();

  await page.locator('[data-test-id="login-username"]').fill(config.user);
  await page.locator('[data-test-id="login-password"]').click();
  await page.locator('[data-test-id="login-password"]').fill(config.password);
  await page.locator('[data-test-id="login-signin-button"]').click();
}
