import { test } from "@playwright/test";
import { login } from "../src/SCE/auth/login";

// test("Login WOS", async ({ page }) => {
//   await login(page);
//   await asignarBolsa(page);
//   await page.pause();
// });
test("Login SCE", async ({ page }) => {
  await login(page);
  await page.pause();
});
