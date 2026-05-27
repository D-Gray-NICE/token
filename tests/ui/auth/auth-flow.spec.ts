import test from "@playwright/test";
import { login } from "../utils/auth/login";
import { logout } from "../utils/auth/logout";

test("ldap login and logout flow", async ({ page }) => {
  await login(page, "ldap");

  await logout(page);
});

test("local login and logout flow", async ({ page }) => {
  await login(page, "local");

  await logout(page);
});
