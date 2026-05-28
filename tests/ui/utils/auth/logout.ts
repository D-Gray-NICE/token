import { Page, expect } from "@playwright/test";

export async function logout(page: Page) {
  await page
    .getByRole("button", {
      name: /logout|log out|sign out/i,
    })
    .click();

  await expect(page).toHaveURL(/\/login/);
}
