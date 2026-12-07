import { test, expect, type Page } from '@playwright/test';

const agregar = (page: Page, producto: string) => page.getByRole('button', { name: `Agregar ${producto}` }).click();
const lineas = (page: Page) => page.getByTestId('linea');
const aplicarCupon = async (page: Page, codigo: string) => {
  await page.getByLabel('Cupón').fill(codigo);
  await page.getByRole('button', { name: 'Aplicar' }).click();
};

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('el carrito empieza vacío y en cero', async ({ page }) => {
  await expect(page.getByTestId('vacio')).toBeVisible();
  await expect(lineas(page)).toHaveCount(0);
  await expect(page.getByTestId('total')).toHaveText('$0');
});

test('agregar un producto crea una línea y cobra envío por debajo de $50.000', async ({ page }) => {
  await agregar(page, 'Café molido 250 g');
  await expect(page.getByTestId('vacio')).toBeHidden();
  await expect(lineas(page)).toHaveCount(1);
  await expect(page.getByTestId('subtotal')).toHaveText('$18.000');
  await expect(page.getByTestId('envio')).toHaveText('$6.000');
  await expect(page.getByTestId('total')).toHaveText('$24.000');
});

test('agregar el mismo producto dos veces suma cantidad en una sola línea', async ({ page }) => {
  await agregar(page, 'Filtros x100');
  await agregar(page, 'Filtros x100');
  await expect(lineas(page)).toHaveCount(1);
  await expect(lineas(page).getByTestId('cantidad')).toHaveText('2');
  await expect(lineas(page).getByTestId('subtotal-linea')).toHaveText('$19.000');
  await expect(page.getByTestId('subtotal')).toHaveText('$19.000');
});

test('quitar elimina la línea completa aunque tenga cantidad 2', async ({ page }) => {
  await agregar(page, 'Filtros x100');
  await agregar(page, 'Filtros x100');
  await page.getByRole('button', { name: 'Quitar Filtros x100' }).click();
  await expect(lineas(page)).toHaveCount(0);
  await expect(page.getByTestId('vacio')).toBeVisible();
  await expect(page.getByTestId('total')).toHaveText('$0');
});

test('envío gratis justo en $50.000', async ({ page }) => {
  await agregar(page, 'Café molido 250 g');
  await agregar(page, 'Café en grano 500 g');
  await expect(page.getByTestId('subtotal')).toHaveText('$50.000');
  await expect(page.getByTestId('envio')).toHaveText('Gratis');
  await expect(page.getByTestId('total')).toHaveText('$50.000');
});

test('CAFE10 descuenta el 10 % y el envío se calcula sobre el valor con descuento', async ({ page }) => {
  await agregar(page, 'Café molido 250 g');
  await agregar(page, 'Café en grano 500 g');
  await aplicarCupon(page, 'CAFE10');
  await expect(page.getByTestId('descuento')).toHaveText('-$5.000');
  await expect(page.getByTestId('envio')).toHaveText('$6.000');
  await expect(page.getByTestId('total')).toHaveText('$51.000');
  await expect(page.getByRole('alert')).toBeEmpty();
});

test('un cupón inválido muestra el error y no cambia el total', async ({ page }) => {
  await agregar(page, 'Café en grano 500 g');
  await aplicarCupon(page, 'CAFE99');
  await expect(page.getByRole('alert')).toHaveText('Cupón no válido');
  await expect(page.getByTestId('descuento')).toHaveText('$0');
  await expect(page.getByTestId('total')).toHaveText('$38.000');
});
