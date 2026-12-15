'use strict';
const { test, expect } = require('@playwright/test');
const { LEVELS, newCustomer, gotoLevel, registerViaUi, acceptTerms } = require('./helpers');

for (const level of LEVELS) {
  test.describe(`Register · uiLevel=${level}`, () => {
    test('registra un cliente nuevo y deja la sesión iniciada', async ({ page }) => {
      const customer = await registerViaUi(page, level);
      await expect(page.locator('#rightPanel')).toContainText('Your account was created successfully. You are now logged in.');
      await expect(page.locator('#leftPanel')).toContainText(`Welcome ${customer.firstName} ${customer.lastName}`);
      await expect(page.locator('#leftPanel a[href$="openaccount.htm"]')).toBeVisible();
    });

    test('muestra los errores de validación en sus spans', async ({ page }) => {
      await gotoLevel(page, '/parabank/register.htm', level);
      await page.locator('#customerForm input[type="submit"]').click();
      await expect(page).toHaveTitle('ParaBank | Register for Free Online Account Access');

      const error = (field) => page.locator(`[id="${field}.errors"]`);
      await expect(error('customer.firstName')).toHaveText('First name is required.');
      await expect(error('customer.address.zipCode')).toHaveText('Zip Code is required.');
      await expect(error('customer.ssn')).toHaveText('Social Security Number is required.');
      await expect(error('repeatedPassword')).toHaveText('Password confirmation is required.');
      await expect(error('customer.phoneNumber')).toHaveCount(0); // opcional

      if (level >= 2) {
        await expect(error('acceptTerms')).toHaveText('You must accept the Terms and Conditions.');
      } else {
        await expect(page.locator('#acceptTerms')).toHaveCount(0);
      }
    });

    test('contraseñas distintas y username duplicado', async ({ page }) => {
      const c = newCustomer({ username: 'john' }); // john existe en los datos semilla
      await gotoLevel(page, '/parabank/register.htm', level);
      const fill = async (id, value) => page.locator(`[id="${id}"]`).fill(value);
      await fill('customer.firstName', c.firstName);
      await fill('customer.lastName', c.lastName);
      await fill('customer.address.street', c.street);
      await fill('customer.address.city', c.city);
      await fill('customer.address.state', c.state);
      await fill('customer.address.zipCode', c.zipCode);
      await fill('customer.ssn', c.ssn);
      await fill('customer.username', c.username);
      await fill('customer.password', 'uno');
      await fill('repeatedPassword', 'dos');
      if (level >= 2) await acceptTerms(page);
      await page.locator('#customerForm input[type="submit"]').click();
      await expect(page.locator('[id="repeatedPassword.errors"]')).toHaveText('Passwords did not match.');
      // Los valores se conservan, salvo las contraseñas
      await expect(page.locator('[id="customer.firstName"]')).toHaveValue(c.firstName);
      await expect(page.locator('[id="customer.password"]')).toHaveValue('');

      await fill('customer.password', c.password);
      await fill('repeatedPassword', c.password);
      if (level >= 2) {
        // La aceptación de términos se conserva tras el re-render
        await expect(page.locator('#acceptTerms')).toBeChecked();
      }
      await page.locator('#customerForm input[type="submit"]').click();
      await expect(page.locator('[id="customer.username.errors"]')).toHaveText('This username already exists.');
    });
  });
}
