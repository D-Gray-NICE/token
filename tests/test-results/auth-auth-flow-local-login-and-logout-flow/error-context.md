# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth\auth-flow.spec.ts >> local login and logout flow
- Location: ui\auth\auth-flow.spec.ts:10:5

# Error details

```
Error: expect(page).not.toHaveURL(expected) failed

Expected pattern: not /\/login/
Received string: "http://localhost:3000/login"
Timeout: 5000ms

Call log:
  - Expect "not toHaveURL" with timeout 5000ms
    13 × unexpected value "http://localhost:3000/login"

```

```yaml
- main:
  - img "©NICE Token logo"
  - text: "Token Username:"
  - textbox "Enter your username...": admin
  - text: "Password:"
  - textbox "Enter your password...": 53rv1c3!
  - radiogroup:
    - radio "Local Account" [checked]
    - text: Local Account
    - radio "Active Directory"
    - text: Active Directory
  - button "Login"
  - paragraph: "*NICE Token is linked to your active directory or your local account credentials. Contact your NICE System Administrator if you do not have active directory or local access."
  - article: ©2026 NICE, Ltd. All rights reserved.
- region "Notifications alt+T":
  - list:
    - listitem:
      - button "Close toast":
        - img
      - img
      - text: Invalid username or password.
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
> 25 |   await expect(page).not.toHaveURL(/\/login/);
     |                          ^ Error: expect(page).not.toHaveURL(expected) failed
  26 | }
  27 | 
  28 | export async function logout(page: Page) {
  29 |   await page.getByRole("button", {
  30 |     name: /logout|log out|sign out/i,
  31 |   });
  32 | 
  33 |   await expect(page).toHaveURL(/\/login/);
  34 | }
  35 | 
```