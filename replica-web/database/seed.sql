-- Datos iniciales de la réplica.
-- Lo ejecuta database/seed.js dentro de una transacción, después de vaciar las tablas.
-- {{JOHN_PASSWORD_HASH}} se sustituye en tiempo de ejecución por el hash bcrypt de "demo".

-- Ids parecidos al original: clientes desde 12212, cuentas desde 12345, transacciones desde 14476.
-- (sqlite_sequence guarda el último id usado, por eso se resta 1.)
DELETE FROM sqlite_sequence WHERE name IN ('customers', 'accounts', 'transactions');
INSERT INTO sqlite_sequence (name, seq) VALUES
  ('customers',    12211),
  ('accounts',     12344),
  ('transactions', 14475);

-- Cliente demo: john / demo  → id 12212
INSERT INTO customers (first_name, last_name, street, city, state, zip_code, phone_number, ssn, username, password_hash)
VALUES ('John', 'Smith', '1431 Main St', 'Beverly Hills', 'CA', '90210', '310-447-4121', '622-11-9999', 'john', '{{JOHN_PASSWORD_HASH}}');

-- Cuentas de John: CHECKING 1000.00 (id 12345) y SAVINGS 500.00 (id 12346)
INSERT INTO accounts (customer_id, type, balance_cents)
SELECT id, 'CHECKING', 100000 FROM customers WHERE username = 'john';

INSERT INTO accounts (customer_id, type, balance_cents)
SELECT id, 'SAVINGS', 50000 FROM customers WHERE username = 'john';
