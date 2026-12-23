import { test, expect } from '@playwright/test';

test('7. checkout status', async ({ page }) => {

    await page.goto('/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory\.html/);

    await page.locator("#add-to-cart-sauce-labs-backpack").click();

    await page.locator('[data-test="shopping-cart-link"]').click();

    await expect(page).toHaveURL(/cart\.html/);

    await page.getByRole("button", { name: "Checkout" }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);

    await page.getByPlaceholder("First Name").fill("kumar");
    await page.getByPlaceholder("Last Name").fill("R");
    await page.getByPlaceholder("Zip/Postal Code").fill("123456");

    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await expect(page.locator('[data-test="inventory-item-name"]'))
        .toHaveText('Sauce Labs Backpack');

    await page.locator('[data-test="finish"]').click();

    await expect(page).toHaveURL(/checkout-complete\.html/);

    await expect(page.locator('[data-test="complete-header"]'))
        .toHaveText('Thank you for your order!');

});


test('8. Verify checkout with missing first name', async ({ page }) => {
    
    await page.goto('/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/);

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);

    await page.getByPlaceholder('Last Name').fill('R');
    await page.getByPlaceholder('Zip/Postal Code').fill('123456');
    
    await page.locator('[data-test="continue"]').click();
    await page.waitForTimeout(2000)
    await expect(page.locator('[data-test="error"]'))
        .toHaveText('Error: First Name is required');

    await expect(page).toHaveURL(/checkout-step-one\.html/);
});

