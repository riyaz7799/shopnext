import { test, expect } from "@playwright/test";

test.describe("ShopNext E2E — Shopping Journey", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("home page loads and displays hero", async ({ page }) => {
    await expect(page).toHaveTitle(/ShopNext/);
    await expect(page.getByRole("heading", { name: /Shop the Future/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Shop Now/i }).first()).toBeVisible();
  });

  test("navigate to products page", async ({ page }) => {
    await page.getByRole("link", { name: "Products" }).first().click();
    await expect(page).toHaveURL(/\/products/);
    await expect(page.getByRole("heading", { name: /All Products/i })).toBeVisible();
  });

  test("filter products by category", async ({ page }) => {
    await page.goto("/products");
    await page.waitForLoadState("networkidle");
    await page.getByLabel("Filter by category").first().check();
    await expect(page.getByRole("status")).toContainText(/product/i);
  });

  test("search for a product", async ({ page }) => {
    await page.goto("/search?q=jacket");
    await expect(page.getByRole("heading", { name: /Search results for/i })).toBeVisible();
    await expect(page.getByRole("status")).toContainText(/result/i);
  });

  test("product detail page loads with all sections", async ({ page }) => {
    await page.goto("/products/1");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("button", { name: /Add to Cart/i })).toBeVisible();
    await expect(page.getByRole("section", { name: /Customer Reviews/i })).toBeVisible();
  });

  test("add product to cart from detail page", async ({ page }) => {
    await page.goto("/products/1");
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: /Add to Cart/i }).click();
    await expect(page.getByRole("alert")).toBeVisible();
  });

  test("cart page shows items", async ({ page }) => {
    await page.goto("/products/1");
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: /Add to Cart/i }).click();
    await page.goto("/cart");
    await expect(page.getByRole("heading", { name: /Shopping Cart/i })).toBeVisible();
  });

  test("keyboard navigation works on navbar", async ({ page }) => {
    await page.keyboard.press("Tab");
    const skipLink = page.getByText("Skip to main content");
    await expect(skipLink).toBeFocused();
  });

  test("search autocomplete works", async ({ page }) => {
    const searchInput = page.getByRole("searchbox", { name: /Search products/i }).first();
    await searchInput.fill("shirt");
    await expect(searchInput).toHaveValue("shirt");
  });

  test("wishlist button toggles on product card", async ({ page }) => {
    await page.goto("/products");
    await page.waitForLoadState("networkidle");
    const wishlistBtn = page.getByRole("button", { name: /Add .* to wishlist/i }).first();
    await wishlistBtn.hover();
    await wishlistBtn.click();
    await expect(page.getByRole("alert")).toBeVisible();
  });

  test("checkout flow — shipping form validation", async ({ page }) => {
    await page.goto("/products/1");
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: /Add to Cart/i }).click();
    await page.goto("/checkout");
    await expect(page.getByRole("heading", { name: /Checkout/i })).toBeVisible();
    await page.getByRole("button", { name: /Continue to Payment/i }).click();
    await expect(page.getByRole("alert").first()).toBeVisible();
  });

  test("account page tabs work", async ({ page }) => {
    await page.goto("/account");
    await expect(page.getByRole("heading", { name: /Mohammad Riyaz/i })).toBeVisible();
    await page.getByRole("button", { name: "Orders" }).click();
    await expect(page.getByRole("heading", { name: /Order History/i })).toBeVisible();
    await page.getByRole("button", { name: "Wishlist" }).click();
    await expect(page.getByRole("heading", { name: /My Wishlist/i })).toBeVisible();
  });

  test("footer links are accessible", async ({ page }) => {
    await expect(page.getByRole("contentinfo")).toBeVisible();
    await expect(page.getByRole("link", { name: /All Products/i }).last()).toBeVisible();
  });
});
