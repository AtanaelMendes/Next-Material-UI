import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/components');
});

test('dates and native fields update their example outputs', async ({ page }) => {
  const native = page.locator('[data-example="InputDate"]');
  await native.getByLabel('Data nativa', { exact: true }).fill('2026-12-20');
  await expect(native.locator('output')).toHaveText('ISO: 2026-12-20');
  const month = page.locator('[data-example="InputMonth"]');
  await month.getByLabel('Competência').fill('2027-01');
  await expect(month.locator('output')).toHaveText('2027-01');
  const time = page.locator('[data-example="TimePicker"]');
  await time.getByLabel('Horário nativo').fill('09:45');
  await expect(time.locator('output')).toHaveText('09:45');
});

test('calendar opens by keyboard, selects a date and clears it', async ({ page }) => {
  const example = page.locator('[data-example="DatePicker"]');
  await example.getByLabel('Calendário', { exact: true }).focus();
  await page.keyboard.press('Enter');
  const calendar = example.getByRole('dialog', { name: 'Calendário', exact: true });
  await expect(calendar).toBeVisible();
  await calendar.getByRole('button', { name: '20', exact: true }).click();
  await expect(example.locator('output')).toHaveText('Selecionado: 20/12/2026');
  await example.getByLabel('Calendário', { exact: true }).click();
  await example.getByRole('button', { name: 'Limpar', exact: true }).click();
  await expect(example.locator('output')).toHaveText('Selecionado: Escolha uma data');
});

test('current date/time button works without a global moment instance', async ({ page }) => {
  const example = page.locator('[data-example="DataHora"]');
  await example.getByRole('button', { name: 'Data/Hora atual' }).click();
  await expect(example.locator('output')).toHaveText(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}/);
});

test('file example accepts a local supported file without uploading', async ({ page }) => {
  const example = page.locator('[data-example="InputFile"]');
  await example.locator('input[type=file]').setInputFiles({ name: 'example.csv', mimeType: 'text/csv', buffer: Buffer.from('id,name\n1,Demo') });
  await expect(example.locator('output')).toHaveText('example.csv');
});

test('additional dialogs and tabs respond to user actions', async ({ page }) => {
  await page.getByRole('button', { name: 'Abrir DialogFields', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Editar dados' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Cancelar' }).click();
  await expect(dialog).toHaveCount(0);
  const tabs = page.locator('[data-example="PageTabs"]');
  await tabs.getByRole('button', { name: 'Histórico', exact: true }).click();
  await expect(tabs).toContainText('Aba selecionada: historico');
});

test('catalog lists examples and distinguishes integration prerequisites', async ({ page }) => {
  await expect(page.locator('#toaster')).toBeAttached();
  await expect(page.locator('[data-testid="catalog-coverage"] tbody tr')).toHaveCount(71);
  await expect(page.locator('[data-integration-example]')).toHaveCount(9);
  await expect(page.locator('[data-integration-example="SelectPais"]')).toContainText('react-tailwindcss-select');
});
