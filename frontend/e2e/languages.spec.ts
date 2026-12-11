import { expect, test, type Locator, type Page } from "@playwright/test";
import { jobPath } from "../app/content/jobs";
import { servicePath } from "../app/content/services";
import { site } from "../app/content/site";
import { ar } from "../app/i18n/ar";
import { de } from "../app/i18n/de";
import { en } from "../app/i18n/en";
import { nl } from "../app/i18n/nl";
import { ru } from "../app/i18n/ru";
import { tr } from "../app/i18n/tr";
import { expectNoAxeViolations, expectNoHorizontalScroll, isCompact, tabTo } from "./helpers";

// The language switcher's button; the FAQ in <main> also uses <details>.
const languageSummary = "summary:not(main summary):visible";

// Phase 8 of docs/PLAN-MEHRSPRACHIGKEIT.md: every page in every language, the keyboard paths per
// language and the header across the widths where it changes. Playwright builds with
// I18N_DRAFTS=1, so the draft languages exist here. Texts come from the dictionaries, so the
// tests follow a reviewed translation without changes.

const translations = { en, nl, tr, ru, ar };
const languages = Object.entries(translations);

const paths = [
  "/",
  ...de.navigation.main.map((item) => item.to),
  ...de.services.map(servicePath),
  ...de.jobs.map(jobPath),
  "/karriere/bewerben",
  ...de.navigation.legal.map((item) => item.to),
];

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const plain = (text: string) => text.replace(/\{de:([^}]+)\}/g, "$1");
const localized = (code: string, path: string) => (path === "/" ? `/${code}/` : `/${code}${path}`);
const isFocused = (locator: Locator) => () => locator.evaluate((element) => element === document.activeElement);

for (const [code] of languages) {
  test.describe(`${code}: every page`, () => {
    for (const path of paths) {
      const url = localized(code, path);
      test(`${url} is accessible, in its language and does not scroll horizontally`, async ({ page }, testInfo) => {
        await page.goto(url);

        await expect(page.locator("html")).toHaveAttribute("lang", code);
        await expect(page.locator("html")).toHaveAttribute("dir", code === "ar" ? "rtl" : "ltr");
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
        await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
        await expect(page.locator("body")).not.toContainText("{de:");
        await expectNoAxeViolations(page);
        await expectNoHorizontalScroll(page);

        if (testInfo.project.name === "desktop") {
          // 200 % zoom on a 1280 px wide window leaves a 640 CSS px wide viewport.
          await page.setViewportSize({ width: 640, height: 400 });
          await expectNoHorizontalScroll(page);
        }
      });
    }
  });
}

for (const [code, dictionary] of languages) {
  test.describe(`${code}: keyboard only`, () => {
    test("the skip link comes first and leads to the content", async ({ page }) => {
      await page.goto(localized(code, "/kontakt"));
      await page.keyboard.press("Tab");

      const skipLink = page.getByRole("link", { name: dictionary.ui.skipLink });
      await expect(skipLink).toBeFocused();
      await expect(skipLink).toBeVisible();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/#inhalt$/);
    });

    test("reaches the call action on the home page", async ({ page }) => {
      await page.goto(localized(code, "/"));
      const call = page.getByRole("main").locator(`a[href="${site.phone.href}"]`).first();

      await tabTo(page, isFocused(call));
      await expect(call).toHaveAttribute("href", /^tel:/);
    });

    test("opens the menu and follows a link", async ({ page }) => {
      test.skip(!isCompact(page), "Menu button exists below 1152 px only");
      await page.goto(localized(code, "/"));
      const menuButton = page.getByRole("button", { name: dictionary.ui.header.menu });
      const navigation = page.getByRole("navigation", { name: dictionary.ui.header.navigation });
      const first = navigation.getByRole("link", { name: dictionary.navigation.main[0]?.label });

      await tabTo(page, isFocused(menuButton));
      await page.keyboard.press("Enter");
      await expect(menuButton).toHaveAttribute("aria-expanded", "true");
      await page.keyboard.press("Tab");
      await expect(first).toBeFocused();

      await page.keyboard.press("Escape");
      await expect(menuButton).toBeFocused();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(new RegExp(`/${code}/leistungen/?$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(dictionary.pages.services.title);
    });

    test("switches back to German", async ({ page }) => {
      await page.goto(localized(code, "/leistungen/grundpflege"));
      const summary = page.locator(languageSummary);
      const german = page.getByRole("link", { name: "Deutsch", exact: true });

      await tabTo(page, () => summary.evaluate((element) => element === document.activeElement));
      await page.keyboard.press("Enter");
      await expect(german).toBeVisible();
      await tabTo(page, isFocused(german), 10);
      await page.keyboard.press("Enter");

      await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/leistungen\/grundpflege\/?$/);
      await expect(page.locator("html")).toHaveAttribute("lang", "de");
      await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    });

    test("sends the contact form", async ({ page }) => {
      const body = await mockApi(page, "**/api/contact-requests", (request) => request.postDataJSON() as unknown);
      const text = dictionary.forms.contact;
      await page.goto(localized(code, "/kontakt"));
      await page.waitForLoadState("networkidle");

      await tabTo(page, isFocused(page.getByLabel(new RegExp(escape(text.name)))), 40);
      await page.keyboard.type("Erika Muster");
      await tabTo(page, isFocused(page.getByLabel(new RegExp(escape(text.phone)))));
      await page.keyboard.type("0521 123456");
      await tabTo(page, isFocused(page.getByLabel(new RegExp(escape(text.message)))));
      await page.keyboard.type("Test");
      await tabTo(page, isFocused(page.getByRole("checkbox")));
      await page.keyboard.press("Space");
      await tabTo(page, isFocused(page.getByRole("button", { name: text.submit })));
      await page.keyboard.press("Enter");

      await expect(page.getByRole("heading", { name: text.thanks })).toBeFocused();
      expect(await body()).toMatchObject({ name: "Erika Muster", phone: "0521 123456", language: code });
      await expectNoAxeViolations(page);
    });

    test("sends the short application", async ({ page }) => {
      const body = await mockApi(page, "**/api/applications", (request) => request.postDataBuffer()?.toString("utf8"));
      const text = dictionary.forms.application;
      await page.goto(localized(code, "/karriere/bewerben"));
      await page.waitForLoadState("networkidle");

      await tabTo(page, isFocused(page.getByLabel(new RegExp(escape(text.name)))), 40);
      await page.keyboard.type("Erika Muster");
      await page.keyboard.press("Tab");
      await page.keyboard.type("0521 123456");
      const qualification = page.getByLabel(plain(dictionary.careers.qualificationOptions[0]?.label ?? ""));
      await tabTo(page, isFocused(qualification), 5);
      await page.keyboard.press("Space");
      await tabTo(page, isFocused(page.getByRole("checkbox")), 10);
      await page.keyboard.press("Space");
      await tabTo(page, isFocused(page.getByRole("button", { name: text.submit })));
      await page.keyboard.press("Enter");

      await expect(page.getByRole("heading", { name: text.thanks })).toBeFocused();
      const sent = String(await body());
      expect(sent).toContain('name="qualification"\r\n\r\npflegefachkraft');
      expect(sent).toContain(`name="language"\r\n\r\n${code}`);
      await expectNoAxeViolations(page);
    });
  });
}

/** Answers the form token and the given form endpoint; returns a getter for the sent body. */
async function mockApi<T>(page: Page, url: string, read: (request: import("@playwright/test").Request) => T) {
  let body: T | undefined;
  await page.route("**/api/form-tokens", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ token: "e2e-token" }) }),
  );
  await page.route(url, async (route) => {
    body = read(route.request());
    await route.fulfill({ status: 201, contentType: "application/json", body: "" });
  });
  return async () => {
    await expect.poll(() => body !== undefined).toBe(true);
    return body;
  };
}

// The header in all six languages (A12): 320 and 360 px, then every 16 px from 384 to 1366 px. From
// 384 to 683 px this also covers 200 % zoom in a window of 768 to 1366 px. It sets its own widths,
// so the desktop project is enough.
const headerWidths = [320, 360, ...Array.from({ length: 62 }, (_, step) => 384 + step * 16), 1366];
const desktopFrom = 1152;

for (const [code, dictionary] of [["de", de] as const, ...languages]) {
  test(`the ${code} header fits from 320 to 1366 px`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Sets its own widths");
    test.slow(); // 64 widths in one test
    await page.setViewportSize({ width: headerWidths[0] ?? 320, height: 800 });
    await page.goto(code === "de" ? "/" : `/${code}/`);
    await page.evaluate(() => document.fonts.ready);
    const heights = new Map<number, number>();

    for (const width of headerWidths) {
      await page.setViewportSize({ width, height: 800 });

      await expectNoHorizontalScroll(page);
      const layout = await page.evaluate(() => {
        const box = (element: Element) => element.getBoundingClientRect();
        // checkVisibility() also skips the links of the closed language list (content-visibility).
        const visible = (element: Element) =>
          box(element).width > 0 && element.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true });
        const header = document.querySelector("header");
        if (!header) throw new Error("no header");
        const words = [...header.querySelectorAll('[class*="logo"] [class*="name"], [class*="logo"] [class*="tagline"]')].filter(visible);
        // Text ranges, so the check covers the letters and not only their boxes.
        const wordBoxes = words.flatMap((element) => {
          const range = document.createRange();
          range.selectNodeContents(element);
          return [...range.getClientRects()];
        });
        const controls = [...header.querySelectorAll("summary, button, a")]
          .filter((element) => visible(element) && !element.closest('[class*="logo"]') && !element.closest("#hauptnavigation"))
          .map(box);
        const links = [...header.querySelectorAll("#hauptnavigation a")].filter(visible).map(box);
        const hit = (a: DOMRect, b: DOMRect) =>
          a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
        return {
          height: header.getBoundingClientRect().height,
          wordmarkCollides: wordBoxes.some((word) => controls.some((control) => hit(word, control))),
          navCollides: links.some((link) => controls.some((control) => hit(link, control)) || wordBoxes.some((word) => hit(link, word))),
          navLines: new Set(links.map((link) => Math.round(link.top))).size,
          navLinks: links.length,
        };
      });
      heights.set(width, layout.height);
      const where = `${code} at ${String(width)} px`;
      expect(layout.wordmarkCollides, `${where}: logo text runs into a control`).toBe(false);
      expect(layout.navCollides, `${where}: navigation runs into the logo or a control`).toBe(false);
      if (width >= desktopFrom) {
        expect(layout.navLinks, where).toBe(5);
        expect(layout.navLines, `${where}: navigation on one line`).toBe(1);
      } else {
        await expect(page.getByRole("button", { name: dictionary.ui.header.menu }), where).toBeVisible();
      }
    }

    // A wrapping line makes the header taller. From 768 px it is never taller than at the widest width
    // of the same layout (the desktop header grows a little with the width, the compact one is fixed).
    const widest = (from: number, to: number) => Math.max(...headerWidths.filter((width) => width >= from && width < to));
    const reference = { compact: heights.get(widest(768, desktopFrom)) ?? 0, desktop: heights.get(widest(desktopFrom, Infinity)) ?? 0 };
    for (const [width, height] of heights) {
      if (width < 768) continue;
      const limit = width < desktopFrom ? reference.compact : reference.desktop;
      expect(height, `${code} at ${String(width)} px: header taller than at the widest width`).toBeLessThanOrEqual(limit + 1);
    }
  });
}
