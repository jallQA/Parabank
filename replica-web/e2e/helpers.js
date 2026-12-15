'use strict';
const { expect } = require('@playwright/test');

const LEVELS = [0, 1, 2, 3];

function uniqueUsername(prefix = 'e2e') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

/** Datos sintéticos de un cliente nuevo. */
function newCustomer(overrides = {}) {
  return {
    firstName: 'Juan',
    lastName: 'Prueba',
    street: 'Av. Demo 123',
    city: 'Lima',
    state: 'LIM',
    zipCode: '15001',
    phoneNumber: '999000111',
    ssn: '000-00-0000',
    username: uniqueUsername(),
    password: 'Secreto123',
    ...overrides,
  };
}

/**
 * Espera a que la página esté lista para interactuar:
 *  - nivel ≥ 2: #rightPanel empieza oculto (visibility:hidden) y aparece con fade;
 *  - nivel ≥ 2: el banner de cookies bloquea los clics hasta aceptarlo.
 */
async function waitForPageReady(page, level) {
  await expect(page.locator('#rightPanel')).toBeVisible();
  if (level >= 2) await acceptCookiesIfShown(page);
}

async function acceptCookiesIfShown(page) {
  const banner = page.locator('#cookieBanner');
  if (await banner.count()) {
    await page.locator('#acceptCookies').click();
    await expect(banner).toHaveCount(0);
    await expect(page.locator('#cookieOverlay')).toHaveCount(0);
  }
}

/** Navega fijando el nivel de la sesión con ?uiLevel=N. */
async function gotoLevel(page, path, level) {
  const sep = path.includes('?') ? '&' : '?';
  await page.goto(`${path}${sep}uiLevel=${level}`);
  await waitForPageReady(page, level);
}

/** Nivel ≥ 1: espera a que el loader global deje de estar visible. */
async function waitForLoader(page) {
  const overlay = page.locator('#loadingOverlay');
  if (await overlay.count()) await expect(overlay).not.toHaveClass(/is-visible/);
}

/**
 * Espera a que un select de cuentas termine de cargar:
 *  - nivel ≥ 1: está disabled con "Loading accounts..." mientras carga;
 *  - nivel ≥ 2: las opciones llegan de una en una (sigue disabled hasta la última).
 */
async function waitForAccounts(page, selector, expectedCount) {
  const select = page.locator(selector);
  await expect(select).toBeEnabled();
  await expect(select.locator('option')).toHaveCount(expectedCount);
  await expect(select.locator('option').first()).not.toHaveText(/Loading/);
}

/** Registra un cliente por la UI en el nivel indicado. */
async function registerViaUi(page, level, customer = newCustomer()) {
  await gotoLevel(page, '/parabank/register.htm', level);
  const form = page.locator('#customerForm');
  await form.locator('[id="customer.firstName"]').fill(customer.firstName);
  await form.locator('[id="customer.lastName"]').fill(customer.lastName);
  await form.locator('[id="customer.address.street"]').fill(customer.street);
  await form.locator('[id="customer.address.city"]').fill(customer.city);
  await form.locator('[id="customer.address.state"]').fill(customer.state);
  await form.locator('[id="customer.address.zipCode"]').fill(customer.zipCode);
  await form.locator('[id="customer.phoneNumber"]').fill(customer.phoneNumber);
  await form.locator('[id="customer.ssn"]').fill(customer.ssn);
  await form.locator('[id="customer.username"]').fill(customer.username);
  await form.locator('[id="customer.password"]').fill(customer.password);
  await form.locator('#repeatedPassword').fill(customer.password);

  if (level >= 2) await acceptTerms(page);

  await form.locator('input[type="submit"][value="Register"]').click();
  await expect(page).toHaveTitle('ParaBank | Customer Created');
  await waitForPageReady(page, level);
  await expect(page.locator('#rightPanel h1.title')).toHaveText(`Welcome ${customer.username}`);
  return customer;
}

/** Nivel ≥ 2: abrir #termsModal, desplazar hasta el final y aceptar. */
async function acceptTerms(page) {
  await page.locator('#openTermsLink').click();
  const modal = page.locator('#termsModal');
  await expect(modal).toHaveClass(/is-open/);
  const accept = page.locator('#acceptTermsBtn');
  await expect(accept).toBeDisabled();
  await page.locator('#termsContent').evaluate((el) => {
    el.scrollTop = el.scrollHeight;
    el.dispatchEvent(new Event('scroll'));
  });
  await expect(accept).toBeEnabled();
  await accept.click();
  await expect(modal).not.toHaveClass(/is-open/);
  await expect(page.locator('#acceptTerms')).toBeChecked();
}

/** Abre una cuenta por la UI y devuelve su número. */
async function openAccountViaUi(page, level, { type = '1', expectedAccounts = 1 } = {}) {
  await gotoLevel(page, '/parabank/openaccount.htm', level);
  await waitForAccounts(page, '#fromAccountId', expectedAccounts);
  await page.locator('#type').selectOption(type);
  await page.locator('#openAccountForm input.button').click();

  let newId;
  if (level >= 1) {
    const modal = page.locator('#accountOpenedModal');
    await expect(modal).toHaveClass(/is-open/);
    newId = (await page.locator('#modalNewAccountId').textContent()).trim();
    await page.locator('#closeAccountModal').click();
    await expect(modal).not.toHaveClass(/is-open/);
  }
  await waitForLoader(page);
  await expect(page.locator('#openAccountResult')).toBeVisible();
  const inlineId = (await page.locator('#newAccountId').textContent()).trim();
  if (newId) expect(inlineId).toBe(newId);
  return inlineId;
}

module.exports = {
  LEVELS,
  uniqueUsername,
  newCustomer,
  gotoLevel,
  waitForPageReady,
  acceptCookiesIfShown,
  waitForLoader,
  waitForAccounts,
  registerViaUi,
  acceptTerms,
  openAccountViaUi,
};
