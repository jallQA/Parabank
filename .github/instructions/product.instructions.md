---
applyTo: "ai-testing-framework/**"
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Producto: ParaBank · agentes de QA (base AGENTQE / AIQE)

## Propósito
Asistir al equipo de calidad en el análisis temprano de Historias de Usuario (HU) de **ParaBank** (banco demo de Parasoft): detectar ambigüedades, proponer criterios de aceptación, generar preguntas para el PO, producir una especificación revisada, el plan de pruebas, los casos y su automatización. Problema del caso: la ejecución es 100 % manual y la regresión toma 4 días; el objetivo es reducir el tiempo de diseño, generación y ejecución de casos.

## Principios
1. **Shift-left**: los defectos de requisitos se detectan antes de desarrollar.
2. **Ahorro de tokens**: siempre consultar `ai-testing-framework/history/` antes de analizar (ver `token-policy.md`).
3. **Trazabilidad**: HU → CA → caso (`TC-HUxx-CAyy-nn`) → escenario automatizado (tags) → resultado (Allure / Jira).
4. **Humano en el bucle**: el agente propone; el equipo decide y aprueba.
5. **Solo datos sintéticos**: nunca datos reales de clientes ni secretos.

## Usuarios
QA (Jean Claude Ezquerra Ferruzo, Javier Loarte Leiva) operan el flujo y aprueban; el PO (rol simulado por el equipo) responde preguntas.

## Dominio
- Sistema bajo prueba: ParaBank, **web + API**. Ambientes: réplica local (`replica-web/`, `http://localhost:8080/parabank`, nivel de UI 0) y sitio público de pruebas `https://parabank.parasoft.com/parabank/`. Móvil: a futuro (sin app todavía).
- Roles: **cliente nuevo** y **cliente registrado** (administrador fuera de alcance).
- Las HU se redactaron observando la réplica con nivel de UI 0 (igual que el sitio original: sin modales, cookies, latencia ni errores intermitentes) el 17/12/2026, recorriendo los cuatro flujos con casos positivos y negativos.
- Flujos críticos y HU (fuente: Jira, proyecto APQ, títulos «Parabank: HU-XX · …»):
  | Flujo (tag) | HU | Jira | Rol |
  |---|---|---|---|
  | `registro` | HU-01 Registro de cliente en la banca digital | APQ-11 | Cliente nuevo |
  | `autenticacion` | HU-02 Inicio y cierre de sesión (habilitador) | APQ-299 | Cliente registrado |
  | `cuentas` | HU-03 Apertura de una nueva cuenta | APQ-300 | Cliente registrado |
  | `transferencias` | HU-04 Transferencia entre mis cuentas (mismo banco) | APQ-301 | Cliente registrado |
- Fuera de alcance: pago de facturas, préstamos, búsqueda de transacciones, actualización de datos, recuperación de credenciales, rol administrador y la capa de dificultad de UI (niveles 1 a 3 de la réplica).

## Glosario
- **RN-xx**: regla de negocio · **CA-xx**: criterio de aceptación (Dado/Cuando/Entonces) · **P-xx**: pregunta abierta (no genera casos hasta que se decida la regla).
- Textos de la app: en inglés, tal cual en pantalla y entre comillas. Montos: formato `$1,234.56`.
- Usuario demo con la BD restaurada: `john` (John Smith), cuentas `12345` CHECKING $1,000.00 y `12346` SAVINGS $500.00. Antes de cada ejecución se restaura la data semilla (botón **Reset DB** de Admin).
