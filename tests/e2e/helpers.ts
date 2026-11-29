import { expect, type Page } from "@playwright/test";

/** Signs up a new user, and lands on Home (no questionnaire). */
export async function signUp(page: Page, label: string, project: string, options: { english?: boolean } = {}) {
  await page.goto("/login?mode=signup");
  await page.getByLabel("Adresse e-mail").fill(`e2e-${label}-${project}-${Date.now()}@example.com`);
  await page.getByLabel("Mot de passe").fill("correct-horse-battery");
  await page.getByRole("button", { name: "Créer mon compte" }).click();
  await expect(page).toHaveURL(/\/home/, { timeout: 20_000 });
  if (options.english) {
    const res = await page.request.patch("/api/profile", { data: { language: "en" } });
    expect(res.ok()).toBeTruthy();
    await page.goto("/home");
  }
  await expect(page).toHaveURL(/\/home/);
}

/** Finds The Power of Now with the Explore search and opens it. */
export async function openPowerOfNow(page: Page) {
  await page.goto("/explore?q=Power%20of%20Now");
  await page.getByTestId("book-tile").filter({ hasText: "The Power of Now" }).first().click();
  await expect(page.getByRole("heading", { name: "The Power of Now", level: 1 })).toBeVisible();
}
