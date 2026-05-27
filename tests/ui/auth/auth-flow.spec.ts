import test from "@playwright/test";
import { login } from "../utils/auth";

test("ldap login and logout flow", async ({ page }) => {
  await login(page, "ldap");
});
