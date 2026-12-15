'use strict';
const { createTestApp, client, newCustomer } = require('./helpers');

describe('Restauración de datos (seed.js, /initializeDB, /cleanDB)', () => {
  let api;

  beforeEach(() => {
    const { app } = createTestApp();
    api = client(app);
  });

  test('la BD nueva arranca con john (12212) y sus cuentas 12345 / 12346', async () => {
    const john = await api.get('/customers/12212');
    expect(john.status).toBe(200);
    expect(john.body).toMatchObject({ firstName: 'John', lastName: 'Smith', ssn: '622-11-9999' });

    const accounts = (await api.get('/customers/12212/accounts')).body;
    expect(accounts).toEqual([
      { id: 12345, customerId: 12212, type: 'CHECKING', balance: 1000 },
      { id: 12346, customerId: 12212, type: 'SAVINGS', balance: 500 },
    ]);

    const login = await api.post('/login').send({ username: 'john', password: 'demo' });
    expect(login.status).toBe(200);
  });

  test('las primeras transacciones empiezan en 14476', async () => {
    await api.post('/transfer?fromAccountId=12345&toAccountId=12346&amount=1');
    const txs = (await api.get('/accounts/12345/transactions')).body;
    expect(txs[0].id).toBe(14476);
  });

  test('/initializeDB deshace los cambios y reinicia los ids', async () => {
    const created = (await api.post('/customers').send(newCustomer())).body;
    expect(created.id).toBe(12213);
    await api.post('/transfer?fromAccountId=12345&toAccountId=12346&amount=200');

    const res = await api.post('/initializeDB');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'Database initialized', counts: { customers: 1, accounts: 2, transactions: 0, uiSettings: 0 } });

    expect((await api.get(`/customers/${created.id}`)).status).toBe(404);
    expect((await api.get('/customers/12212/accounts')).body.map((a) => a.balance)).toEqual([1000, 500]);
    // El siguiente cliente vuelve a ser 12213
    expect((await api.post('/customers').send(newCustomer())).body.id).toBe(12213);
  });

  test('/initializeDB conserva ui_settings salvo ?uiSettings=true', async () => {
    await api.put('/uiSettings').send({ settings: { level: '2', failureRate: '0' } });
    await api.post('/initializeDB');
    expect((await api.get('/uiSettings')).body.settings).toEqual({ failureRate: '0', level: '2' });

    await api.post('/initializeDB?uiSettings=true');
    expect((await api.get('/uiSettings')).body.settings).toEqual({});
  });

  test('/cleanDB vacía todo y el próximo cliente es 12212', async () => {
    const res = await api.post('/cleanDB');
    expect(res.status).toBe(200);
    expect(res.body.counts).toMatchObject({ customers: 0, accounts: 0, transactions: 0 });
    expect((await api.get('/customers/12212')).status).toBe(404);

    const created = (await api.post('/customers').send(newCustomer())).body;
    expect(created.id).toBe(12212);
    const [account] = (await api.get(`/customers/${created.id}/accounts`)).body;
    expect(account.id).toBe(12345);
  });

  test('PUT /uiSettings rechaza claves desconocidas', async () => {
    const res = await api.put('/uiSettings').send({ settings: { hacker: '1' } });
    expect(res.status).toBe(400);
  });
});
