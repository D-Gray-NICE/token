import test from "@playwright/test";
import { login, logout } from "../utils/auth";

test("ldap login and logout flow", async ({ page }) => {
  await login(page, "ldap");

  await logout(page);
});

test("local login and logout flow", async ({ page }) => {
  await login(page, "local");

  await logout(page);
});
