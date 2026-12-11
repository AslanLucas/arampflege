import { expect, test } from "@playwright/test";
import { expectNoAxeViolations, expectNoHorizontalScroll } from "./helpers";

// Frequently asked questions on the home page and /leistungen (customer feedback 2026-11-30).
for (const path of ["/", "/leistungen"]) {
  test.describe(`FAQ on ${path}`, () => {
    test("opens an answer from the keyboard and stays accessible", async ({ page }) => {
      await page.goto(`${path}#fragen`);
      const section = page.locator("#fragen");
      await expect(section.getByRole("heading", { level: 2, name: "Häufige Fragen" })).toBeVisible();

      const question = section.locator("summary", { hasText: "Was kostet Pflege mit Pflegegrad 2?" });
      const answer = section.getByText(/bis zu 796 Euro im Monat/);
      await expect(answer).toBeHidden();

      await question.focus();
      await page.keyboard.press("Enter");
      await expect(answer).toBeVisible();
      await expect(section.getByText(/^Quelle: Bundesgesundheitsministerium/)).toBeVisible();

      await page.keyboard.press("Enter");
      await expect(answer).toBeHidden();

      await expectNoHorizontalScroll(page);
      await expectNoAxeViolations(page, "#fragen");
    });

    test("answers are in the prerendered HTML and open without JavaScript", async ({ browser, baseURL }) => {
      const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
      const page = await context.newPage();
      await page.goto(path);
      const section = page.locator("#fragen");
      await expect(section.locator("details")).toHaveCount(9);
      await section.locator("summary", { hasText: "Wie schnell können Sie anfangen?" }).click();
      await expect(section.getByText(/spätestens am nächsten Werktag/)).toBeVisible();
      await context.close();
    });
  });
}
