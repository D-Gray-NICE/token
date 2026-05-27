import test from "@playwright/test";
import { failedLogin } from "../utils/auth";

test("form validators flow", async ({ page }) => {
  await failedLogin(page, "ldap");

  await failedLogin(page, "local");
});
