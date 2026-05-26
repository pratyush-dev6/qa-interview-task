// =====================================================================
// QA Interview — Round 4, Task A (Live AI Task)
//
// The test in this file currently passes against saucedemo.com, but it
// has several issues a senior QA would address before shipping to
// production. Your job is to improve it — using AI tools as a
// collaborator.
//
// AI tools (Claude, ChatGPT, Cursor, Copilot) are allowed and strongly
// encouraged. You are evaluated on HOW you use AI — the quality of your
// prompts, how critically you evaluate AI output, and how clearly you
// explain your decisions. Talk through your thinking as you go.
//
// ─────────────────────────────────────────────────────────────────────
// TASKS
// ─────────────────────────────────────────────────────────────────────
//
// 1. Convert this file to TypeScript
//    Rename to login.spec.ts. Add proper types throughout.
//    No `any`. The page fixture must be typed using Page from
//    @playwright/test.
//
// 2. Seed a test user before each test
//    Add a beforeEach hook that calls:
//        POST http://localhost:3001/users/seed
//    with body: { email, password }
//    Store the returned id — you will need it in Task 3.
//
// 3. Clean up after each test
//    Add an afterEach hook that calls:
//        DELETE http://localhost:3001/users/cleanup/:id
//    using the id from Task 2.
//    Cleanup must run even if the test itself fails.
//
// 4. Improve the test quality
//    Remove anti-patterns and improve locators. You decide what to fix
//    and why — be ready to explain your choices.
//
// ─────────────────────────────────────────────────────────────────────
// ACCEPTANCE CRITERIA
// ─────────────────────────────────────────────────────────────────────
//
// Task 1 done when:
//   - File is renamed to login.spec.ts
//   - npx tsc --noEmit inside e2e/ reports zero errors
//   - No `any` appears anywhere in the file
//
// Tasks 2 & 3 done when:
//   - Both tests pass with the API running on port 3001
//   - The seeded user exists in the store during the test
//     and is absent after (verify however you see fit)
//   - afterEach cleanup runs even on test failure
//
// Task 4 done when:
//   - No page.$() anywhere in the file
//   - No waitForTimeout anywhere in the file
//   - Locators use getByRole, getByPlaceholder, or getByLabel where
//     a role-based approach is possible
//
// =====================================================================

const { test, expect } = require('@playwright/test');

test('user can log in to saucedemo', async ({ page }) => {
  await page.goto('/');

  // Note: using the deprecated $() API here.
  const usernameInput = await page.$('#user-name');
  await usernameInput.fill('standard_user');

  // CSS id selector — a role-based locator would be more resilient.
  await page.locator('#password').fill('secret_sauce');

  // CSS class selector for the submit button.
  await page.locator('.submit-button').click();

  // Manual wait — anti-pattern. Replace with proper waiting.
  await page.waitForTimeout(1000);

  // Assertion — this one is fine.
  await expect(page.locator('.inventory_list')).toBeVisible();
});
