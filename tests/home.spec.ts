import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
const sizes = [
  [320, 568],
  [360, 740],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
  [568, 320],
  [740, 360],
  [844, 390],
  [932, 430],
] as const;
for (const [width, height] of sizes) {
  test("Navegação e destaques " + width + " × " + height, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".pause")).toHaveAttribute("aria-label", "Reproduzir carrossel");
    for (const i of [0, 1, 2]) {
      await page.locator(".progress [aria-current]").nth(i).click();
      await expect(page.locator(".panel").nth(i)).toBeVisible();
      await expect(page.locator(".frame[aria-hidden=false] img")).toHaveJSProperty(
        "complete",
        true,
      );
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      expect(
        await page
          .locator(".panel")
          .nth(i)
          .evaluate((el) => el.getBoundingClientRect().top + window.scrollY),
      ).toBeGreaterThan(60);
    }
    await page.locator(".arrows button").last().click();
    await expect(page.locator(".index")).toHaveText("01");
    await page.locator(".arrows button").first().click();
    await expect(page.locator(".index")).toHaveText("03");
    await page.locator(".more").click();
    await expect(page).toHaveURL(/#solucao$/);
    // In landscape the heading and controls can fill the viewport before the lazy photo.
    await page.locator(".screen").scrollIntoViewIfNeeded();
    await expect(page.locator(".sample:visible img")).toBeInViewport();
    await expect(page.locator(".sample:visible img")).toBeVisible();
    for (const a of await page.locator("nav a").all()) {
      if (width <= 860) await page.locator(".menu").click();
      const id = await a.getAttribute("href");
      await a.click();
      await expect(page.locator(id!)).toBeInViewport();
      await expect(page.locator(".menu")).toHaveAttribute("aria-expanded", "false");
    }
    await page.locator("footer a").last().click();
    await expect(page.locator("header")).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(errors).toEqual([]);
  });
}
test("Comparador, etapas, perguntas, âncoras e WhatsApp", async ({ page }) => {
  await page.goto("/");
  for (const a of await page.locator("a").all()) {
    const href = (await a.getAttribute("href"))!;
    if (href.startsWith("#")) await expect(page.locator(href)).toHaveCount(1);
    else {
      const url = new URL(href);
      expect(url.origin + url.pathname).toBe("https://wa.me/5587988758805");
      expect(url.searchParams.get("text")).toContain("Urbivis");
      await expect(a).toHaveAttribute("target", "_blank");
    }
  }
  await page.locator(".more").click();
  const slider = page.locator("input");
  for (const btn of await page.locator(".chooser button").all()) {
    await btn.click();
    await expect(page.locator(".sample:visible img")).toBeVisible();
    await expect
      .poll(() =>
        page.locator(".sample:visible img").evaluate((img: HTMLImageElement) => img.naturalWidth),
      )
      .toBeGreaterThan(0);
    await expect(page.locator(".notes p:visible")).toHaveCount(1);
    await slider.press("End");
    await expect(slider).toHaveValue("100");
    await slider.press("Home");
    await expect(slider).toHaveValue("0");
    await slider.press("ArrowRight");
    await expect(slider).toHaveValue("1");
    const rect = (await slider.boundingBox())!;
    await page.mouse.move(rect.x + 22, rect.y + rect.height / 2);
    await page.mouse.down();
    await page.mouse.move(rect.x + rect.width * 0.74, rect.y + rect.height / 2, { steps: 5 });
    await page.mouse.up();
    expect(Number(await slider.inputValue())).toBeGreaterThan(70);
  }
  for (const details of await page.locator("details").all()) {
    const summary = details.locator("summary");
    if ((await details.getAttribute("open")) === null) await summary.click();
    await expect(details.locator("p")).toBeVisible();
    await summary.press("Enter");
    await expect(details.locator("p")).toBeHidden();
  }
  await page.locator("footer .logo").click();
  await expect(page).toHaveURL(/#inicio$/);
});
test("Movimento, pausa, retorno e gesto de toque", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".index")).toHaveText("02", { timeout: 9500 });
  await page.locator(".pause").click();
  await expect(page.locator(".hero")).not.toHaveClass(/playing/);
  const session = await page.context().newCDPSession(page);
  for (const [type, x] of [
    ["touchStart", 310],
    ["touchMove", 230],
    ["touchMove", 120],
    ["touchEnd", 0],
  ] as const) {
    await session.send("Input.dispatchTouchEvent", { type, touchPoints: x ? [{ x, y: 385 }] : [] });
  }
  await expect(page.locator(".index")).toHaveText("03");
  await page.locator(".pause").click();
  await expect(page.locator(".hero")).toHaveClass(/playing/);
  await page.evaluate(() => scrollTo({ top: 1800, behavior: "instant" }));
  await expect(page.locator(".hero")).not.toHaveClass(/playing/);
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(page.locator(".hero")).toHaveClass(/playing/);
});
for (const width of [390, 1440])
  test("Acessibilidade " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    await page.locator(".more").click();
    const report = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      report.violations.map(({ id, nodes }) => ({
        id,
        nodes: nodes.map((node) => [node.target, node.failureSummary]),
      })),
    ).toEqual([]);
  });
test("Menu móvel por teclado", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  const menu = page.locator(".menu");
  await menu.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.locator("nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(page.locator("nav")).toBeHidden();
});

test("Servidor de produção, cache e ícones", async ({ request, page }) => {
  const health = await request.get("/healthz");
  expect(health.status()).toBe(200);
  expect(await health.text()).toBe("ok\n");
  const missing = await request.get("/pagina-ausente");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain("Página não encontrada");
  for (const path of ["/server.mjs", "/package.json", "/assets/ausente.js"]) {
    expect((await request.get(path)).status()).toBe(404);
  }
  for (const path of [
    "/favicon.ico",
    "/urbivis-mapa.svg",
    "/urbivis-mapa-touch.png",
    "/urbivis-logo.svg",
    "/urbivis-logo-inversa.svg",
    "/robots.txt",
    "/sitemap.xml",
  ]) {
    expect((await request.head(path)).status()).toBe(200);
  }
  for (const encoding of ["br", "gzip"]) {
    const res = await request.get("/", { headers: { "Accept-Encoding": encoding } });
    expect(res.headers()["content-encoding"]).toBe(encoding);
    expect(await res.text()).toContain("Urbivis");
  }
  await page.goto("/");
  const stylesheet = await page.locator('link[rel="stylesheet"]').getAttribute("href");
  expect((await request.head(stylesheet!)).headers()["cache-control"]).toContain("immutable");
  await expect(page.locator(".logo svg")).toHaveCount(2);
});
