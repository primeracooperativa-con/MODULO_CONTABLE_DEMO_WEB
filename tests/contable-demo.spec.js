import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/demo-contable/index.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('imputaciones: crea distribución con destinos variables y valida suma', async ({ page }) => {
  await page.locator('[data-page="imputaciones"]').click();
  await page.locator('[data-action="new-imputation"]').click();
  await page.locator('[name="mode"]').selectOption('Por porcentajes');
  await page.locator('[name="total"]').fill('100000');
  await page.locator('[name="destination_0"]').selectOption({ label: 'Empaque' });
  await page.locator('[name="value_0"]').fill('60');
  await page.locator('[name="destination_1"]').selectOption({ label: 'Gastos Generales / Corporativos' });
  await page.locator('[name="value_1"]').fill('40');
  await page.locator('#modal-form button[type="submit"]').click();
  await expect(page.locator('#toast-root')).toContainText('guardada');
  await expect(page.locator('#content')).toContainText('IM-003');
  await expect(page.locator('#content')).toContainText('Gastos Generales / Corporativos');
});

test('imputaciones: rechaza una distribución incompleta', async ({ page }) => {
  await page.locator('[data-page="imputaciones"]').click();
  await page.locator('[data-action="new-imputation"]').click();
  await page.locator('[name="mode"]').selectOption('Por porcentajes');
  await page.locator('[name="total"]').fill('100000');
  await page.locator('[name="destination_0"]').selectOption({ label: 'Empaque' });
  await page.locator('[name="value_0"]').fill('70');
  await page.locator('#modal-form button[type="submit"]').click();
  await expect(page.locator('#toast-root')).toContainText('debe coincidir');
  await expect(page.locator('#modal-root')).not.toBeEmpty();
});

test('imputaciones: permite editar conservando el identificador', async ({ page }) => {
  await page.locator('[data-page="imputaciones"]').click();
  await page.locator('[data-action="edit-imputation"][data-id="IM-002"]').click();
  await expect(page.locator('[name="imputation_id"]')).toHaveValue('IM-002');
  await page.locator('[name="value_0"]').fill('65');
  await page.locator('[name="value_1"]').fill('35');
  await page.locator('#modal-form button[type="submit"]').click();
  await expect(page.locator('#content')).toContainText('IM-002');
  await expect(page.locator('#toast-root')).toContainText('actualizada');
});

test('servicios y gastos: distribuye conceptos por categoría y sector', async ({ page }) => {
  await page.locator('[data-page="servicios"]').click();
  await page.locator('[data-action="new-service"]').click();
  await page.locator('[name="name"]').fill('Servicio de prueba');
  await page.locator('[name="provider"]').fill('Proveedor ficticio');
  await page.locator('[name="amount"]').fill('1000');
  await page.locator('[name="line_category_0"]').selectOption({ label: 'Servicios' });
  await page.locator('[name="line_sector_0"]').selectOption({ label: 'Frigorífico' });
  await page.locator('[name="line_center_0"]').selectOption({ label: 'Frigorífico / Cámaras' });
  await page.locator('[name="line_amount_0"]').fill('600');
  await page.locator('[name="line_category_1"]').selectOption({ label: 'Mantenimiento' });
  await page.locator('[name="line_sector_1"]').selectOption({ label: 'Empaque convencional' });
  await page.locator('[name="line_amount_1"]').fill('400');
  await page.locator('#modal-form button[type="submit"]').click();
  await expect(page.locator('#content')).toContainText('Servicio de prueba');
  await expect(page.locator('#content')).toContainText('Frigorífico');
  await expect(page.locator('#content')).toContainText('Empaque convencional');
});

test('servicios y gastos: rechaza suma de conceptos diferente al total', async ({ page }) => {
  await page.locator('[data-page="servicios"]').click();
  await page.locator('[data-action="new-service"]').click();
  await page.locator('[name="name"]').fill('Servicio con diferencia');
  await page.locator('[name="provider"]').fill('Proveedor ficticio');
  await page.locator('[name="amount"]').fill('1000');
  await page.locator('[name="line_category_0"]').selectOption({ label: 'Servicios' });
  await page.locator('[name="line_sector_0"]').selectOption({ label: 'Frigorífico' });
  await page.locator('[name="line_amount_0"]').fill('900');
  await page.locator('#modal-form button[type="submit"]').click();
  await expect(page.locator('#toast-root')).toContainText('suman');
  await expect(page.locator('#modal-root')).not.toBeEmpty();
});

test('servicios y gastos: edita conservando el registro', async ({ page }) => {
  await page.locator('[data-page="servicios"]').click();
  await page.locator('[data-action="edit-service"][data-id="SG-001"]').click();
  await expect(page.locator('[name="service_id"]')).toHaveValue('SG-001');
  await page.locator('[name="name"]').fill('Mantenimiento preventivo editado');
  await page.locator('[name="line_category_0"]').selectOption({ label: 'Mantenimiento' });
  await page.locator('[name="line_sector_0"]').selectOption({ label: 'Frigorífico' });
  await page.locator('[name="line_amount_0"]').fill('420000');
  await page.locator('#modal-form button[type="submit"]').click();
  await expect(page.locator('#content')).toContainText('Mantenimiento preventivo editado');
});

test('catálogos: agrega una categoría y un centro de costos', async ({ page }) => {
  await page.locator('[data-page="imputaciones"]').click();
  await page.locator('[data-action="new-category"]').click();
  await page.locator('[name="name"]').fill('Electricidad prueba');
  await page.locator('#modal-form button[type="submit"]').click();
  await expect(page.locator('#content')).toContainText('Electricidad prueba');
  await page.locator('[data-action="new-center"]').click();
  await page.locator('[name="sector"]').selectOption({ label: 'Frigorífico' });
  await page.locator('[name="name"]').fill('Sala de prueba');
  await page.locator('#modal-form button[type="submit"]').click();
  await expect(page.locator('#content')).toContainText('Sala de prueba');
});

test('persistencia local: conserva registros luego de recargar', async ({ page }) => {
  await page.locator('[data-page="servicios"]').click();
  await page.locator('[data-action="new-service"]').click();
  await page.locator('[name="name"]').fill('Gasto persistente');
  await page.locator('[name="provider"]').fill('Proveedor ficticio');
  await page.locator('[name="amount"]').fill('100');
  await page.locator('[name="line_category_0"]').selectOption({ label: 'Servicios' });
  await page.locator('[name="line_sector_0"]').selectOption({ label: 'Frigorífico' });
  await page.locator('[name="line_amount_0"]').fill('100');
  await page.locator('#modal-form button[type="submit"]').click();
  await page.reload();
  await page.locator('[data-page="servicios"]').click();
  await expect(page.locator('#content')).toContainText('Gasto persistente');
});


test('comprobantes: la captura de cámara entrega la imagen al lector V16.1', async ({ page }) => {
  await page.locator('[data-page="comprobantes"]').click();
  const frame = page.frameLocator('#reader-frame');
  await expect(frame.locator('#file')).toBeAttached();
  await page.locator('#camera-capture').setInputFiles({
    name: 'factura-camara-demo.jpg',
    mimeType: 'image/jpeg',
    buffer: Buffer.from([0xff, 0xd8, 0xff, 0xd9])
  });
  await expect(frame.locator('#fileLabel')).toContainText('factura-camara-demo.jpg');
  await expect(frame.locator('#read')).toBeEnabled();
  await expect(page.locator('#camera-status')).toContainText('Ahora presioná');
});
