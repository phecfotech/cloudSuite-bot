import { expect, Page } from "@playwright/test";

export async function asignarBolsa(page: Page) {
  await expect(
    page.getByRole("button", { name: "Recepcion Recepción" }),
  ).toBeVisible();

  await page
    .getByRole("button", {
      name: "Recepcion Recepción",
    })
    .click();

  await page
    .getByRole("button", {
      name: "Recepcion Supervision",
    })
    .click();

  await page
    .getByRole("combobox", {
      name: "QA - Benavidez Nave 2 - GODREJ",
    })
    .click();

  await page.getByTestId("Option_BENAVIDEZ Nave 2 KALITEKNOS").click();

  await page
    .getByRole("button", {
      name: "Confirmar",
    })
    .click();

  const row = page.getByRole("row").filter({ hasText: "WMS0000003486" });
  await expect(row).toBeVisible({ timeout: 20000 });

  await page
    .getByRole("row")
    .filter({ hasText: "WMS0000003486" })
    .getByLabel("Seleccionar fila")
    .check();

  await page
    .getByRole("button", {
      name: "Asignar Bolsa",
      exact: true,
    })
    .click();

  await page
    .getByRole("button", {
      name: "ASIGNAR",
    })
    .click();
}
