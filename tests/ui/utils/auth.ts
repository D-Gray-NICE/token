import { expect, Page } from "@playwright/test";
import { testLdapUser, testLocalUser } from "../fixtures/users";

type AuthMethod = "ldap" | "local";

export async function login(page: Page, method: AuthMethod) {
  const user = method === "ldap" ? testLdapUser : testLocalUser;

  await page.goto("/login");

  await page.locator('input[name="username"]').fill(user.username);

  await page.locator('input[name="password"]').fill(user.password);

  if (method === "ldap") {
    await page.getByLabel("Active Directory").check();
  } else {
    await page.getByLabel("Local Account").check();
  }

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).not.toHaveURL(/\/login/);
}

export async function logout(page: Page) {
  await page
    .getByRole("button", {
      name: /logout|log out|sign out/i,
    })
    .click();

  await expect(page).toHaveURL(/\/login/);
}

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

export async function failedLogin(page: Page, method: AuthMethod) {
  const user = method === "ldap" ? testLdapUser : testLocalUser;

  await page.goto("/login");

  await page.locator('input[name="username"]').fill(user.username);

  await page.locator('input[name="password"]').fill(user.password);

  if (method === "local") {
    await page.getByLabel("Active Directory").check();
  } else {
    await page.getByLabel("Local Account").check();
  }

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText("Invalid username or password.")).toBeVisible();
}
