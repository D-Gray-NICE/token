import test from "@playwright/test";
import { failedLogin } from "../utils/auth/login";

test("form validators flow", async ({ page }) => {
  await failedLogin(page, "ldap");

  await failedLogin(page, "local");
});
