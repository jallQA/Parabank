---
load: manual
---

# Criterios de calidad de una HU (editable)

## INVEST (puntuar 0–2 cada uno)
Independent · Negotiable · Valuable · Estimable · Small · Testable

## Checklist de ambigüedad
- [ ] Términos vagos: "rápido", "fácil", "adecuado", "etc.", "similar", "algunos", "cuando sea necesario"
- [ ] Actor no definido o genérico ("el usuario")
- [ ] Verbos sin resultado medible ("gestionar", "soportar", "manejar")
- [ ] Reglas de negocio implícitas (cálculos, límites, redondeos, moneda, zona horaria)
- [ ] Flujos alternos / errores no descritos
- [ ] Datos sin formato ni validación (longitud, tipo, obligatoriedad)
- [ ] Permisos / roles no indicados
- [ ] Dependencias externas o de otras HU no declaradas
- [ ] Requisitos no funcionales ausentes (rendimiento, seguridad, accesibilidad, auditoría)
- [ ] Criterios de aceptación ausentes, no verificables o contradictorios
- [ ] Estados y transiciones incompletos
- [ ] Alcance: qué NO incluye

## Convenciones de las HU de ParaBank (antes en `hu/README.md`; desde el 17/12/2026 las HU viven en Jira)
- Una HU por flujo crítico (cumple INVEST: pequeña y testeable; prioridad y automatización por flujo; trazabilidad directa criterio → caso). El inicio de sesión (HU-02) es una HU aparte porque es requisito de HU-03 y HU-04: sus casos no se repiten dentro de cada historia. Dependencias: HU-01 → HU-02 → HU-03 y HU-04 (HU-04 usa HU-03 para tener dos cuentas, o el usuario demo).
- **RN-xx** regla de negocio · **CA-xx** criterio de aceptación (Dado / Cuando / Entonces) · **P-xx** pregunta abierta. Las P-xx describen el comportamiento observado hoy y **no generan casos** hasta que el equipo decida la regla.
- Casos: `TC-HUxx-CAyy-nn` (trazabilidad con su criterio).
- Textos del sistema: tal cual en pantalla (inglés) y entre comillas, para usarlos como resultado esperado. Montos en formato `$1,234.56`.
- Estructura de cada HU: tabla de campos (flujo crítico, rol, prioridad, estimación, dependencias, estado) · Historia · Reglas de negocio · Criterios de aceptación · Preguntas abiertas · Referencia para pruebas.

## Definition of Ready (ParaBank)
- [ ] Preguntas abiertas (P-xx) resueltas y convertidas en RN/CA, o descartadas
- [ ] Criterios revisados por el equipo (QA + PO)
- [ ] Datos de prueba sintéticos definidos por criterio
- [ ] Estimación asignada
- [ ] Prioridad confirmada (y alineada entre el campo de Jira y la descripción)

## Severidad de hallazgos
- **Bloqueante**: impide diseñar o probar. Genera pregunta bloqueante.
- **Mayor**: riesgo alto de defecto/retrabajo.
- **Menor**: mejora de redacción.

## Veredicto
- `READY`: sin bloqueantes, INVEST ≥ 9/12, CA verificables.
- `NEEDS_CLARIFICATION`: hay preguntas bloqueantes pero la HU es salvable.
- `NOT_READY`: HU mal formada (sin actor/valor, épica disfrazada, sin CA posibles).
