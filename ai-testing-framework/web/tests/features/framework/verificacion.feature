# language: es
# Verificación del framework (no es un caso de HU): confirma que bddgen, Playwright, el ambiente (BASE_URL)
# y la evidencia de Allure (captura por acción y por paso + video) funcionan. No inicia sesión.
# Se ejecuta con: npm run test:framework
@framework @web
Característica: Verificación del framework web

  Escenario: La página de inicio de ParaBank muestra el formulario de ingreso
    Dado que abro la página de inicio de ParaBank
    Entonces veo el formulario de ingreso de clientes

  Escenario: La evidencia registra cada acción sobre el formulario de ingreso
    Dado que abro la página de inicio de ParaBank
    Cuando escribo el usuario "usuario-sintetico" en el formulario de ingreso
    Entonces el campo de usuario muestra "usuario-sintetico"
