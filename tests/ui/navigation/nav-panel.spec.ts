import { test } from "@playwright/test";
import { login } from "../utils/auth/login";
import {
  collapseNavPanel,
  expandNavPanelViaMenu,
  expandNavPanelViaUserInfo,
  expectCollapsed,
  expectExpanded,
} from "../utils/navigation/nav-panel";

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
