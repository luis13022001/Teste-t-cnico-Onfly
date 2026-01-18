const { test, expect } = require('@playwright/test');

test('Fluxo de compra sem finalizar pedido', async ({ page }) => {
  // Acessar o site
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await expect(page).toHaveURL(/inventory/);

  // Validar lista de produtos
  await expect(page.locator('.inventory_item')).toHaveCount(6);

  // Adicionar produto ao carrinho
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

  // Abrir carrinho
  await page.click('.shopping_cart_link');
  await expect(page.locator('.cart_item')).toHaveCount(1);

  // Iniciar checkout
  await page.click('#checkout');
  await expect(page).toHaveURL(/checkout-step-one/);
});