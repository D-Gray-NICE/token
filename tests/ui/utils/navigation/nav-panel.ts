import { Locator, Page, expect } from "@playwright/test";

export function navPanel(page: Page): Locator {
  return page.getByRole("complementary");
}

export async function expectExpanded(page: Page) {
  // The logo, collapse control and per-link labels only render while expanded.
  await expect(navPanel(page).getByRole("link", { name: /token logo/i })).toBeVisible();
  await expect(navPanel(page).getByRole("link", { name: "Asset Management" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveCount(0);
}

export async function expectCollapsed(page: Page) {
  // While collapsed the header swaps to the hamburger menu and the logo unmounts.
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Expand navigation panel" })).toBeVisible();
  await expect(navPanel(page).getByRole("link", { name: /token logo/i })).toHaveCount(0);
}

export async function collapseNavPanel(page: Page) {
  // The collapse button is hidden until the header is hovered, so reveal it first.
  await navPanel(page).getByRole("link", { name: /token logo/i }).hover();
  await page.getByRole("button", { name: "Collapse navigation panel" }).click();
}

export async function expandNavPanelViaMenu(page: Page) {
  await page.getByRole("button", { name: "Open menu" }).click();
}

export async function expandNavPanelViaUserInfo(page: Page) {
  await page.getByRole("button", { name: "Expand navigation panel" }).click();
}
