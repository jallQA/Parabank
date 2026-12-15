'use strict';
const { createTestApp, client, newCustomer } = require('./helpers');

describe('POST /transfer', () => {
  let api;

  beforeAll(() => {
    const { app } = createTestApp();
    api = client(app);
  });

  /** Cliente nuevo con CHECKING 415.50 y SAVINGS 100.00 (escenario del original). */
  async function setup() {
    const customer = (await api.post('/customers').send(newCustomer())).body;
    const [checking] = (await api.get(`/customers/${customer.id}/accounts`)).body;
    const savings = (await api.post(`/createAccount?customerId=${customer.id}&newAccountType=1&fromAccountId=${checking.id}`)).body;
    return { customer, checking, savings };
  }

  const balances = async (customerId) =>
    (await api.get(`/customers/${customerId}/accounts`)).body.map((a) => a.balance);

  test('transfer 50: 415.50 → 365.50 y 100.00 → 150.00, con texto de respuesta', async () => {
    const { customer, checking, savings } = await setup();
    expect(await balances(customer.id)).toEqual([415.5, 100]);

    const res = await api.post(`/transfer?fromAccountId=${checking.id}&toAccountId=${savings.id}&amount=50`);
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/text\/plain/);
    expect(res.text).toBe(`Successfully transferred $50.00 from account #${checking.id} to account #${savings.id}`);

    expect(await balances(customer.id)).toEqual([365.5, 150]);

    const debit = (await api.get(`/accounts/${checking.id}/transactions`)).body.at(-1);
    const credit = (await api.get(`/accounts/${savings.id}/transactions`)).body.at(-1);
    expect(debit).toMatchObject({ type: 'Debit', amount: 50, description: 'Funds Transfer Sent' });
    expect(credit).toMatchObject({ type: 'Credit', amount: 50, description: 'Funds Transfer Received' });
  });

  test.each([
    ['vacío', ''],
    ['no numérico', 'abc'],
    ['cero', '0'],
    ['negativo', '-5'],
    ['más de 2 decimales', '1.234'],
  ])('amount inválido (%s) → 400', async (_label, amount) => {
    const { checking, savings } = await setup();
    const res = await api.post(`/transfer?fromAccountId=${checking.id}&toAccountId=${savings.id}&amount=${encodeURIComponent(amount)}`);
    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/amount/i);
  });

  test('cuenta inexistente → 404', async () => {
    const { checking } = await setup();
    const res = await api.post(`/transfer?fromAccountId=${checking.id}&toAccountId=999999&amount=10`);
    expect(res.status).toBe(404);
  });

  test('origen = destino: se registran ambas transacciones y el saldo no cambia', async () => {
    const { customer, checking } = await setup();
    const res = await api.post(`/transfer?fromAccountId=${checking.id}&toAccountId=${checking.id}&amount=25.25`);
    expect(res.status).toBe(200);
    expect(await balances(customer.id)).toEqual([415.5, 100]);
    const txs = (await api.get(`/accounts/${checking.id}/transactions`)).body;
    expect(txs.slice(-2).map((t) => [t.type, t.amount])).toEqual([['Debit', 25.25], ['Credit', 25.25]]);
  });

  test('sin control de sobregiro por defecto: el saldo puede quedar negativo', async () => {
    const { customer, checking, savings } = await setup();
    const res = await api.post(`/transfer?fromAccountId=${checking.id}&toAccountId=${savings.id}&amount=1000`);
    expect(res.status).toBe(200);
    expect(await balances(customer.id)).toEqual([-584.5, 1100]);
  });

  test('ALLOW_OVERDRAFT=false rechaza saldo insuficiente', async () => {
    const { app } = createTestApp({ allowOverdraft: false });
    const strict = client(app);
    const customer = (await strict.post('/customers').send(newCustomer())).body;
    const [checking] = (await strict.get(`/customers/${customer.id}/accounts`)).body;
    const res = await strict.post(`/transfer?fromAccountId=${checking.id}&toAccountId=12345&amount=600`);
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: 'Insufficient funds' });
  });
});
