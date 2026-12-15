'use strict';
const request = require('supertest');
const { BASE, createTestApp, client, newCustomer } = require('./helpers');

describe('POST /customers (registro)', () => {
  let app;
  let api;

  beforeAll(() => {
    ({ app } = createTestApp());
    api = client(app);
  });

  test('registra el cliente y crea una cuenta CHECKING con 515.50', async () => {
    const data = newCustomer();
    const res = await api.post('/customers').send(data);

    expect(res.status).toBe(201);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.body).toEqual({
      id: expect.any(Number),
      firstName: 'Juan',
      lastName: 'Prueba',
      address: { street: 'Av. Demo 123', city: 'Lima', state: 'LIM', zipCode: '15001' },
      phoneNumber: '999000111',
      ssn: '000-00-0000',
    });
    expect(res.body).not.toHaveProperty('username');
    expect(res.body).not.toHaveProperty('password');

    const accounts = await api.get(`/customers/${res.body.id}/accounts`);
    expect(accounts.status).toBe(200);
    expect(accounts.body).toHaveLength(1);
    expect(accounts.body[0]).toMatchObject({ customerId: res.body.id, type: 'CHECKING', balance: 515.5 });
    // Se serializa con 2 decimales, como el original
    expect(accounts.text).toContain('"balance":515.50');

    // Sin transacción asociada
    const txs = await api.get(`/accounts/${accounts.body[0].id}/transactions`);
    expect(txs.status).toBe(200);
    expect(txs.body).toEqual([]);
  });

  test('username duplicado → 409', async () => {
    const data = newCustomer();
    expect((await api.post('/customers').send(data)).status).toBe(201);

    const res = await api.post('/customers').send({ ...data, firstName: 'Otro' });
    expect(res.status).toBe(409);
    expect(res.body).toEqual({ message: 'This username already exists.' });
  });

  test('el usuario semilla "john" ya existe → 409', async () => {
    const res = await api.post('/customers').send(newCustomer({ username: 'john' }));
    expect(res.status).toBe(409);
  });

  test('faltan campos obligatorios → 400', async () => {
    const res = await api.post('/customers').send({ firstName: 'Solo' });
    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Missing required fields/);
  });

  test('login con las credenciales registradas → 200 Customer; incorrectas → 401', async () => {
    const data = newCustomer();
    const created = await api.post('/customers').send(data);

    const ok = await api.post('/login').send({ username: data.username, password: data.password });
    expect(ok.status).toBe(200);
    expect(ok.body.id).toBe(created.body.id);

    const bad = await api.post('/login').send({ username: data.username, password: 'incorrecta' });
    expect(bad.status).toBe(401);
    expect(bad.body).toEqual({ message: 'The username and password could not be verified.' });
  });

  test('sin X-Internal-Key → 401', async () => {
    const res = await request(app).get(`${BASE}/customers/12212`);
    expect(res.status).toBe(401);
  });

  test('ALLOW_PUBLIC_API=true en development permite llamar sin X-Internal-Key', async () => {
    const { app: publicApp } = createTestApp({ nodeEnv: 'development', allowPublicApi: true });
    const res = await request(publicApp).get(`${BASE}/customers/12212`);
    expect(res.status).toBe(200);
    expect(res.body.firstName).toBe('John');
  });
});
