# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth\auth-flow.spec.ts >> ldap login and logout flow
- Location: ui\auth\auth-flow.spec.ts:4:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/login/
Received string:  "http://localhost:3000/dashboard"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × unexpected value "http://localhost:3000/dashboard"

```

```yaml
- main:
  - button "Logout"
- region "Notifications alt+T"
- alert
```

# Test source

```ts
  1  | import { expect, Page } from "@playwright/test";
  2  | import { testLdapUser, testLocalUser } from "../fixtures/users";
  3  | 
  4  | type AuthMethod = "ldap" | "local";
  5  | 
  6  | export async function login(page: Page, method: AuthMethod) {
  7  |   const user = method === "ldap" ? testLdapUser : testLocalUser;
  8  | 
  9  |   await page.goto("/login");
  10 | 
  11 |   await page.locator("input[name='username']").fill(user.username);
  12 | 
  13 |   await page.locator("input[name='password']").fill(user.password);
  14 | 
  15 |   await page
  16 |     .locator(`input[name="auth_method"][value="${method}"]`)
  17 |     .check({ force: true });
  18 | 
  19 |   await page
  20 |     .getByRole("button", {
  21 |       name: /log in|login|sign in/i,
  22 |     })
  23 |     .click();
  24 | 
  25 |   await expect(page).not.toHaveURL(/\/login/);
  26 | }
  27 | 
  28 | export async function logout(page: Page) {
  29 |   await page.getByRole("button", {
  30 |     name: /logout|log out|sign out/i,
  31 |   });
  32 | 
> 33 |   await expect(page).toHaveURL(/\/login/);
     |                      ^ Error: expect(page).toHaveURL(expected) failed
  34 | }
  35 | 
```