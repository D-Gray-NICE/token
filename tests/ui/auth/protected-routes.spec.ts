import { expect, test } from "@playwright/test";

test("redirects unauthenticated users away from protected routes", async ({
  page,
}) => {
  await page.goto("/dashboard");

  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
});
