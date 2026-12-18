# language: es
# Flujo de negocio: registro · HU-01 (Jira APQ-11). Casos «Automatizar» de nivel UI/E2E web de
# ai-testing-framework/testcases/HU-01/automation.md (alternativa B, decisión del QA del 17/12/2026).
# Ambiente: réplica local (--env dev). Datos sintéticos; {ts} = sufijo único por escenario.
# En las tablas, (vacío) es un campo vacío y "  texto  " conserva los espacios.
@registro @web
Característica: Registro de cliente en la banca digital

  @HU-01 @TC-HU01-CA01-01 @smoke @regresion
  Escenario: Registro exitoso con todos los campos válidos inicia la sesión
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | hu01_ca01_01_{ts} |
    Entonces veo el título "Welcome hu01_ca01_01_{ts}"
    Y veo el mensaje "Your account was created successfully. You are now logged in."
    Y el panel lateral muestra "Welcome Ana Prueba"
    Y el panel lateral muestra el menú "Account Services"
    Y el panel lateral no muestra el formulario de login
    Y el cliente "hu01_ca01_01_{ts}" con la contraseña "Clave123" quedó creado

  @HU-01 @TC-HU01-CA04-01 @smoke @regresion
  Escenario: First Name vacío muestra "First name is required."
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | First Name | (vacío)           |
      | Username   | hu01_ca04_01_{ts} |
    Entonces veo el mensaje de error "First name is required." junto a "First Name"
    Y sigo en la página de registro
    Y los campos de texto conservan lo ingresado y las contraseñas aparecen vacías
    Y el cliente "hu01_ca04_01_{ts}" con la contraseña "Clave123" no quedó creado

  @HU-01 @TC-HU01-CA04-15 @regresion
  Escenario: Username vacío muestra "Username is required."
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | (vacío) |
    Entonces veo el mensaje de error "Username is required." junto a "Username"
    Y sigo en la página de registro
    Y no aparece el título de bienvenida

  @HU-01 @TC-HU01-CA04-17 @regresion
  Escenario: Password y Confirm vacíos muestran solo sus mensajes de obligatorio (fila 1)
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | hu01_ca04_17_{ts} |
      | Password | (vacío)           |
      | Confirm  | (vacío)           |
    Entonces veo solo el mensaje de error "Password is required." junto a "Password"
    Y veo solo el mensaje de error "Password confirmation is required." junto a "Confirm"
    Y no veo el mensaje "Passwords did not match."
    Y no aparece el título de bienvenida

  @HU-01 @TC-HU01-CA04-19 @regresion
  Escenario: Password vacío con Confirm completado muestra dos mensajes (fila 2)
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | hu01_ca04_19_{ts} |
      | Password | (vacío)           |
      | Confirm  | Clave123          |
    Entonces veo solo el mensaje de error "Password is required." junto a "Password"
    Y veo el mensaje de error "Passwords did not match." junto a "Confirm"
    Y no veo el mensaje "Password confirmation is required."
    Y no aparece el título de bienvenida

  @HU-01 @TC-HU01-CA04-20 @regresion
  Escenario: Confirm vacío con Password completado muestra dos mensajes (fila 4)
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | hu01_ca04_20_{ts} |
      | Password | Clave123          |
      | Confirm  | (vacío)           |
    Entonces veo el mensaje de error "Password confirmation is required." junto a "Confirm"
    Y veo el mensaje de error "Passwords did not match." junto a "Confirm"
    Y no veo mensajes de error junto a "Password"
    Y el cliente "hu01_ca04_20_{ts}" con la contraseña "Clave123" no quedó creado

  @HU-01 @TC-HU01-CA05-01 @regresion
  Escenario: Formulario vacío muestra a la vez los 10 mensajes de obligatorio
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando presiono "Register" sin completar ningún campo
    Entonces veo cada mensaje de error junto a su campo:
      | First Name | First name is required.             |
      | Last Name  | Last name is required.              |
      | Address    | Address is required.                |
      | City       | City is required.                   |
      | State      | State is required.                  |
      | Zip Code   | Zip Code is required.               |
      | SSN        | Social Security Number is required. |
      | Username   | Username is required.               |
      | Password   | Password is required.               |
      | Confirm    | Password confirmation is required.  |
    Y no veo el mensaje "Passwords did not match."
    Y no aparece el título de bienvenida

  @HU-01 @TC-HU01-CA06-01 @regresion
  Escenario: Contraseñas distintas muestran "Passwords did not match." (fila 7)
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | hu01_ca06_01_{ts} |
      | Password | Clave123          |
      | Confirm  | Clave124          |
    Entonces veo el mensaje de error "Passwords did not match." junto a "Confirm"
    Y no veo mensajes de error junto a "Password"
    Y los campos de texto conservan lo ingresado y las contraseñas aparecen vacías
    Y el cliente "hu01_ca06_01_{ts}" con la contraseña "Clave123" no quedó creado

  @HU-01 @TC-HU01-CA10-01 @regresion
  Escenario: Contraseña "abc" se rechaza: 3 caracteres, justo debajo del mínimo
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | hu01_ca10_01_{ts} |
      | Password | abc               |
      | Confirm  | abc               |
    Entonces veo un mensaje de error no vacío junto a "Password"
    Y no veo el mensaje "Password is required."
    Y no veo el mensaje "Password confirmation is required."
    Y no veo el mensaje "Passwords did not match."
    Y sigo en la página de registro
    Y el cliente "hu01_ca10_01_{ts}" con la contraseña "abc" no quedó creado
    Y los campos de texto conservan lo ingresado y las contraseñas aparecen vacías

  @HU-01 @regresion
  Esquema del escenario: Contraseña "<password>" se acepta: <motivo>
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | <username> |
      | Password | <password> |
      | Confirm  | <password> |
    Entonces veo el título "Welcome <username>"
    Y veo el mensaje "Your account was created successfully. You are now logged in."

    @TC-HU01-CA10-02
    Ejemplos:
      | password | motivo                   | username          |
      | abcd     | 4 caracteres, el mínimo  | hu01_ca10_02_{ts} |

    @TC-HU01-CA10-03
    Ejemplos:
      | password | motivo                                | username          |
      | abcde    | 5 caracteres, justo sobre el mínimo   | hu01_ca10_03_{ts} |

  @HU-01 @TC-HU01-CA07-01 @regresion
  Escenario: Username ya registrado (igual) muestra "This username already exists." y conserva los 9 campos de texto con las contraseñas vacías
    Dado que existe un cliente con el Username "hu01_ca07_01_{ts}" y la contraseña "Previa123" creado por API
    Y que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | hu01_ca07_01_{ts}      |
      | Password | Intento456             |
      | Confirm  | Intento456             |
      | Address  | " Calle Ficticia 123 " |
      | City     | "  Lima  "             |
      | Phone #  | " 999000111 "          |
    Entonces veo el mensaje de error "This username already exists." junto a "Username"
    Y el panel lateral muestra el formulario de login
    Y los campos de texto conservan lo ingresado y las contraseñas aparecen vacías
    Y el cliente "hu01_ca07_01_{ts}" con la contraseña "Intento456" no quedó creado

  @HU-01 @TC-HU01-CA07-02 @regresion
  Escenario: Username ya registrado (solo difiere en mayúsculas) muestra "This username already exists."
    Dado que existe un cliente con el Username "hu01_ca07_02_{ts}" y la contraseña "Previa123" creado por API
    Y que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | HU01_CA07_02_{ts} |
      | Password | Intento456        |
      | Confirm  | Intento456        |
    Entonces veo el mensaje de error "This username already exists." junto a "Username"
    Y el panel lateral muestra el formulario de login
    Y el cliente "HU01_CA07_02_{ts}" con la contraseña "Intento456" no quedó creado

  @HU-01 @TC-HU01-CA11-01 @regresion
  Escenario: Username repetido con Confirm distinto (RN-03): no aparece el mensaje de Username
    Dado que existe un cliente con el Username "hu01_ca11_01_{ts}" y la contraseña "Previa123" creado por API
    Y que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | Username | hu01_ca11_01_{ts} |
      | Password | Intento456        |
      | Confirm  | Intento457        |
    Entonces veo el mensaje de error "Passwords did not match." junto a "Confirm"
    Y no veo el mensaje "This username already exists."
    Y el panel lateral muestra el formulario de login
    Y el cliente "hu01_ca11_01_{ts}" con la contraseña "Intento456" no quedó creado
    Y los campos de texto conservan lo ingresado y las contraseñas aparecen vacías

  @HU-01 @TC-HU01-CA02-01 @smoke @regresion
  Escenario: La cuenta inicial es una única CHECKING con $515.50 y sin movimientos
    Dado que me registré con el Username "hu01_ca02_01_{ts}" y la contraseña "Clave123"
    Cuando abro "Accounts Overview"
    Entonces veo una única cuenta con Balance "$515.50", Available Amount "$515.50" y Total "$515.50"
    Cuando abro la cuenta listada
    Entonces el tipo de cuenta es "CHECKING"
    Y la actividad muestra "No transactions found."

  @HU-01 @TC-HU01-CA13-01 @regresion
  Escenario: Tras registrarme, la página de registro no muestra el formulario (SinSesión → ConSesión)
    Dado que me registré con el Username "hu01_ca13_01_{ts}" y la contraseña "Clave123"
    Cuando abro la página de registro
    Entonces no se muestra el formulario de registro

  @HU-01 @TC-HU01-CA09-01 @regresion
  Escenario: Las credenciales del registro permiten ingresar después de cerrar sesión
    Dado que me registré con el Username "hu01_ca09_01_{ts}" y la contraseña "Clave123" y cerré sesión
    Cuando inicio sesión con el Username "hu01_ca09_01_{ts}" y la contraseña "Clave123"
    Entonces ingreso a "Accounts Overview"
    Cuando abro la cuenta listada
    Entonces el tipo de cuenta es "CHECKING"

  @HU-01 @TC-HU01-CA17-01 @seguridad @regresion
  Escenario: First Name con inyección HTML se guarda y muestra como texto
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | First Name | <script>alert(1)</script> |
      | Username   | hu01_ca17_01_{ts}         |
    Entonces veo el título "Welcome hu01_ca17_01_{ts}"
    Y el panel lateral muestra "Welcome <script>alert(1)</script> Prueba"
    Y no se abre ningún diálogo del navegador

  @HU-01 @TC-HU01-CA17-09 @seguridad @regresion
  Escenario: First Name con inyección SQL se guarda y muestra como texto y no altera la base de datos
    Dado que estoy en la página de registro sin sesión iniciada
    Cuando me registro con datos válidos y:
      | First Name | Robert'); DROP TABLE users;-- |
      | Username   | hu01_ca17_09_{ts}_a           |
    Entonces el panel lateral muestra "Welcome Robert'); DROP TABLE users;-- Prueba"
    Y no se abre ningún diálogo del navegador
    Cuando cierro sesión con "Log Out"
    Y abro la página de registro
    Y me registro con datos válidos y:
      | Username | hu01_ca17_09_{ts}_b |
    Entonces veo el título "Welcome hu01_ca17_09_{ts}_b"
    Y veo el mensaje "Your account was created successfully. You are now logged in."
    Y el login por API con el Username "hu01_ca17_09_{ts}_a" y la contraseña "Clave123" responde 200
