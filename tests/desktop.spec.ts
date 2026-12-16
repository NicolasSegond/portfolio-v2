import { expect, test } from "@playwright/test";

const window_ = (id: string) => `[data-window="${id}"]`;

test("back and forward go through the visited windows instead of leaving the site", async ({ page }) => {
  await page.goto("/");
  await page.locator(window_("profil")).getByRole("link", { name: /Tous les projets/ }).click();
  await expect(page).toHaveURL("/projets");
  await page.locator(window_("projets")).getByRole("link", { name: /MicroService Collection/ }).click();
  await expect(page).toHaveURL("/projets/microservice-collection");
  await expect(page.getByRole("heading", { level: 1, name: "MicroService Collection" })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL("/projets");
  await expect(page.getByRole("heading", { level: 1, name: "MicroService Collection" })).toBeHidden();
  await page.goBack();
  await expect(page).toHaveURL("/");
  await page.goForward();
  await page.goForward();
  await expect(page).toHaveURL("/projets/microservice-collection");
  await expect(page.getByRole("heading", { level: 1, name: "MicroService Collection" })).toBeVisible();
});

test("back restores the profile tab", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Compétences", exact: true }).click();
  await expect(page).toHaveURL("/competences");
  await expect(page.getByText("Notions scolaires")).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1, name: "Nicolas Segond" })).toBeVisible();
});

test("the email address can be copied", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  await page.getByRole("button", { name: "Copier l'email" }).click();
  await expect(page.getByRole("button", { name: "Email copié" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("@");
});

test("an unknown URL is a 404", async ({ request }) => {
  expect((await request.get("/nimporte-quoi")).status()).toBe(404);
});

test.describe("without JavaScript (what search engines first read)", () => {
  test.use({ javaScriptEnabled: false });

  for (const path of ["/", "/competences", "/projets", "/projets/refonte-topo", "/parcours", "/certifications", "/contact"]) {
    test(`${path} shows its content, with one h1`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.locator("[data-window]")).toHaveCSS("opacity", "1");
    });
  }

  test("every project is linked from the list", async ({ page, request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const slugs = [...sitemap.matchAll(/\/projets\/([^<]+)</g)].map((m) => m[1]);
    expect(slugs.length).toBeGreaterThan(0);
    await page.goto("/projets");
    for (const slug of slugs) await expect(page.locator(`a[href="/projets/${slug}"]`).first()).toBeAttached();
  });

  test("the first window does not move when JavaScript takes over", async ({ page, browser, baseURL }) => {
    await page.goto("/");
    const before = await page.locator(window_("profil")).boundingBox();
    const withJs = await browser.newPage({ baseURL, viewport: page.viewportSize(), javaScriptEnabled: true });
    await withJs.goto("/");
    await expect(withJs.locator(window_("profil"))).toHaveAttribute("style", /left: ?[\d.]+px/);
    const after = await withJs.locator(window_("profil")).boundingBox();
    await withJs.close();
    for (const k of ["x", "y", "width", "height"] as const) expect(after![k]).toBeCloseTo(before![k], 0);
  });
});

test("the terminal finishes its intro, then answers commands", async ({ page }) => {
  await page.goto("/terminal");
  const input = page.locator('[data-window="terminal"] input');
  await expect(input).toBeVisible({ timeout: 25_000 });
  await input.fill("skills");
  await input.press("Enter");
  await expect(page.getByText(/Au quotidien/)).toBeVisible();
});

test("the old GSB links lead to the single GSB page", async ({ page }) => {
  for (const slug of ["gsb-extranet", "gsb-mobile", "gsb-lourd"]) {
    await page.goto(`/projets/${slug}`);
    await expect(page).toHaveURL(/\/projets\/gsb$/);
  }
});
