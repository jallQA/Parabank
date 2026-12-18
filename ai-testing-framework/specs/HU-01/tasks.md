# Tareas de implementación · HU-01

> Tareas de desarrollo para cumplir `requirements.md` (iteración 1 tras `review.md`). Las marcadas «verificar» corresponden a comportamiento que la réplica parece cumplir según la lectura de su código (ver `design.md` → Observaciones de la réplica); el resto requiere cambio.

- [ ] 1. Formulario de registro: campos, obligatoriedad y mensajes de RN-01 — _Requisitos: REQ-2, REQ-17, REQ-18_
  - [ ] 1.1 Tratar como vacío un campo con solo espacios (verificar) — _Requisitos: REQ-2_
  - [ ] 1.2 Aceptar Phone # vacío (verificar) — _Requisitos: REQ-17_
  - [ ] 1.3 Mostrar a la vez todos los mensajes de formulario, cada uno en `#<campo>.errors`; el de Username solo cuando el resto es válido (verificar) — _Requisitos: REQ-2, REQ-7_
  - [ ] 1.4 Aceptar texto libre en SSN, Zip Code y Phone # y cualquier longitud en los campos de texto (verificar) — _Requisitos: REQ-18_
- [ ] 2. Normalización de espacios: recortar campos de texto y guardar la contraseña tal cual (verificar) — _Requisitos: REQ-3_
- [ ] 3. Validación de contraseña en la pantalla — _Requisitos: REQ-4, REQ-5, REQ-19_
  - [ ] 3.1 Password ≠ Confirm (ambos con valor) → "Passwords did not match." (verificar) — _Requisitos: REQ-4_
  - [ ] 3.2 Una contraseña vacía y la otra con valor → mensaje de obligatorio y "Passwords did not match." junto a Confirm — _Requisitos: REQ-19_
  - [ ] 3.3 Mínimo de 4 caracteres sin contar espacios alrededor, con mensaje en `#customer.password.errors` — _Requisitos: REQ-5_
- [ ] 4. Unicidad del Username — _Requisitos: REQ-6, REQ-7, REQ-15_
  - [ ] 4.1 En la API, comparar sin distinguir mayúsculas y sin espacios alrededor (RN-04 completa) para ambos canales — _Requisitos: REQ-6, REQ-15_
  - [ ] 4.2 En la pantalla, consultar la unicidad solo cuando el formulario no tiene otros errores (verificar) — _Requisitos: REQ-7_
- [ ] 5. Ante cualquier error, volver a mostrar los textos ingresados (admite el valor recortado) y vaciar Password y Confirm (verificar) — _Requisitos: REQ-8_
- [ ] 6. Alta de cliente — _Requisitos: REQ-1, REQ-9, REQ-10_
  - [ ] 6.1 Crear la cuenta CHECKING con $515.50 y sin movimientos (verificar) — _Requisitos: REQ-9_
  - [ ] 6.2 Permitir SSN repetido (verificar) — _Requisitos: REQ-10_
  - [ ] 6.3 Iniciar la sesión y mostrar "Welcome {Username}", el mensaje de éxito, "Welcome {First Name} {Last Name}" y "Account Services" (verificar) — _Requisitos: REQ-1_
- [ ] 7. Con sesión iniciada, `GET /parabank/register.htm` muestra la página sin el formulario — _Requisitos: REQ-11_
- [ ] 8. Escapar en pantalla y parametrizar en BD los valores de texto (HTML / SQL) (verificar) — _Requisitos: REQ-13_
- [ ] 9. API `POST /parabank/services/bank/customers` — _Requisitos: REQ-14, REQ-15, REQ-16, REQ-20_
  - [ ] 9.1 `201` con el cliente creado, sin contraseña en la respuesta (verificar) — _Requisitos: REQ-14_
  - [ ] 9.2 `409` si el Username existe según RN-04 completa (ver 4.1) — _Requisitos: REQ-15_
  - [ ] 9.3 `400` si falta un campo obligatorio (verificar) — _Requisitos: REQ-16_
  - [ ] 9.4 No exigir el mínimo de contraseña en la API (verificar) — _Requisitos: REQ-20_
- [ ] 10. Verificar de extremo a extremo que las credenciales creadas permiten ingresar (depende de HU-02) — _Requisitos: REQ-12_
- [ ] 11. Fijar en `requirements.md` el texto del mensaje de contraseña corta tras la primera ejecución (Q15) — _Requisitos: REQ-5_
