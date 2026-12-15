import { expect, test } from "@playwright/test";

test("opens on the profile; back goes to the home screen, then an icon opens an app", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Nicolas Segond" })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Projets" }).click();
  await expect(page).toHaveURL("/projets");
  await page.getByRole("link", { name: /MicroService Collection/ }).first().click();
  await expect(page).toHaveURL("/projets/microservice-collection");
});
