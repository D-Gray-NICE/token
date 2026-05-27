import { Page, expect } from "@playwright/test";

export async function triggerFormValidation(page: Page) {
  await page.goto("/login");

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByText("Username is required.")).toBeVisible();
  await expect(page.getByText("Password is required.")).toBeVisible();

  await page.locator('input[name="username"]').fill("test-user");

  await expect(page.getByText("Username is required.")).not.toBeVisible();
  await expect(page.getByText("Password is required.")).toBeVisible();

  await page.locator('input[name="password"]').fill("test-password");

  await expect(page.getByText("Username is required.")).not.toBeVisible();
  await expect(page.getByText("Password is required.")).not.toBeVisible();
}
