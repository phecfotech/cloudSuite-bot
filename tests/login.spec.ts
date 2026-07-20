import { test } from "@playwright/test";
import { login } from "../src/SCE/auth/login";

test("Login SCE", async ({ page }) => {
  await login(page);
  await page.waitForLoadState("networkidle");

  await page.pause();
});
