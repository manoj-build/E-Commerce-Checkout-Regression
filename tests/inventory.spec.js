import {test,expect} from '@playwright/test'

test.describe('Inventory', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('3. Products sort correctly from low to high price', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    const priceTexts = await page.locator('[data-test="inventory-item-price"]').allTextContents();
    const prices = priceTexts.map((text) => parseFloat(text.replace('$', '')));
    expect(prices.length).toBeGreaterThan(1);
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
  });

  test('4. Adding and removing items updates the cart badge', async ({ page }) => {
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(cartBadge).toHaveText('1');

    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(cartBadge).toHaveText('2');

    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(cartBadge).toHaveText('1');

    await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
    await expect(cartBadge).toBeHidden();
  });

  test('5. Verify product sorting by price (high to low)', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);

  await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

  const priceTexts = await page.locator('[data-test="inventory-item-price"]').allTextContents();

  const actualPrices = priceTexts.map((price) => parseFloat(price.replace('$', '')));
  expect(actualPrices.length).toBeGreaterThan(1);

  const expectedPrices = [...actualPrices].sort((a, b) => b - a);

  expect(actualPrices).toEqual(expectedPrices);
});


test('6. Verify selected product details in cart', async ({ page }) => {
  const backpackCard = page
    .locator('[data-test="inventory-item"]')
    .filter({ hasText: 'Sauce Labs Backpack' });

  const expectedName = await backpackCard.locator('[data-test="inventory-item-name"]').textContent();
  const expectedPrice = await backpackCard.locator('[data-test="inventory-item-price"]').textContent();

  await backpackCard.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await page.locator('[data-test="shopping-cart-link"]').click();

  await expect(page).toHaveURL(/cart\.html/);

  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(expectedName);
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText(expectedPrice);
});






});