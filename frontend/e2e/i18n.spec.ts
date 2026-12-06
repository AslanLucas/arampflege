import { expect, test } from "@playwright/test";
import {
  expectNoAxeViolations,
  expectNoHorizontalScroll,
  tabTo,
} from "./helpers";

// Playwright builds with I18N_DRAFTS=1, so the English draft pages exist here.

const englishPages = [
  "/en/",
  "/en/leistungen",
  "/en/leistungen/grundpflege",
  "/en/einsatzgebiet",
  "/en/ueber-uns",
  "/en/karriere",
  "/en/karriere/pflegefachkraft",
  "/en/karriere/bewerben",
  "/en/kontakt",
  "/en/impressum",
];

for (const path of englishPages) {
  test(`${path} is English, accessible and kept out of search engines`, async ({
    page,
  }) => {
    await page.goto(path);

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex",
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    // Markers for German terms are rendered, never shown as text.
    await expect(page.locator("body")).not.toContainText("{de:");
    await expectNoAxeViolations(page);
    await expectNoHorizontalScroll(page);
  });
}

test("German care terms in English text are marked as German", async ({
  page,
}) => {
  await page.goto("/en/leistungen/grundpflege");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Basic care (Grundpflege)",
  );
  await expect(
    page.getByRole("heading", { level: 1 }).locator('span[lang="de"]'),
  ).toHaveText("Grundpflege");
});

test("legal pages, not yet translated, mark their German text", async ({
  page,
}) => {
  await page.goto("/en/impressum");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Impressum");
  await expect(page.locator('main [lang="de"]').first()).toContainText(
    "Impressum",
  );
});

test.describe("Language switcher", () => {
  test("switches to the same page in another language with the keyboard only", async ({
    page,
  }) => {
    await page.goto("/leistungen/grundpflege");
    const summary = page.locator("summary:visible");
    // The visible text is part of the name: "DE" on phones, the globe only from 360 to 383 px
    // (so the phone number fits), the full name from 640 px.
    const width = page.viewportSize()?.width ?? 0;
    const showsCode = width < 640 && (width < 360 || width >= 384);
    await expect(summary).toHaveAccessibleName(showsCode ? "Sprache: DE" : "Sprache: Deutsch");

    await tabTo(page, () =>
      summary.evaluate((element) => element === document.activeElement),
    );
    await page.keyboard.press("Enter");
    const english = page.getByRole("link", { name: "English" });
    await expect(english).toBeVisible();
    await expect(english).toHaveAttribute("hreflang", "en");
    await expect(page.getByRole("link", { name: "Deutsch" })).toHaveAttribute(
      "aria-current",
      "true",
    );

    await page.keyboard.press("Escape");
    await expect(english).toBeHidden();
    await expect(summary).toBeFocused();

    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(english).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/en\/leistungen\/grundpflege$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Basic care (Grundpflege)",
    );
    await expect(page.getByRole("link", { name: "English" })).toBeHidden();
  });

  test("closes when clicking elsewhere and has no axe violations when open", async ({
    page,
  }) => {
    await page.goto("/");
    const summary = page.locator("summary:visible");

    await summary.click();
    await expect(page.getByRole("link", { name: "English" })).toBeVisible();
    // Only the open list: it overlays the menu button underneath, which axe would report as obscured.
    await expectNoAxeViolations(page, "details[open]");
    await expectNoHorizontalScroll(page);

    await page.getByRole("heading", { level: 1 }).click();
    await expect(page.getByRole("link", { name: "English" })).toBeHidden();
  });

  test("works without JavaScript", async ({ browser, baseURL }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      baseURL,
      viewport: { width: 360, height: 740 },
    });
    const page = await context.newPage();
    await page.goto("/kontakt");

    await page.locator("summary:visible").click();
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/en\/kontakt\/?$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await context.close();
  });
});
