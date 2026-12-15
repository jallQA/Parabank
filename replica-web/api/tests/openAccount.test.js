'use strict';
const { createTestApp, client, newCustomer } = require('./helpers');

describe('POST /createAccount', () => {
  let api;

  beforeAll(() => {
    const { app } = createTestApp();
    api = client(app);
  });

  async function registerCustomer() {
    const customer = (await api.post('/customers').send(newCustomer())).body;
    const [checking] = (await api.get(`/customers/${customer.id}/accounts`)).body;
    return { customer, checking };
  }

  test('abre una SAVINGS con 100.00: origen 515.50 → 415.50 y crea 2 transacciones', async () => {
    const { customer, checking } = await registerCustomer();

    const res = await api.post(`/createAccount?customerId=${customer.id}&newAccountType=1&fromAccountId=${checking.id}`);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: expect.any(Number), customerId: customer.id, type: 'SAVINGS', balance: 100 });
    expect(res.text).toContain('"balance":100.00');
    const newId = res.body.id;
    expect(newId).toBeGreaterThan(checking.id);

    const accounts = (await api.get(`/customers/${customer.id}/accounts`)).body;
    expect(accounts.map((a) => [a.id, a.balance])).toEqual([
      [checking.id, 415.5],
      [newId, 100],
    ]);

    const debit = (await api.get(`/accounts/${checking.id}/transactions`)).body;
    const credit = (await api.get(`/accounts/${newId}/transactions`)).body;
    expect(debit).toEqual([
      { id: expect.any(Number), accountId: checking.id, type: 'Debit', date: expect.any(Number), amount: 100, description: 'Funds Transfer Sent' },
    ]);
    expect(credit).toEqual([
      { id: expect.any(Number), accountId: newId, type: 'Credit', date: expect.any(Number), amount: 100, description: 'Funds Transfer Received' },
    ]);
    // Fecha del día a medianoche UTC
    expect(debit[0].date % 86400000).toBe(0);
    expect(credit[0].date).toBe(debit[0].date);
  });

  test('newAccountType 0 crea CHECKING', async () => {
    const { customer, checking } = await registerCustomer();
    const res = await api.post(`/createAccount?customerId=${customer.id}&newAccountType=0&fromAccountId=${checking.id}`);
    expect(res.status).toBe(200);
    expect(res.body.type).toBe('CHECKING');
  });

  test('fromAccountId de otro cliente → 400', async () => {
    const a = await registerCustomer();
    const b = await registerCustomer();
    const res = await api.post(`/createAccount?customerId=${a.customer.id}&newAccountType=1&fromAccountId=${b.checking.id}`);
    expect(res.status).toBe(400);
  });

  test('saldo menor a 100.00 → 400 Insufficient funds', async () => {
    const { customer, checking } = await registerCustomer();
    // Deja la cuenta en 15.50 con una transferencia de 500 a una cuenta del seed
    await api.post(`/transfer?fromAccountId=${checking.id}&toAccountId=12345&amount=500`);
    const res = await api.post(`/createAccount?customerId=${customer.id}&newAccountType=1&fromAccountId=${checking.id}`);
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: 'Insufficient funds' });
  });

  test('parámetros inválidos → 400', async () => {
    expect((await api.post('/createAccount?customerId=abc&newAccountType=1&fromAccountId=1')).status).toBe(400);
    expect((await api.post('/createAccount?customerId=12212&newAccountType=7&fromAccountId=12345')).status).toBe(400);
    expect((await api.post('/createAccount?customerId=12212&newAccountType=1')).status).toBe(400);
  });

  test('cliente inexistente → 404', async () => {
    const res = await api.post('/createAccount?customerId=999999&newAccountType=1&fromAccountId=12345');
    expect(res.status).toBe(404);
  });
});
