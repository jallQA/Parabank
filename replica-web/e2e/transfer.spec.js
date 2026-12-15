'use strict';
const { test, expect } = require('@playwright/test');
const { LEVELS, registerViaUi, openAccountViaUi, gotoLevel, waitForAccounts, waitForLoader } = require('./helpers');

/** Cliente nuevo con CHECKING 415.50 y SAVINGS 100.00; deja la página en transfer.htm. */
async function prepare(page, level) {
  await registerViaUi(page, level);
  const savingsId = await openAccountViaUi(page, level, { type: '1', expectedAccounts: 1 });
  await gotoLevel(page, '/parabank/transfer.htm', level);
  await waitForAccounts(page, '#fromAccountId', 2);
  await waitForAccounts(page, '#toAccountId', 2);
  const checkingId = await page.locator('#fromAccountId option').first().getAttribute('value');
  return { checkingId, savingsId };
}

for (const level of LEVELS) {
  test.describe(`Transfer Funds · uiLevel=${level}`, () => {
    test('transfiere 50.00 de CHECKING a SAVINGS', async ({ page }) => {
      const { checkingId, savingsId } = await prepare(page, level);

      await page.locator('#amount').fill('50');
      await page.locator('#fromAccountId').selectOption(checkingId);
      await page.locator('#toAccountId').selectOption(savingsId);
      await page.locator('#transferForm input[type="submit"]').click();

      if (level >= 1) {
        // Modal de confirmación (nivel 3: dentro del Shadow DOM de <pb-confirm-dialog>;
        // los locators CSS de Playwright atraviesan el shadow root abierto)
        const modal = page.locator('#confirmTransferModal');
        await expect(modal).toHaveClass(/is-open/);
        await expect(page.locator('#confirmAmount')).toHaveText('$50.00');
        await expect(page.locator('#confirmFrom')).toHaveText(checkingId);
        await expect(page.locator('#confirmTo')).toHaveText(savingsId);
        await page.locator('#confirmTransferBtn').click();
        await expect(modal).not.toHaveClass(/is-open/);
      }

      await waitForLoader(page);
      await expect(page.locator('#showResult')).toBeVisible();
      await expect(page.locator('#showForm')).toBeHidden();
      await expect(page.locator('#amountResult')).toHaveText('$50.00');
      await expect(page.locator('#fromAccountIdResult')).toHaveText(checkingId);
      await expect(page.locator('#toAccountIdResult')).toHaveText(savingsId);
      if (level >= 1) {
        // Nivel 3: el toast se cierra solo a los 4 s y no tiene botón de cerrar
        const toast = page.locator('#toastContainer .toast-success');
        await expect(toast).toContainText('Transfer completed');
        if (level === 3) {
          await expect(toast.locator('.toast-close')).toHaveCount(0);
          await expect(toast).toHaveCount(0, { timeout: 8000 });
        }
      }

      // Saldos: 415.50 → 365.50 y 100.00 → 150.00
      await gotoLevel(page, '/parabank/overview.htm', level);
      await waitForLoader(page);
      await expect(page.locator('#accountTable')).toContainText('$365.50');
      await expect(page.locator('#accountTable')).toContainText('$150.00');
    });

    test('valida el importe en el cliente sin llamar a la API', async ({ page }) => {
      await registerViaUi(page, level);
      await gotoLevel(page, '/parabank/transfer.htm', level);
      await waitForAccounts(page, '#fromAccountId', 1);

      let transferCalls = 0;
      page.on('request', (r) => { if (r.url().includes('/services_proxy/bank/transfer')) transferCalls += 1; });

      const submit = page.locator('#transferForm input[type="submit"]');
      const errors = page.locator('[id="amount.errors"]');
      await submit.click();
      await expect(errors).toHaveText('The amount cannot be empty.');
      await page.locator('#amount').fill('abc');
      await submit.click();
      await expect(errors).toHaveText('Please enter a valid amount.');
      await page.locator('#amount').fill('-3');
      await submit.click();
      await expect(errors).toHaveText('Please enter a valid amount.');
      if (level >= 1) await expect(page.locator('#confirmTransferModal')).not.toHaveClass(/is-open/);
      expect(transferCalls).toBe(0);
    });

    if (level >= 1) {
      test('CANCEL y ESC cierran el modal sin hacer la petición', async ({ page }) => {
        await registerViaUi(page, level);
        await gotoLevel(page, '/parabank/transfer.htm', level);
        await waitForAccounts(page, '#fromAccountId', 1);

        let transferCalls = 0;
        page.on('request', (r) => { if (r.url().includes('/services_proxy/bank/transfer')) transferCalls += 1; });

        const submit = page.locator('#transferForm input[type="submit"]');
        const modal = page.locator('#confirmTransferModal');
        await page.locator('#amount').fill('10');

        await submit.click();
        await expect(modal).toHaveClass(/is-open/);
        await page.locator('#cancelTransferBtn').click();
        await expect(modal).not.toHaveClass(/is-open/);
        await expect(submit).toBeFocused(); // el foco vuelve al botón Transfer

        await submit.click();
        await expect(modal).toHaveClass(/is-open/);
        await page.keyboard.press('Escape');
        await expect(modal).not.toHaveClass(/is-open/);

        await expect(page.locator('#showForm')).toBeVisible();
        expect(transferCalls).toBe(0);
      });
    }

    if (level === 3) {
      test('Shadow DOM: el modal vive dentro de <pb-confirm-dialog>', async ({ page }) => {
        await registerViaUi(page, level);
        await gotoLevel(page, '/parabank/transfer.htm', level);
        const inShadow = await page.evaluate(() => {
          const host = document.querySelector('pb-confirm-dialog');
          return !!(host && host.shadowRoot && host.shadowRoot.getElementById('confirmTransferModal'));
        });
        expect(inShadow).toBe(true);
        // No existe en el light DOM
        expect(await page.evaluate(() => document.getElementById('confirmTransferModal'))).toBeNull();
      });

      test('503 intermitente: #retryBanner y #retryBtn repiten la petición', async ({ page }) => {
        const { checkingId, savingsId } = await prepare(page, level);

        // Simula el 503 del proxy en el primer intento (UI_FAILURE_RATE está en 0 para la suite)
        let attempts = 0;
        await page.route('**/services_proxy/bank/transfer*', async (route) => {
          attempts += 1;
          if (attempts === 1) {
            await route.fulfill({ status: 503, contentType: 'application/json', body: '{"message":"Service temporarily unavailable"}' });
          } else {
            await route.continue();
          }
        });

        await page.locator('#amount').fill('25');
        await page.locator('#toAccountId').selectOption(savingsId);
        await page.locator('#transferForm input[type="submit"]').click();
        await expect(page.locator('#confirmTransferModal')).toHaveClass(/is-open/);
        await page.locator('#confirmTransferBtn').click();

        const banner = page.locator('#retryBanner');
        await expect(banner).toBeVisible();
        await expect(page.locator('#retryMessage')).toHaveText('Service temporarily unavailable');
        await page.locator('#retryBtn').click();

        await waitForLoader(page);
        await expect(page.locator('#showResult')).toBeVisible();
        await expect(banner).toBeHidden();
        await expect(page.locator('#amountResult')).toHaveText('$25.00');
        await expect(page.locator('#fromAccountIdResult')).toHaveText(checkingId);
        expect(attempts).toBe(2);
      });
    }
  });
}
