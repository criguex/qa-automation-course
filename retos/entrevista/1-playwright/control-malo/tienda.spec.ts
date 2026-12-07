import { test, expect } from '@playwright/test';

test('la tienda carga', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Tostadero' })).toBeVisible();
});

test('se puede agregar al carrito', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Agregar Café molido 250 g' }).click();
  await page.getByRole('button', { name: 'Agregar Café molido 250 g' }).click();
  await expect(page.getByTestId('linea').first()).toBeVisible();
  await expect(page.getByTestId('total')).not.toHaveText('$0');
});

test('el cupón se puede aplicar', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Agregar Filtros x100' }).click();
  await page.getByLabel('Cupón').fill('CAFE10');
  await page.getByRole('button', { name: 'Aplicar' }).click();
  await page.waitForTimeout(500);
  await expect(page.getByTestId('descuento')).toContainText('$');
});
