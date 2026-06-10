import { expect, test } from "@playwright/test";
import { login } from "../utils/auth/login";
import { collapseNavPanel, navPanel } from "../utils/navigation/nav-panel";

const navLinks = [
  { path: "/dashboard/assets", name: "Asset Management" },
  { path: "/dashboard/powershell", name: "Powershell Scripting" },
  { path: "/dashboard/testing", name: "Regression Testing" },
  { path: "/dashboard/file-version", name: "File Version Integrity" },
];

test.beforeEach(async ({ page }) => {
  await login(page, "local");
});

test("renders every nav link with the correct label and href", async ({
  page,
}) => {
  for (const link of navLinks) {
    const navLink = navPanel(page).getByRole("link", { name: link.name });

    await expect(navLink).toBeVisible();
    await expect(navLink).toHaveAttribute("href", link.path);
  }
});

test("navigates to each route when its link is clicked", async ({ page }) => {
  for (const link of navLinks) {
    await navPanel(page).getByRole("link", { name: link.name }).click();

    await expect(page).toHaveURL(new RegExp(`${link.path}$`));
  }
});

test("keeps the links but hides their labels when collapsed", async ({
  page,
}) => {
  await collapseNavPanel(page);

  for (const link of navLinks) {
    // The link (icon) stays in the panel...
    await expect(
      navPanel(page).getByRole("link", { name: link.name }),
    ).toHaveCount(1);

    // ...but its text label is visually hidden.
    await expect(
      navPanel(page).getByText(link.name, { exact: true }),
    ).toBeHidden();
  }
});

test("reveals the link name in a tooltip on hover when collapsed", async ({
  page,
}) => {
  await collapseNavPanel(page);

  const [firstLink] = navLinks;

  await navPanel(page).getByRole("link", { name: firstLink.name }).hover();

  await expect(
    page.getByRole("tooltip", { name: firstLink.name }),
  ).toBeVisible();
});
