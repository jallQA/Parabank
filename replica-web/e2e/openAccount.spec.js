'use strict';
const { test, expect } = require('@playwright/test');
const { LEVELS, registerViaUi, openAccountViaUi, gotoLevel, waitForLoader, waitForAccounts } = require('./helpers');

for (const level of LEVELS) {
  test.describe(`Open New Account · uiLevel=${level}`, () => {
    test('abre una cuenta SAVINGS con 100.00 desde la CHECKING inicial', async ({ page }) => {
      await registerViaUi(page, level);

      const newId = await openAccountViaUi(page, level, { type: '1', expectedAccounts: 1 });
      expect(newId).toMatch(/^\d+$/);
      await expect(page.locator('#newAccountId')).toHaveAttribute('href', `activity.htm?id=${newId}`);
      await expect(page.locator('#openAccountForm')).toBeHidden();
      if (level === 1 || level === 2) {
        // En el nivel 3 los toasts se cierran solos a los 4 s
        await expect(page.locator('#toastContainer .toast-success')).toContainText(`Account #${newId} opened`);
        await page.locator('#toastContainer .toast-close').first().click();
        await expect(page.locator('#toastContainer .toast')).toHaveCount(0);
      }

      // Saldos: 515.50 → 415.50 y 100.00
      await gotoLevel(page, '/parabank/overview.htm', level);
      await waitForLoader(page);
      const table = page.locator('#accountTable');
      await expect(table).toContainText('$415.50');
      await expect(table).toContainText('$100.00');
      await expect(table.locator('tbody tr').last()).toContainText('$515.50'); // Total
    });

    if (level >= 1) {
      test('el modal de éxito permite ir a la actividad de la cuenta', async ({ page }) => {
        await registerViaUi(page, level);
        await gotoLevel(page, '/parabank/openaccount.htm', level);
        await waitForAccounts(page, '#fromAccountId', 1);
        const button = page.locator('#openAccountForm input.button');
        await button.click();

        const modal = page.locator('#accountOpenedModal');
        await expect(modal).toHaveClass(/is-open/);
        await expect(modal).toHaveAttribute('role', 'dialog');
        const newId = (await page.locator('#modalNewAccountId').textContent()).trim();

        await page.locator('#goToActivityBtn').click();
        await expect(page).toHaveURL(new RegExp(`activity\\.htm\\?id=${newId}$`));
        await expect(page.locator('#rightPanel')).toBeVisible();
        await expect(page.locator('#transactionTable')).toContainText('Funds Transfer Received');
      });
    }
  });
}
