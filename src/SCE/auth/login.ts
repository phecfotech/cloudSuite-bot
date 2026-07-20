import { Page } from "@playwright/test";
import { config } from "../config/env";

export async function login(page: Page) {
  await page.goto(config.url);

  await page
    .getByRole("button", {
      name: "Iniciar sesión",
    })
    .click();

  await page
    .getByRole("link", {
      name: "Sign in with Andreani",
    })
    .click();

  await page
    .getByRole("textbox", { name: "someone@example.com" })
    .fill(config.user);

  await page
    .getByRole("button", {
      name: "Next",
    })
    .click();

  await page
    .getByRole("textbox", { name: "Enter the password for phe@" })
    .fill(config.password);

  await page
    .getByRole("button", {
      name: "Sign in",
    })
    .click();

  await page
    .getByRole("button", {
      name: "Yes",
    })
    .click();
}
