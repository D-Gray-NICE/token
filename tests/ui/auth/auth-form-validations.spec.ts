import test from "@playwright/test";
import { triggerFormValidation } from "../utils/auth";

test("form validators flow", async ({ page }) => {
  await triggerFormValidation(page);
});
