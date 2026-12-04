# Contexto del proyecto final (lo lee Claude en cada sesión)

## Caso

- Sistema bajo prueba: **ParaBank** (banco demo de Parasoft) · tipo **web + API** · ambiente de pruebas público: https://parabank.parasoft.com/parabank/ (sin autorización requerida)
  - Usuarios: **cliente nuevo** y **cliente registrado** (confirmado por el equipo el 03/12/2026; administrador queda fuera)
- Problema de calidad: la ejecución de casos de prueba es **100 % manual** y la **regresión toma 4 días**; no existe automatización ni se usa IA en el proceso.
- Valor esperado: reducir el tiempo de diseño, generación y ejecución de casos de prueba.
- Flujos críticos (3):
  1. Registro en canales digitales (registro de cliente en banca digital)
  2. Apertura / creación de cuentas
  3. Transacciones bancarias: **transferencias entre cuentas del mismo banco** (confirmado por el equipo el 03/12/2026; pagos de facturas y préstamos quedan fuera)
- Agente IA previsto: generador de casos · automatizador de casos · analizador de defectos · evaluador de requerimientos. IA en la nube (Claude/Gemini).
- Modalidad: **grupo de 2** · Integrantes: Jean Claude Ezquerra Ferruzo, Javier Loarte Leiva

## Restricciones

- Horas por semana: **32 h del equipo completo** (16 h c/u; confirmado por el equipo el 03/12/2026; fuente: `docs/asesoria1/caso/Plan_Estimacion_QA.xlsx`, hoja «PERT proyecto», B31)
- Ventana de planificación: **6 semanas, del 07/12/2026 al 15/01/2027** = 30 días laborables (Excel B32 = 6; decidido por el equipo el 03/12/2026, en lugar de recortar alcance). Empieza después de E1 (04/12).
- Estimación vigente (hoja «PERT proyecto», con performance incluida el 03/12/2026):
  - Total esperado PERT E = 159,58 h · σ = √Σσ² = 6,75 h · E + 2σ = 173,08 h
  - Capacidad: 32 h × 6 sem = 192 h → **alcanza** (192 ≥ 173,08), margen 18,92 h frente a E + 2σ
- Costo por hora del equipo: **S/ 45** (acuerdo del equipo, 03/12/2026; puede cambiar → se edita solo en `docs/asesoria1/caso/proyecto-datos.js`)
- Hitos (reprogramados el 03/12/2026 según el cronograma de `docs/asesoria1/caso/wbs.md`): E1 04/12/2026 · E2 15/12/2026 · E3 29/12/2026 · E4 06/01/2027 · Final 13/01/2027 (antes: E1 23/11 · E2 04/12 · E3 18/12 · E4 22/01 · Final 13/02)
- Responsables: reparto equitativo por actividad en `wbs.md` (JCE 81,33 h · JLL 78,25 h); el dueño de cada riesgo es el responsable de la actividad ligada.
- Stack: Playwright + TypeScript, GitHub Actions
- Datos: solo sintéticos o anonimizados (el equipo genera datos sintéticos). Nunca datos reales de clientes ni secretos.

## Cómo quiero que trabajes

- Escribe en español, en Markdown, en la carpeta docs/ (una subcarpeta por asesoría: `docs/asesoria1/`, `docs/asesoria2/`, ...).
- Muestra los cálculos. No inventes cifras: si te falta un dato, pregúntalo o márcalo como SUPUESTO.
- Antes de crear o cambiar un archivo, dime qué vas a hacer.
- Orden de cada asesoría: `caso/` (fuentes: Excel, `.md` y `proyecto-datos.js`) → `scripts/principal/` (lo que se ejecuta) → `scripts/secundario/` (librerías y `generados/`) → `entregables/` (para el asesor) y `revision/` (interno).
- Entregables con cifras (`docs/asesoria1/entregables/asesoria1.md` y `presentacion.html`) se generan desde `docs/asesoria1/caso/`. No editar el `.md` a mano: corregir la fuente y correr `node docs/asesoria1/scripts/principal/actualizar.js`; revisar `docs/asesoria1/revision/revision.generado.md` (cambios detectados y controles de consistencia).
- Lo que se muestra al asesor (`.md` y presentación) no lleva material interno: ni alternativas descartadas, ni rutas de archivos, ni instrucciones de actualización.
- Asesoría 2 (`docs/asesoria2/Asesoria2.md`): **no iniciar hasta que el equipo lo pida**. Incluirá las correcciones del asesor al Capítulo I (Asesoría 1), así que se reutilizarán `caso/`, `scripts/secundario/lector-fuentes.js` y los datos de la Asesoría 1.
