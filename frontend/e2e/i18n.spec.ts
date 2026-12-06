import { expect, test } from "@playwright/test";
import { expectNoAxeViolations, expectNoHorizontalScroll, tabTo } from "./helpers";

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
  test(`${path} is English, accessible and kept out of search engines`, async ({ page }) => {
    await page.goto(path);

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    // Markers for German terms are rendered, never shown as text.
    await expect(page.locator("body")).not.toContainText("{de:");
    await expectNoAxeViolations(page);
    await expectNoHorizontalScroll(page);
  });
}

test("German care terms in English text are marked as German", async ({ page }) => {
  await page.goto("/en/leistungen/grundpflege");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Basic care (Grundpflege)");
  await expect(page.getByRole("heading", { level: 1 }).locator('span[lang="de"]')).toHaveText("Grundpflege");
});

// Until the legal pages are translated after the German legal review (plan, section 3), the
// other language versions show the German text with a note in the page language.
const germanOnlyNotes = {
  en: "This page is only available in German.",
  nl: "Deze pagina is alleen in het Duits beschikbaar.",
  tr: "Bu sayfa yalnızca Almanca olarak mevcuttur.",
  ru: "Эта страница доступна только на немецком языке.",
  ar: "هذه الصفحة متوفرة باللغة الألمانية فقط.",
};

for (const [code, note] of Object.entries(germanOnlyNotes)) {
  test(`/${code} legal pages show the German text with a note in ${code}`, async ({ page }) => {
    for (const path of ["/impressum", "/datenschutz", "/barrierefreiheit"]) {
      await page.goto(`/${code}${path}`);
      const main = page.getByRole("main");

      await expect(main.getByText(note)).toBeVisible();
      // The note is in the page language, the legal text German and left to right.
      await expect(main.getByText(note)).not.toHaveAttribute("lang", "de");
      const german = main.locator('div[lang="de"]').first();
      await expect(german).toHaveAttribute("dir", "ltr");
      await expect(german.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByRole("navigation", { name: /./ }).locator('[aria-current="page"] [lang="de"]')).toHaveCount(1);
      await expectNoAxeViolations(page);
    }
  });
}

test("the accessibility statement stays German throughout on other language versions", async ({ page }) => {
  await page.goto("/en/barrierefreiheit");
  await expect(page.getByRole("main")).toContainText("Wir antworten spätestens am nächsten Werktag.");
});

test("German legal pages have no language note", async ({ page }) => {
  await page.goto("/impressum");
  await expect(page.getByText("Diese Seite gibt es nur auf Deutsch.")).toHaveCount(0);
  await expect(page.locator('main div[lang="de"]')).toHaveCount(0);
});

test.describe("Language switcher", () => {
  test("switches to the same page in another language with the keyboard only", async ({ page }) => {
    await page.goto("/leistungen/grundpflege");
    const summary = page.locator("summary:visible");
    // The visible text is part of the name: "DE" on phones, the globe only from 360 to 383 px
    // (so the phone number fits), the full name from 640 px.
    const width = page.viewportSize()?.width ?? 0;
    const showsCode = width < 640 && (width < 360 || width >= 384);
    await expect(summary).toHaveAccessibleName(showsCode ? "Sprache: DE" : "Sprache: Deutsch");

    await tabTo(page, () => summary.evaluate((element) => element === document.activeElement));
    await page.keyboard.press("Enter");
    const english = page.getByRole("link", { name: "English" });
    await expect(english).toBeVisible();
    await expect(english).toHaveAttribute("hreflang", "en");
    await expect(page.getByRole("link", { name: "Deutsch" })).toHaveAttribute("aria-current", "true");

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
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Basic care (Grundpflege)");
    await expect(page.getByRole("link", { name: "English" })).toBeHidden();
  });

  test("closes when clicking elsewhere and has no axe violations when open", async ({ page }) => {
    await page.goto("/");
    const summary = page.locator("summary:visible");

    await summary.click();
    await expect(page.getByRole("link", { name: "English" })).toBeVisible();
    // Only the open list: it overlays the menu button underneath, which axe would report as obscured.
    await expectNoAxeViolations(page, "details[open]");
    await expectNoHorizontalScroll(page);

    // On phones the list of five languages covers the heading; the footer is out of its way.
    await page.getByRole("contentinfo").getByRole("heading").first().click();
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

test.describe("Language hint for an English browser", () => {
  test.use({ locale: "en-GB" });

  test("offers the English page without redirecting, and closes by keyboard", async ({ page }, testInfo) => {
    await page.goto("/leistungen");
    await expect(page).toHaveURL(/\/leistungen$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "de");

    const hint = page.getByRole("complementary", { name: "Language" });
    await expect(hint).toBeVisible();
    await expect(hint).toHaveAttribute("lang", "en");
    await expect(hint.getByRole("link", { name: "Switch to English" })).toHaveAttribute("href", "/en/leistungen");
    await expectNoAxeViolations(page);
    await expectNoHorizontalScroll(page);
    if (testInfo.project.name === "desktop") {
      await page.setViewportSize({ width: 640, height: 400 });
      await expectNoHorizontalScroll(page);
    }

    // Right after the skip link in the keyboard order
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(hint.getByRole("link", { name: "Switch to English" })).toBeFocused();
    await page.keyboard.press("Tab");
    const close = hint.getByRole("button", { name: "Close this note" });
    await expect(close).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(hint).toBeHidden();
    await expect(page.locator(":focus")).toBeVisible();

    // Stays closed while moving around the site, stores nothing
    await page.getByRole("contentinfo").getByRole("link", { name: "Kontakt" }).click();
    await expect(page).toHaveURL(/\/kontakt$/);
    await expect(page.getByRole("complementary", { name: "Language" })).toBeHidden();
    expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])).toEqual([
      0,
      0,
      "",
    ]);
  });

  test("leads to the same page in English", async ({ page }) => {
    await page.goto("/karriere");
    await page.getByRole("link", { name: "Switch to English" }).click();

    await expect(page).toHaveURL(/\/en\/karriere$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("complementary", { name: "Language" })).toBeHidden();
  });

  test("is not part of the prerendered page", async ({ request }) => {
    const html = await (await request.get("/leistungen")).text();
    expect(html).not.toContain("Switch to English");
  });
});

test.describe("Language hint for a German browser", () => {
  test.use({ locale: "de-DE" });

  test("does not appear on German pages", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("complementary", { name: "Sprache" })).toHaveCount(0);
  });

  test("points English pages to German", async ({ page }) => {
    await page.goto("/en/kontakt");
    const hint = page.getByRole("complementary", { name: "Sprache" });
    await expect(hint).toHaveAttribute("lang", "de");
    await expect(hint.getByRole("link", { name: "Zur deutschen Fassung" })).toHaveAttribute("href", "/kontakt");
  });
});

test.describe("Language hint for a browser language without pages", () => {
  test.use({ locale: "fr-FR" });

  test("does not appear", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("complementary", { name: /Sprache|Language/ })).toHaveCount(0);
  });
});

test("the English contact form sends its language and shows server errors in English", async ({ page }) => {
  let body: unknown;
  await page.route("**/api/form-tokens", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ token: "e2e-token" }) }),
  );
  await page.route("**/api/contact-requests", async (route) => {
    body = route.request().postDataJSON();
    await route.fulfill({
      status: 400,
      contentType: "application/problem+json",
      body: JSON.stringify({ errors: { phone: ["phoneInvalid"] } }),
    });
  });
  await page.goto("/en/kontakt");
  await page.waitForLoadState("networkidle");

  await page.getByLabel(/Your name/).fill("Erika Muster");
  await page.getByLabel(/Phone number/).fill("0521 123456");
  await page.getByLabel(/Your message/).fill("Please call me back.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByLabel(/Phone number/)).toHaveAccessibleDescription(/using digits only/);
  expect(body).toMatchObject({ language: "en" });
});

// Dutch, Turkish, Russian (phase 5) and Arabic (phase 6) drafts: a sample of every page type, including the forms.
const draftLanguages = [
  { code: "nl", service: "Basiszorg (Grundpflege)" },
  { code: "tr", service: "Temel bakım (Grundpflege)" },
  { code: "ru", service: "Базовый уход (Grundpflege)" },
  { code: "ar", service: "الرعاية الأساسية (Grundpflege)" },
];
const samplePaths = ["/", "/leistungen/grundpflege", "/einsatzgebiet", "/karriere/pflegefachkraft", "/karriere/bewerben", "/kontakt"];

for (const { code, service } of draftLanguages) {
  for (const path of samplePaths) {
    const url = `/${code}${path}`;
    test(`${url} is in its language, accessible and kept out of search engines`, async ({ page }, testInfo) => {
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

  test(`German care terms in ${code} text are marked as German`, async ({ page }) => {
    await page.goto(`/${code}/leistungen/grundpflege`);

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(service);
    await expect(page.getByRole("heading", { level: 1 }).locator('span[lang="de"]')).toHaveText("Grundpflege");
  });

  // The longest labels must neither wrap the desktop navigation nor push the header off small phones.
  for (const width of [320, 360, 1152, 1280]) {
    test(`the ${code} header fits at ${String(width)} px`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "desktop", "Sets its own width");
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`/${code}/`);

      await expectNoHorizontalScroll(page);
      if (width >= 1152) {
        const links = page.locator("#hauptnavigation").getByRole("link");
        const tops = await links.evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().top));
        expect(new Set(tops).size, "main navigation on one line").toBe(1);
      }
      const banner = await page.getByRole("banner").boundingBox();
      expect(banner?.width ?? 0).toBeLessThanOrEqual(width);
    });
  }
}

test.describe("Language hint for a Turkish browser", () => {
  test.use({ locale: "tr-TR" });

  test("offers the Turkish page, written in Turkish", async ({ page }) => {
    await page.goto("/leistungen");
    const hint = page.getByRole("complementary", { name: "Dil" });

    await expect(hint).toHaveAttribute("lang", "tr");
    await expect(hint).toContainText("Bu sayfa Türkçe olarak da mevcut.");
    await hint.getByRole("link", { name: "Türkçe sürüme geç" }).click();
    await expect(page).toHaveURL(/\/tr\/leistungen\/?$/);
  });
});

test("Russian pages load the self-hosted Cyrillic font, German pages do not", async ({ page }) => {
  const fontRequests: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "font") fontRequests.push(new URL(request.url()).pathname);
  });

  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  expect(fontRequests.filter((path) => path.includes("cyrillic"))).toEqual([]);

  await page.goto("/ru/");
  await page.evaluate(() => document.fonts.ready);
  expect(fontRequests).toContain("/fonts/noto-sans-cyrillic-400-normal.woff2");
  expect(fontRequests.every((path) => path.startsWith("/fonts/"))).toBe(true);
  const rendered = await page
    .getByRole("heading", { level: 1 })
    .evaluate((heading) => document.fonts.check(`700 32px "Plus Jakarta Sans"`, heading.textContent));
  expect(rendered).toBe(true);
});

test.describe("Arabic, right to left", () => {
  test("mirrors the layout and the arrows, but keeps numbers and German terms left to right", async ({ page }) => {
    await page.goto("/ar/leistungen/grundpflege");
    const width = page.viewportSize()?.width ?? 0;

    // The logo starts on the right.
    const logo = await page.getByRole("banner").getByRole("link").first().boundingBox();
    expect((logo?.x ?? 0) + (logo?.width ?? 0)).toBeGreaterThan(width / 2);

    const arrow = page.locator("svg[data-directional]").first();
    await expect(arrow).toHaveCSS("scale", "-1 1");

    const term = page.getByRole("heading", { level: 1 }).locator('span[lang="de"]');
    await expect(term).toHaveAttribute("dir", "ltr");

    await page.goto("/ar/kontakt");
    const postalLine = page.locator("address span[dir=ltr]").filter({ hasText: "48599" }).first();
    await expect(postalLine).toHaveText("48599 Gronau (Westfalen)");
    // The postcode is drawn left of the town name.
    const box = await postalLine.boundingBox();
    const postcode = await postalLine.evaluate((element) => {
      const range = document.createRange();
      const text = element.firstChild;
      if (!text) return 0;
      range.setStart(text, 0);
      range.setEnd(text, 5);
      return range.getBoundingClientRect().left;
    });
    expect(postcode).toBeLessThanOrEqual((box?.x ?? 0) + 1);
  });

  test("German pages stay left to right with unmirrored arrows", async ({ page }) => {
    await page.goto("/leistungen/grundpflege");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.locator("svg[data-directional]").first()).toHaveCSS("scale", "none");
  });

  test("Arabic pages load the self-hosted Arabic font, German pages do not", async ({ page }) => {
    const fontRequests: string[] = [];
    page.on("request", (request) => {
      if (request.resourceType() === "font") fontRequests.push(new URL(request.url()).pathname);
    });

    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(fontRequests.filter((path) => path.includes("arabic"))).toEqual([]);

    await page.goto("/ar/");
    await page.evaluate(() => document.fonts.ready);
    expect(fontRequests).toContain("/fonts/noto-sans-arabic-400-normal.woff2");
    expect(fontRequests.every((path) => path.startsWith("/fonts/"))).toBe(true);
  });
});

test.describe("Language hint for an Arabic browser", () => {
  test.use({ locale: "ar-SY" });

  test("offers the Arabic page, right to left", async ({ page }) => {
    await page.goto("/kontakt");
    const hint = page.getByRole("complementary", { name: "اللغة" });

    await expect(hint).toHaveAttribute("lang", "ar");
    await expect(hint).toHaveAttribute("dir", "rtl");
    await expectNoAxeViolations(page);
    await hint.getByRole("link", { name: "الانتقال إلى النسخة العربية" }).click();
    await expect(page).toHaveURL(/\/ar\/kontakt\/?$/);
  });
});
