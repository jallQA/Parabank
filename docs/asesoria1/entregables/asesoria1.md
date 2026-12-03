<!-- ARCHIVO GENERADO por docs/asesoria1/scripts/principal/actualizar.js — no editar a mano.
     Corregir docs/asesoria1/caso/* y correr: node docs/asesoria1/scripts/principal/actualizar.js -->

# Asesoría 1 · Reducción del tiempo de pruebas en los flujos críticos de banca digital de ParaBank mediante un agente de IA

> AI Powered Quality Engineering · UTEC Posgrado · Equipo: Jean Claude Ezquerra Ferruzo, Javier Loarte Leiva · Datos al 2026-12-03
> Sistema bajo prueba: **ParaBank** (banco demo de Parasoft, web + API) · https://parabank.parasoft.com/parabank/
> Convenciones: **SUPUESTO** = propuesta a validar · **PENDIENTE** = dato por confirmar. Presentación interactiva: [presentacion.html](presentacion.html).

## 1. Título del proyecto

**Reducción del tiempo de pruebas en los flujos críticos de banca digital de ParaBank mediante un agente de IA** (19 / 20 palabras)

| Parte | Rol |
| :-- | :-- |
| Reducción del tiempo de pruebas | qué |
| en los flujos críticos de banca digital de ParaBank | dónde |
| mediante un agente de IA | con qué |

Criterio: Pone primero el problema (reducir el tiempo de pruebas) y deja la tecnología como medio; responde qué, dónde y con qué.

## 2. Descripción de la realidad problemática

**Global**

- **US$ 2,41 billones** costo estimado del software de mala calidad en EE. UU. en 2022 (Krasner, 2022).
- **68 %** de las organizaciones ya usa IA generativa en ingeniería de calidad o tiene hoja de ruta tras un piloto (34 % + 34 %; encuesta a 1 775 profesionales de 33 países) (Capgemini, Sogeti y OpenText, 2024).
- **72 %** reporta una automatización de pruebas más rápida gracias a la IA generativa (Capgemini, Sogeti y OpenText, 2024).
- **57 %** señala la falta de una estrategia integral de automatización como barrera (Capgemini, Sogeti y OpenText, 2024).

**Nacional (Perú)**

- **72 %** de las transacciones se hizo por banca móvil e internet en junio de 2024 (570 millones), frente al 13 % (14 millones) de enero de 2019 (SBS, 2024, con datos de ASBANC).
- **+45,8 %** creció el número de pagos digitales por adulto: de 442 en 2024 a 655 en 2025 (BCRP, 2026).

**Organización (ParaBank)**

- **100 %** de los 60 casos de prueba de los 3 flujos críticos se ejecuta manualmente (propuesta-caso.md, «Problema de calidad que quiero resolver»).
- **4 días** dura cada ciclo de regresión (propuesta-caso.md, «Problema de calidad que quiero resolver»).
- **0 %** de automatización y sin uso de IA en el proceso de pruebas (propuesta-caso.md, «Problema de calidad que quiero resolver»).

**Síntesis.** El canal digital ya concentra la operación bancaria y la industria usa IA para acelerar sus pruebas; en ParaBank, en cambio, los 3 flujos críticos dependen de una **regresión manual de 4 días**, lo que retrasa las salidas y deja pasar defectos.

**Referencias (APA 7)**

- Krasner, H. (2022). The cost of poor software quality in the US: A 2022 report. Consortium for Information & Software Quality (CISQ). https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/
- Capgemini, Sogeti y OpenText. (2024). World Quality Report 2024-25 (16.ª ed.). https://opentext.com/resources/world-quality-report-2024-25
- Superintendencia de Banca, Seguros y AFP [SBS]. (2024). Boletín institucional n.° 2328. https://www.sbs.gob.pe/boletin/detalleboletin/idbulletin/2328/trk//coopac
- Banco Central de Reserva del Perú [BCRP]. (2026). Reporte del Sistema Nacional de Pagos, marzo 2026. https://www.bcrp.gob.pe/docs/Publicaciones/reporte-del-sistema-nacional-de-pagos/2026/marzo/rspf-marzo-2026.pdf

> Verificar cada cifra en la fuente original antes de entregar (el 68 % proviene de la nota de prensa del WQR).

## 3. Evidencias, línea base y métricas

**Línea base**

| Dato | Valor | Fuente | Periodo |
| :-- | :-- | :-- | :-- |
| Tiempo de regresión | 4 días | propuesta-caso.md, «Problema de calidad que quiero resolver» | PENDIENTE |
| Flujos críticos | 3 | plan.md, «Alcance» | — |
| Historias de usuario (HU) en el alcance | 3 | Excel «Esfuerzo de pruebas» B3 | — |
| Casos de prueba | 3 × 20 = 60 | Excel «Esfuerzo de pruebas» B12 | — |
| % de casos automatizados | 0 % | propuesta-caso.md, «Problema de calidad que quiero resolver» | — |
| Diseño de casos sin IA | 60 × 20 min = 20 h | Excel «Esfuerzo de pruebas» C5 («Sin IA suele ser ~20»); referencia de clase | — |
| Ejecución manual de 1 ciclo | 60 × 20 min = 20 h | Excel «Esfuerzo de pruebas» B8 | — |
| Defectos esperados | 40 pts × 0,6 = 24 | Excel «Defectos esperados» B8 | — |
| Costo por hora | S/ 45,00 | Acuerdo del equipo (03/12/2026) | — |

**Métricas de resultado**

| ID | Indicador | Línea base | Meta | Cálculo | Instrumento |
| :-- | :-- | :-- | :-- | :-- | :-- |
| I1 | Tiempo de diseño de casos | 20 h | 10 h (−50 %) | 60 × 10 min ÷ 60 = 10 h; reducción (20 − 10) / 20 = 50 % | Hoja de tiempos + checklist de revisión |
| I2 | Tiempo del ciclo de regresión | 4 días (20 h de esfuerzo) | ≤ 2,1 días (−47,5 %) | 30 manuales × 20 min ÷ 60 + corrida en CI 0,5 h (SUPUESTO) = 10,5 h; reducción (20 − 10,5) / 20 = 47,5 %; en días 4 × 10,5 / 20 = 2,1 | Reportes de Playwright / GitHub Actions + hoja de tiempos |
| I3 | Cobertura automatizada | 0 % | 50 % (30/60) | 60 × 50 % = 30 casos (Excel B14) | Reporte de Playwright |
| I4 | Eficiencia de detección (DRE) | sin dato | ≥ 90 % | defectos antes de producción / defectos totales × 100; esperado 21,6 de 24 (escape 2,4) | Registro de defectos |
| I5 | Casos de IA aceptados en revisión | sin dato | ≥ 80 % (SUPUESTO) | casos aceptados / casos generados por IA × 100 | Checklist de revisión |

> Un ciclo manual de 20 h repartido en 4 días implica 5 h de regresión por día. La meta en días es proporcional, así que no depende de ese dato; pero la línea base debe decir de qué regresión(es) salen los 4 días (periodo).

## 4. Causas y consecuencias

**Árbol de problemas**

```mermaid
flowchart BT
  P("Proceso de pruebas manual y lento en los flujos críticos de ParaBank")
  C1["Ejecución 100 % manual de los 60 casos"] --> P
  C2["Sin framework de automatización ni integración continua (CI)"] --> P
  C3["Diseño de casos manual, sin apoyo de IA"] --> P
  C4["Historias de usuario sin evaluación sistemática de requerimientos"] --> P
  C5["Datos de prueba creados a mano"] --> P
  P --> E1["Regresión de 4 días por ciclo"]
  P --> E2["Salidas más lentas en el canal digital"]
  P --> E3["Defectos que escapan a producción"]
  P --> E4["Mayor esfuerzo y costo por ciclo de pruebas"]
```

**Ishikawa (6M)** · efecto: *Regresión manual de 4 días*

| Categoría | Causas |
| :-- | :-- |
| Método | Regresión manual completa en cada ciclo · Sin priorización por riesgo · HU sin evaluación de requerimientos |
| Mano de obra | Equipo de 2 personas · Curva de aprendizaje en Playwright + TS |
| Máquinas / herramientas | Sin framework de automatización · Sin CI (GitHub Actions) · Sin IA en el proceso |
| Materiales / datos | Datos de prueba manuales · Colisión de datos en ambiente compartido |
| Medición | Sin histórico de tiempos ni defectos · Sin indicador DRE |
| Medio ambiente | Ambiente público sin SLA · Presión por entregas rápidas |

## 5. Formulación del problema

- **Problema general (PG):** ¿En qué medida la implementación de un agente de IA, con automatización en Playwright + TypeScript, reduce el tiempo de diseño y ejecución de pruebas en los flujos críticos de banca digital de ParaBank?
- **PE1:** ¿En qué medida el agente generador de casos y evaluador de requerimientos reduce el tiempo de diseño de casos de prueba?
- **PE2:** ¿En qué medida la automatización de casos con Playwright y GitHub Actions reduce el tiempo del ciclo de regresión?
- **PE3:** ¿En qué medida el agente analizador de defectos mejora la eficiencia de detección de defectos (DRE) antes de producción?

## 6. Justificación

- **Práctica:** Deja una suite reutilizable de **60 casos** (30 automatizados en CI) para los 3 flujos críticos y un agente de IA aplicable a nuevos flujos; reduce la dependencia de la ejecución manual.
- **Metodológica:** Propone un proceso replicable —la IA genera, una persona revisa, Playwright automatiza y GitHub Actions ejecuta— medido con indicadores (I1–I5) y controlado con PERT y valor ganado (SPI / CPI).
- **Económica:** Cada ciclo de regresión ahorra **9,5 h = S/ 427,50**; la inversión en automatización se recupera en **7 ciclos** (PERT) o 5 (paramétrica).

| Concepto | Cálculo | Resultado |
| :-- | :-- | :-- |
| Costo por hora | Acuerdo del equipo (03/12/2026) | S/ 45,00 |
| Ahorro por ciclo de regresión | (20 − 10,5) h × S/ 45,00 | 9,5 h = S/ 427,50 |
| Ahorro en diseño de casos (una vez) | (20 − 10) h × S/ 45,00 | 10 h = S/ 450,00 |
| Inversión en automatización (PERT) | 65,33 h × S/ 45,00 | S/ 2 940,00 |
| Punto de equilibrio (PERT) | 65,33 / 9,5 = 6,9 | 7 ciclos de regresión |
| Inversión en automatización (paramétrica, Excel B15) | 45 h × S/ 45,00 | S/ 2 025,00 |
| Punto de equilibrio (paramétrica) | 45 / 9,5 = 4,7 | 5 ciclos de regresión |
| Costo del proyecto (PERT) | E = 147,25 h · E + 2σ = 160,33 h | S/ 6 626,25 – S/ 7 214,75 |
| Ahorro anual | falta la frecuencia de regresión | PENDIENTE |

- **Ética:**
  - Solo datos sintéticos; nunca datos reales de clientes, en línea con la Ley N.° 29733 de Protección de Datos Personales.
  - Ningún secreto en el repositorio ni en los prompts (se usan GitHub Secrets).
  - Revisión humana obligatoria de todo lo que genere la IA; el uso de IA se declara en cada entregable.
  - Uso responsable del ambiente público: sin pruebas de carga ni de seguridad intrusivas.

## 7. Objetivos, hipótesis y matriz de consistencia

- **Objetivo general (OG):** Reducir el tiempo de diseño y ejecución de pruebas de los 3 flujos críticos de banca digital de ParaBank mediante un agente de IA con automatización en Playwright + TypeScript.
- **Hipótesis general (HG):** La implementación del agente de IA con automatización reduce el tiempo de regresión en al menos **47,5 %** (de 4 a ≤ 2,1 días) y el de diseño en al menos **50 %**.
- **OE1:** Reducir el tiempo de diseño de casos de 20 h a 10 h (−50 %).
  - **HE1:** El generador de casos reduce el tiempo de diseño en al menos 50 %, con ≥ 80 % de casos aceptados en revisión.
- **OE2:** Automatizar el 50 % de los casos (30/60) y reducir la regresión de 4 a ≤ 2,1 días.
  - **HE2:** Con 30 de 60 casos ejecutados en CI, el ciclo de regresión baja al menos 47,5 %.
- **OE3:** Alcanzar una eficiencia de detección de defectos (DRE) ≥ 90 %.
  - **HE3:** El analizador de defectos permite alcanzar una DRE ≥ 90 % (21,6 de 24 defectos esperados).

Variables: **VI** = Agente de IA para QA (generador, automatizador, analizador de defectos, evaluador de requerimientos) + automatización Playwright / TypeScript en CI · **VD** = Eficiencia del proceso de pruebas: tiempo de diseño, tiempo de regresión, cobertura automatizada y DRE

**Matriz de consistencia**

| Nivel | Problema | Objetivo | Hipótesis | Variables | Indicadores | Instrumento |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| General | ¿En qué medida la implementación de un agente de IA, con automatización en Playwright + TypeScript, reduce el tiempo de diseño y ejecución de pruebas en los flujos críticos de banca digital de ParaBank? | Reducir el tiempo de diseño y ejecución de pruebas de los 3 flujos críticos de banca digital de ParaBank mediante un agente de IA con automatización en Playwright + TypeScript. | La implementación del agente de IA con automatización reduce el tiempo de regresión en al menos **47,5 %** (de 4 a ≤ 2,1 días) y el de diseño en al menos **50 %**. | VI: agente de IA + automatización · VD: eficiencia del proceso de pruebas | I1 – I5 | Hoja de tiempos · reportes de CI · registro de defectos |
| Específico 1 | ¿En qué medida el agente generador de casos y evaluador de requerimientos reduce el tiempo de diseño de casos de prueba? | Reducir el tiempo de diseño de casos de 20 h a 10 h (−50 %). | El generador de casos reduce el tiempo de diseño en al menos 50 %, con ≥ 80 % de casos aceptados en revisión. | Generador de casos + Evaluador de requerimientos | I1 Tiempo de diseño de casos · I5 Casos de IA aceptados en revisión | Hoja de tiempos + checklist de revisión · Checklist de revisión |
| Específico 2 | ¿En qué medida la automatización de casos con Playwright y GitHub Actions reduce el tiempo del ciclo de regresión? | Automatizar el 50 % de los casos (30/60) y reducir la regresión de 4 a ≤ 2,1 días. | Con 30 de 60 casos ejecutados en CI, el ciclo de regresión baja al menos 47,5 %. | Automatizador de casos de pruebas | I2 Tiempo del ciclo de regresión · I3 Cobertura automatizada | Reportes de Playwright / GitHub Actions + hoja de tiempos · Reporte de Playwright |
| Específico 3 | ¿En qué medida el agente analizador de defectos mejora la eficiencia de detección de defectos (DRE) antes de producción? | Alcanzar una eficiencia de detección de defectos (DRE) ≥ 90 %. | El analizador de defectos permite alcanzar una DRE ≥ 90 % (21,6 de 24 defectos esperados). | Analizador de defectos | I4 Eficiencia de detección (DRE) | Registro de defectos |

## Pendientes

- [ ] Fuente y periodo de los 4 días de regresión: ¿una regresión concreta o un promedio?, ¿de qué fechas?
- [ ] Cuántas regresiones se hacen al año (para el ahorro anual).
- [ ] Costo mensual de la IA en la nube (para el costo neto).
- [ ] Ventana de planificación: 4 semanas (Excel, B32) frente a 11 semanas hasta la entrega final (13/02/2027).

<sub>Estimación de referencia: PERT E = 147,25 h · σ = 6,54 h · E + 2σ = 160,33 h · capacidad 32 h × 4 sem = 128 h → No: recortar alcance.</sub>
