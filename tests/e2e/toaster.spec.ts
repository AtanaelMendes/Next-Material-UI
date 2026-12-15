import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/components#toaster');
  await expect(page.locator('html')).toHaveAttribute('data-theme-ready', 'true');
});

test('shows all semantic variants and closes automatically', async ({ page }) => {
  for (const [type, role] of [['success', 'status'], ['info', 'status'], ['warning', 'alert'], ['danger', 'alert']]) {
    await page.locator('#toaster').getByRole('button', { name: type, exact: true }).click();
    const toast = page.locator('.app-toast');
    await expect(toast).toHaveAttribute('role', role);
    await expect(toast).toContainText(`Notificação ${type}`);
    // Move away so pauseOnHover does not affect the timeout.
    await page.mouse.move(0, 0);
    await expect(toast).toHaveCount(0, { timeout: 9000 });
  }
});

test('manual notification survives timeout and outside click, then closes', async ({ page }) => {
  await page.getByRole('button', { name: 'Apenas manual', exact: true }).click();
  const toast = page.locator('.app-toast');
  await expect(toast).toBeVisible();
  await page.locator('#toaster h2').click();
  await page.waitForTimeout(5500);
  await expect(toast).toBeVisible();
  await toast.getByRole('button', { name: 'Fechar notificação' }).click();
  await expect(toast).toHaveCount(0);
});

test('action executes once and closes its notification', async ({ page }) => {
  await page.getByRole('button', { name: 'Com ação', exact: true }).click();
  await page.getByRole('button', { name: 'Executar ação', exact: true }).click();
  await expect(page.getByTestId('toaster-action-count')).toHaveText('Ações executadas: 1');
  await expect(page.locator('.app-toast')).toHaveCount(0);
});

test('open notification follows theme and stays mounted during navigation', async ({ page }) => {
  await page.getByRole('button', { name: 'Apenas manual', exact: true }).click();
  const toast = page.locator('.app-toast');
  const before = await toast.evaluate((element) => getComputedStyle(element).backgroundColor);
  await page.getByTestId('theme-toggle').click();
  await expect.poll(() => toast.evaluate((element) => getComputedStyle(element).backgroundColor)).not.toBe(before);
  await page.getByRole('link', { name: 'Dashboard', exact: true }).first().click();
  await expect(toast).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toast).toHaveCount(0);
});

test('queues excess notifications and clears both queue and visible items', async ({ page }) => {
  for (let index = 0; index < 5; index += 1) {
    await page.getByRole('button', { name: 'Apenas manual', exact: true }).click();
  }
  await expect(page.locator('.app-toast')).toHaveCount(3);
  await page.getByRole('button', { name: 'Limpar notificações', exact: true }).click();
  await expect(page.locator('.app-toast')).toHaveCount(0);
  await page.getByRole('button', { name: 'info', exact: true }).click();
  await expect(page.locator('.app-toast')).toHaveCount(1);
  await expect(page.locator('.app-toast')).toContainText('Notificação info');
});
