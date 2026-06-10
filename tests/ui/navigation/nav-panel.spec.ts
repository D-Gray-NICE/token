import { expect, test } from "@playwright/test";
import { login } from "../utils/auth/login";
import {
  collapseNavPanel,
  expandNavPanelViaMenu,
  expandNavPanelViaUserInfo,
  expectCollapsed,
  expectExpanded,
} from "../utils/navigation/nav-panel";

const navLinks = [
  { path: "/dashboard/assets", name: "Asset Management" },
  { path: "/dashboard/powershell", name: "Powershell Scripting" },
  { path: "/dashboard/testing", name: "Regression Testing" },
  { path: "/dashboard/file-version", name: "File Version Integrity" },
];

test.beforeEach(async ({ page }) => {
  await login(page, "local");
});

test("nav panel is expanded by default after login", async ({ page }) => {
  await expectExpanded(page);
});

test("collapses the nav panel", async ({ page }) => {
  await collapseNavPanel(page);

  await expectCollapsed(page);
});

test("expands a collapsed nav panel via the menu button", async ({ page }) => {
  await collapseNavPanel(page);
  await expectCollapsed(page);

  await expandNavPanelViaMenu(page);

  await expectExpanded(page);
});

test("expands a collapsed nav panel via the user info avatar", async ({
  page,
}) => {
  await collapseNavPanel(page);
  await expectCollapsed(page);

  await expandNavPanelViaUserInfo(page);

  await expectExpanded(page);
});

test("navigates to each route from the nav links", async ({ page }) => {
  for (const link of navLinks) {
    await page.getByRole("link", { name: link.name }).click();

    await expect(page).toHaveURL(new RegExp(`${link.path}$`));
  }
});
