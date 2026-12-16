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

## Decisiones del equipo (15/12/2026, retroalimentación de la Asesoría 1)

- Metas conservadoras (observación C1): automatizar el **30 % de los casos** (18/60, Excel B6) y bajar el diseño **30 %** (14 min por caso, Excel B5). Regresión: meta 1 ≤ 2,9 días (−27,5 %); **meta final escalonada ≤ 1 día**, posterior al proyecto y sin plazo. El diseño no tiene meta final.
- PERT sin cambios: automatización **65,33 h** (incluye el costo fijo de framework, page objects y CI) y re-test **3 h** (las 32,4 h de «Defectos esperados» son el escenario pesimista, RP4). La regresión de 14,5 h por ciclo se cubre con 4.1 + 4.3 = 30 h.
- Feriados: no se consideran (se trabajan como días laborables); la ventana de capacidad no cambia.
- Realidad problemática (observación C2): bloques de impactos y barreras de la IA en Latinoamérica y Perú (10 datos). Tricentis Perú queda fuera (solo notas de prensa).
- El Capítulo I y sus correcciones viven en `docs/asesoria1/`: se regenera `asesoria1.md` (la versión entregada el 04/12 está en el commit 57bec03) y el «antes» de la tabla de correcciones sale de `docs/asesoria1/revision/excel-asesoria1-E1.json`. La portada (PDF y presentación) se mantiene como la entrega original.

## Cómo quiero que trabajes

- Escribe en español, en Markdown, en la carpeta docs/ (una subcarpeta por asesoría: `docs/asesoria1/`, `docs/asesoria2/`, ...).
- Muestra los cálculos. No inventes cifras: si te falta un dato, pregúntalo o márcalo como SUPUESTO.
- Antes de crear o cambiar un archivo, dime qué vas a hacer.
- Orden de cada asesoría: `caso/` (fuentes: Excel, `.md` y `proyecto-datos.js`) → `scripts/principal/` (lo que se ejecuta) → `scripts/secundario/` (librerías y `generados/`) → `entregables/` (para el asesor) y `revision/` (interno).
- Entregables con cifras (`docs/asesoria1/entregables/asesoria1.md` y `presentacion.html`) se generan desde `docs/asesoria1/caso/`. No editar el `.md` a mano: corregir la fuente y correr `node docs/asesoria1/scripts/principal/actualizar.js`; revisar `docs/asesoria1/revision/revision.generado.md` (cambios detectados y controles de consistencia).
- Lo que se muestra al asesor (`.md` y presentación) no lleva material interno: ni alternativas descartadas, ni rutas de archivos, ni instrucciones de actualización.
- Asesoría 2 (`docs/asesoria2/`): reservada **solo para contenido nuevo** (Capítulo II y avance de la solución); no iniciarlo hasta que el equipo lo pida. Las correcciones al Capítulo I se hacen en `docs/asesoria1/` (ver «Decisiones»); no se copian fuentes ni librerías a `docs/asesoria2/` (si hace falta, se leen desde `docs/asesoria1/`).
