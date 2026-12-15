'use strict';
/**
 * Validación del formulario de registro (mismos mensajes que el original).
 * Las claves del body son los `name` del formulario: customer.firstName, ..., repeatedPassword.
 */

const REQUIRED = [
  ['customer.firstName', 'First name is required.'],
  ['customer.lastName', 'Last name is required.'],
  ['customer.address.street', 'Address is required.'],
  ['customer.address.city', 'City is required.'],
  ['customer.address.state', 'State is required.'],
  ['customer.address.zipCode', 'Zip Code is required.'],
  ['customer.ssn', 'Social Security Number is required.'],
  ['customer.username', 'Username is required.'],
  ['customer.password', 'Password is required.'],
  ['repeatedPassword', 'Password confirmation is required.'],
];

const TEXT_FIELDS = [
  'customer.firstName',
  'customer.lastName',
  'customer.address.street',
  'customer.address.city',
  'customer.address.state',
  'customer.address.zipCode',
  'customer.phoneNumber',
  'customer.ssn',
  'customer.username',
];

function value(body, key) {
  const v = body[key];
  if (v === undefined || v === null) return '';
  return Array.isArray(v) ? String(v[0]) : String(v);
}

/**
 * @param {object} body req.body (application/x-www-form-urlencoded)
 * @param {object} [options]
 * @param {boolean} [options.requireTerms] exige el checkbox acceptTerms (nivel ≥ 2)
 * @returns {{ values: object, errors: object, customer: object|null }}
 */
function validateRegister(body = {}, { requireTerms = false } = {}) {
  const values = {};
  for (const key of TEXT_FIELDS) values[key] = value(body, key).trim();
  values.acceptTerms = value(body, 'acceptTerms') === 'on';

  const password = value(body, 'customer.password');
  const repeated = value(body, 'repeatedPassword');

  const errors = {};
  for (const [key, message] of REQUIRED) {
    const v = key === 'customer.password' ? password : key === 'repeatedPassword' ? repeated : values[key];
    if (!v || !String(v).trim()) errors[key] = message;
  }
  if (!errors['customer.password'] && !errors.repeatedPassword && password !== repeated) {
    errors.repeatedPassword = 'Passwords did not match.';
  }
  if (requireTerms && !values.acceptTerms) {
    errors.acceptTerms = 'You must accept the Terms and Conditions.';
  }

  if (Object.keys(errors).length) return { values, errors, customer: null };

  const customer = {
    firstName: values['customer.firstName'],
    lastName: values['customer.lastName'],
    address: {
      street: values['customer.address.street'],
      city: values['customer.address.city'],
      state: values['customer.address.state'],
      zipCode: values['customer.address.zipCode'],
    },
    phoneNumber: values['customer.phoneNumber'],
    ssn: values['customer.ssn'],
    username: values['customer.username'],
    password,
  };
  return { values, errors, customer };
}

module.exports = { validateRegister };
