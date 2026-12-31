import { expect, test, type Page } from "@playwright/test";

async function fillBrief(page: Page) {
  await page.getByLabel("Imię", { exact: true }).fill("Jan Test");
  await page.getByLabel("E-mail", { exact: true }).fill("jan@example.com");
  await page.locator("#form-service").selectOption("Montaż wideo");
  await page.locator("#form-message").fill("Potrzebuję montażu filmu produktowego.");
}

test("menu mobilne zamyka się po przejściu do sekcji", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Otwórz menu" }).click();
  const menu = page.getByRole("dialog", { name: "Menu główne" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: /Kontakt/ }).first().click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#kontakt$/);
  await expect(page.locator("#kontakt")).toBeFocused();
});

test("formularz waliduje pola i przygotowuje brief offline", async ({ page }) => {
  await page.route("**/api/contact", (route) => route.fulfill({ json: { enabled: false } }));
  await page.goto("/");
  const prepare = page.getByRole("button", { name: "Przygotuj wiadomość" });
  await prepare.click();
  await expect(page.locator("#form-name")).toBeFocused();
  await expect(page.locator("#form-name")).toHaveAttribute("aria-invalid", "true");
  await fillBrief(page);
  await prepare.click();
  await expect(page.getByRole("link", { name: "Pobierz brief" })).toHaveAttribute(
    "download", "brief-frames-by-fotek.txt",
  );
  await expect(page.locator("#kontakt-form pre")).toContainText("Montaż wideo");
});

test("formularz zachowuje brief po błędzie skonfigurowanej wysyłki", async ({ page }) => {
  await page.route("**/api/contact", (route) => {
    if (route.request().method() === "GET") return route.fulfill({ json: { enabled: true } });
    expect(route.request().postDataJSON().service).toBe("Montaż wideo");
    return route.fulfill({ status: 502 });
  });
  await page.goto("/");
  await fillBrief(page);
  await page.getByRole("button", { name: "Wyślij wiadomość" }).click();
  await expect(page.locator("#kontakt-form").getByRole("alert")).toContainText("Nie udało się wysłać");
  await page.getByRole("button", { name: "Zachowaj brief" }).click();
  await expect(page.locator("#kontakt-form pre")).toContainText("Jan Test");
});

test("formularz potwierdza wysłanie dopiero po przyjęciu przez usługę", async ({ page }) => {
  await page.route("**/api/contact", (route) =>
    route.request().method() === "GET"
      ? route.fulfill({ json: { enabled: true } })
      : route.fulfill({ status: 204 }),
  );
  await page.goto("/");
  await fillBrief(page);
  await page.getByRole("button", { name: "Wyślij wiadomość" }).click();
  await expect(page.locator("#kontakt-form").getByRole("status")).toContainText(
    "Wiadomość została wysłana",
  );
  await expect(page.locator("#form-message")).toHaveValue("");
});

test("portfolio otwiera demo i oddaje fokus po Escape", async ({ page }) => {
  await page.goto("/");
  const card = page.getByRole("button", { name: "Otwórz projekt: ORBITA" });
  await card.click();
  const dialog = page.getByRole("dialog", { name: "Projekt: ORBITA" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("Demo motion design studia");
  await expect(dialog.locator("video")).toHaveAttribute("controls", "");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();
});

test("głowica przewija podgląd od tej samej pozycji i zatrzymuje się z filmem", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const editor = page.locator(".editor-window");
  const slider = editor.getByRole("slider", { name: "Pozycja na osi czasu" });
  const video = editor.locator("video");
  await expect(video).not.toHaveAttribute("src");
  await slider.press("End");
  await slider.press("ArrowLeft");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(14.5);
  await slider.press("Home");
  await editor.getByRole("button", { name: "Odtwórz", exact: true }).click();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0.1);
  await editor.getByRole("button", { name: "Wstrzymaj", exact: true }).click();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
  const position = await slider.inputValue();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime))
    .toBeCloseTo(Number(position), 1);
  const bounds = await slider.boundingBox();
  if (!bounds) throw new Error("Missing timeline control");
  await page.mouse.move(bounds.x + bounds.width * 0.25, bounds.y + bounds.height / 2);
  await page.mouse.down();
  await page.mouse.move(bounds.x + bounds.width * 0.72, bounds.y + bounds.height / 2, { steps: 8 });
  await page.mouse.up();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(10);
});

test.describe("sterowanie dotykiem", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  test("dotknięcie osi przewija zatrzymany film", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const slider = page.getByRole("slider", { name: "Pozycja na osi czasu" });
    await slider.scrollIntoViewIfNeeded();
    const box = await slider.boundingBox();
    if (!box) throw new Error("Missing touch timeline");
    const controls = await page.getByRole("button", { name: "Przejdź do początku filmu" }).boundingBox();
    expect(controls?.height).toBeGreaterThanOrEqual(44);
    expect(controls?.y).toBeLessThan(box.y);
    expect(box.height).toBeGreaterThanOrEqual(44);
    await page.touchscreen.tap(box.x + box.width * 0.6, box.y + box.height / 2);
    const video = page.locator(".editor-window video");
    await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(8);
    await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
  });

  test("podgląd ORBITA na telefonie otwiera się od dołu i ma dostępne zamknięcie", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.getByRole("button", { name: "Otwórz projekt: ORBITA" }).tap();
    const dialog = page.getByRole("dialog", { name: "Projekt: ORBITA" });
    const close = dialog.getByRole("button", { name: "Zamknij podgląd projektu" });
    await expect(dialog).toBeVisible();
    const box = await dialog.boundingBox();
    const target = await close.boundingBox();
    if (!box || !target) throw new Error("Missing gallery controls");
    expect(box.width).toBe(390);
    expect(box.y + box.height).toBeCloseTo(844, 0);
    expect(target.height).toBeGreaterThanOrEqual(44);
    await close.tap();
    await expect(dialog).toBeHidden();
  });

  test("na telefonie wejście hero jest krótsze, a menu ma stopniowane wejście", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await expect(page.locator(".hero-workspace")).toHaveCSS("animation-duration", "0.32s");
    await page.getByRole("button", { name: "Otwórz menu" }).tap();
    const items = page.getByRole("navigation", { name: "Nawigacja mobilna" }).locator(".menu-item");
    await expect(items.nth(1)).toHaveCSS("animation-delay", "0.028s");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(items.nth(1)).toHaveCSS("animation-name", "none");
  });
});

test("kliknięcie ścieżki i skok do początku aktualizują film oraz suwak", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const editor = page.locator(".editor-window");
  const track = editor.locator(".editor-track").first();
  await track.scrollIntoViewIfNeeded();
  const bounds = await track.boundingBox();
  if (!bounds) throw new Error("Missing editor track");
  await track.click({ position: { x: bounds.width / 2, y: bounds.height / 2 } });

  const video = editor.locator("video");
  const slider = editor.getByRole("slider", { name: "Pozycja na osi czasu" });
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeCloseTo(7.5, 1);
  await expect.poll(async () => Number(await slider.inputValue())).toBeCloseTo(7.5, 1);

  await editor.getByRole("button", { name: "Przejdź do początku filmu" }).press("Enter");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBe(0);
  await expect(slider).toHaveValue("0");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
});

test("serwer odrzuca zewnętrzne żądania i niepoprawne dane", async ({ request }) => {
  const crossSite = await request.post("/api/contact", {
    headers: { "Sec-Fetch-Site": "cross-site" },
    data: {},
  });
  expect(crossSite.status()).toBe(403);
  const invalid = await request.post("/api/contact", { data: { email: "bad" } });
  expect(invalid.status()).toBe(400);
});

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`układ mieści się w ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const layout = await page.evaluate(() => {
      const rects = Array.from(document.querySelectorAll(".editor-tile"), (tile) => tile.getBoundingClientRect());
      const overlaps = rects.some((a, i) => rects.slice(i + 1).some((b) =>
        Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.25 &&
        Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.25
      ));
      return {
        view: innerWidth,
        document: document.documentElement.scrollWidth,
        overlaps,
        tiles: rects.length,
      };
    });
    expect(layout).toEqual({ view: width, document: width, overlaps: false, tiles: 21 });
  });
}

test("hover reaguje na kursor i wygasa przy ograniczonym ruchu", async ({ page }) => {
  await page.goto("/");
  const primary = page.getByRole("link", { name: "Opisz projekt" }).first();
  const arrow = primary.locator(".btn-arrow");
  await primary.hover();
  await expect(arrow).not.toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(arrow).toHaveCSS("transform", "none");
});

test("hover usług, FAQ i portfolio nie zmienia geometrii obszaru interakcji", async ({ page }) => {
  await page.goto("/");
  for (const selector of ["#uslugi .hover-row", "#faq .hover-row", ".work-card"]) {
    const target = page.locator(selector).first();
    await target.scrollIntoViewIfNeeded();
    // Drop any temporary transform left by the existing entrance animation.
    await target.evaluate((element) => Promise.all(
      (element.closest("[data-reveal]")?.getAnimations() ?? []).map((animation) =>
        animation.finished.catch(() => undefined),
      ),
    ));
    const size = () => target.evaluate((el) => ({ width: el.clientWidth, height: el.clientHeight }));
    const before = await size();
    if (selector === ".work-card") {
      await target.hover();
      await expect.poll(() => target.evaluate((el) => getComputedStyle(el).getPropertyValue("--work-offset").trim()))
        .toBe("-2px");
      const unclipped = await target.evaluate((el) => {
        const label = Array.from(el.querySelectorAll("span")).find((node) => node.textContent === "Odtwórz");
        if (!label) return false;
        const frame = el.getBoundingClientRect();
        const content = label.getBoundingClientRect();
        return content.left >= frame.left && content.right <= frame.right && content.top >= frame.top;
      });
      expect(unclipped).toBe(true);
    } else {
      await expect(target).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
      await target.hover();
      await expect(target).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    }
    expect(await size()).toEqual(before);
    await page.mouse.move(1, 1);
  }
});

test("przechylenie karty nie zapisuje stanu kursora w atrybucie style", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  const card = page.locator("#narzedzia [data-tilt]").first();
  await card.scrollIntoViewIfNeeded();
  const originalStyle = await card.getAttribute("style");
  const readTilt = () => card.evaluate((element) =>
    getComputedStyle(element).getPropertyValue("--tilt-y").trim(),
  );
  await card.hover({ position: { x: 16, y: 25 } });
  await expect.poll(readTilt).toMatch(/^-\d/);
  expect(await card.getAttribute("style")).toBe(originalStyle);
  const bounds = await card.boundingBox();
  if (!bounds) throw new Error("Missing tool card");
  await card.hover({ position: { x: bounds.width - 16, y: 25 } });
  await expect.poll(readTilt).toMatch(/^\d/);
  expect(await card.getAttribute("style")).toBe(originalStyle);
  await page.mouse.move(1, 1);
  await expect.poll(readTilt).toBe("0deg");
  expect(errors).toEqual([]);
});
