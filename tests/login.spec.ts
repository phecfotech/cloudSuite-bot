import { test } from "@playwright/test";
import { login } from "../src/auth/login";
import { asignarBolsa } from "../src/flows/asignarBolsa";

test("Login WOS", async ({ page }) => {
  await login(page);
  await asignarBolsa(page);
  await page.pause();
});
