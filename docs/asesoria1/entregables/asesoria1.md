<!-- ARCHIVO GENERADO por docs/asesoria1/scripts/principal/actualizar.js — no editar a mano.
     Corregir docs/asesoria1/caso/* y correr: node docs/asesoria1/scripts/principal/actualizar.js -->

# Asesoría 1 · Reducción del tiempo de pruebas en los flujos críticos de banca digital de ParaBank mediante un agente de IA

> AI Powered Quality Engineering · UTEC Posgrado · Equipo: Jean Claude Ezquerra Ferruzo, Javier Loarte Leiva · Datos al 2026-12-15
> Sistema bajo prueba: **ParaBank** (banco demo de Parasoft, web + API) · https://parabank.parasoft.com/parabank/
> Convenciones: **SUPUESTO** = propuesta a validar · **PENDIENTE** = dato por confirmar. Presentación interactiva: [presentacion.html](presentacion.html).

## Correcciones aplicadas al Capítulo I

Observaciones del asesor a la entrega de la Asesoría 1 y cambios realizados en este documento.

- **C1.** Mantener metas de tiempo conservadoras y progresivas: 30 % como primera meta en diseño de casos y en automatización.
- **C2.** Indicar qué otros impactos genera la integración de IA en los equipos de calidad y los impedimentos reales para que no todos usen automatización o IA.

| Obs. | Sección | Qué cambió | Antes (entrega de la Asesoría 1) | Ahora (corregido) |
| :-- | :-- | :-- | :-- | :-- |
| C1 | 3 · 7 | I1 · OE1 · HE1: tiempo de diseño de casos | 10 h (−50 %); 10 min por caso | 14 h (−30 %); 14 min por caso |
| C1 | 3 · 7 | I3 · OE2: casos automatizados | 50 % (30/60) | 30 % (18/60) |
| C1 | 3 · 7 | I2 · OE2 · HE2 · HG: tiempo de regresión | ≤ 2,1 días (−47,5 %) | ≤ 2,9 días (−27,5 %) |
| C1 | 7 | Meta progresiva de regresión | ≤ 1 día como pendiente sin plazo | Meta final escalonada, posterior al proyecto: ≤ 1 día (≥ 47/60 automatizados) |
| C1 | 6 | Ahorro por ciclo de regresión | 9,5 h = S/ 427,50 | 5,5 h = S/ 247,50 |
| C1 | 6 | Punto de equilibrio (PERT / paramétrica) | 7 / 5 ciclos | 12 / 5 ciclos |
| C1 | 6 | Ahorro anual | S/ 11 115,00 | S/ 6 435,00 |
| C2 | 2 | Impactos y barreras de la IA y la automatización en los equipos de calidad | Solo una barrera global (falta de estrategia de automatización) | Nuevos bloques «Impactos y barreras de la IA · Latinoamérica» y «Impactos y barreras de la IA · Perú» (10 datos con fuente) y síntesis ampliada |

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

**Impactos y barreras de la IA · Latinoamérica**

- **9,06 %** de las empresas usa IA, frente a 20,21 % en los países de la OCDE (2025; estimación para 17 países): una brecha mayor al 100 % (Jung, Katz y Valencia, 2026).
- **~80 %** de las empresas ya usa herramientas de IA, pero solo el 23 % obtiene réditos económicos y apenas el 6 % aprecia un impacto significativo (Cawich, Jiménez Gallardo y Sosa Lagunes, 2026).
- **26–38 %** de los empleos está expuesto a la IA generativa; entre el 8 y el 14 % se transformaría con mejora de productividad y entre el 2 y el 5 % está en riesgo de automatización total (Gmyrek, Winkler y Garganta, 2024).
- **~17 millones** de empleos —hasta la mitad de los que podrían ganar productividad con IA generativa— están frenados por brechas de acceso digital e infraestructura (Gmyrek, Winkler y Garganta, 2024).
- **75 %** de los profesionales de tecnología encuestados no realiza todas las pruebas necesarias y el 70 % de las empresas tuvo retrasos en sus proyectos por esa falta de pruebas (encuesta de 2025, 10 países) (Tricentis, 2025).

**Impactos y barreras de la IA · Perú**

- **18 %** de las empresas señala la falta de una estrategia clara de adopción de IA como principal obstáculo, seguida de la escasez de talento y habilidades técnicas (14 %) y la falta de modelos de gobernanza (14 %) (Deloitte, 2026).
- **31 %** de las organizaciones señala la disponibilidad de datos de calidad como freno; el 21 %, los presupuestos limitados; el 14 %, el desconocimiento de la tecnología, y otro 14 %, la falta de confianza (Deloitte, 2026).
- **53 %** de las brechas para adoptar IA en directorios y alta gerencia se explica por falta de know-how; le siguen los recursos (21 %), la gobernanza y control (14 %) y la resistencia al cambio (12 %) (EY Perú, 2026b).
- **68 %** de los miembros de directorio y alta gerencia no ha recibido capacitación en IA, aunque el 97 % quiere aprender más y el 78 % afirma que la IA mejora sus decisiones (EY Perú, 2026a).
- **55 %** de las grandes empresas teme no tener las habilidades para trabajar con IA y el 40 % teme perder datos o propiedad intelectual (IDC; 320 organizaciones de Argentina, Chile, Colombia y Perú) (Microsoft, 2024).

**Organización (ParaBank)**

- **100 %** de los 60 casos de prueba de los 3 flujos críticos se ejecuta manualmente (propuesta-caso.md, «Problema de calidad que quiero resolver»).
- **4 días** dura cada ciclo de regresión (propuesta-caso.md, «Problema de calidad que quiero resolver»).
- **0 %** de automatización y sin uso de IA en el proceso de pruebas (propuesta-caso.md, «Problema de calidad que quiero resolver»).

**Síntesis.** El canal digital ya concentra la operación bancaria y la industria usa IA para acelerar sus pruebas, pero en la región la adopción efectiva es baja (9,06 % de empresas frente a 20,21 % en la OCDE) y pocas obtienen resultados (23 %). En Perú, las barreras más citadas son la falta de estrategia, de talento y de presupuesto. ParaBank refleja ese patrón: sin estrategia de automatización ni uso de IA, los 3 flujos críticos dependen de una **regresión manual de 4 días**, lo que retrasa las salidas y deja pasar defectos.

**Referencias (APA 7)**

- Krasner, H. (2022). The cost of poor software quality in the US: A 2022 report. Consortium for Information & Software Quality (CISQ). https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/
- Capgemini, Sogeti y OpenText. (2024). World Quality Report 2024-25 (16.ª ed.). https://opentext.com/resources/world-quality-report-2024-25
- Superintendencia de Banca, Seguros y AFP [SBS]. (2024). Boletín institucional n.° 2328. https://www.sbs.gob.pe/boletin/detalleboletin/idbulletin/2328/trk//coopac
- Banco Central de Reserva del Perú [BCRP]. (2026). Reporte del Sistema Nacional de Pagos, marzo 2026. https://www.bcrp.gob.pe/docs/Publicaciones/reporte-del-sistema-nacional-de-pagos/2026/marzo/rspf-marzo-2026.pdf
- Jung, J., Katz, R., & Valencia, R. (2026). Adopción de la inteligencia artificial en empresas de América Latina: análisis comparativo regional e internacional (Documentos de Proyectos LC/TS.2026/122). Comisión Económica para América Latina y el Caribe (CEPAL). https://repositorio.cepal.org/server/api/core/bitstreams/d1dd72fb-9b5e-4cbe-8c79-18726b55c663/content
- Cawich, I., Jiménez Gallardo, M. Á., & Sosa Lagunes, L. (2026, 27 de julio). Inteligencia artificial: ¿motor de productividad o de desigualdad? Blog del BID – Análisis económico. Banco Interamericano de Desarrollo. https://www.iadb.org/es/blog/analisis-economico/inteligencia-artificial-motor-de-productividad-o-de-desigualdad
- Gmyrek, P., Winkler, H., & Garganta, S. (2024). Buffer or bottleneck? Employment exposure to generative AI and the digital divide in Latin America (ILO Working Paper No. 121). Organización Internacional del Trabajo y Banco Mundial. https://doi.org/10.54394/TFZY7681
- Tricentis. (2025, 28 de mayo). Tricentis expands to Latin America to accelerate advancements in AI-powered software testing [Comunicado de prensa]. https://www.tricentis.com/news/tricentis-expands-to-latin-america
- Deloitte. (2026). Pulso AI: empresas peruanas en la frontera cognitiva. Estudio de inteligencia artificial y cloud en Perú. Deloitte S-Latam. https://www.deloitte.com/content/dam/assets-zone4/latam/es/docs/services/consulting/2026/Pulso-AI-empresas-peruanas-en-la-frontera-cognitiva2026.pdf
- EY Perú. (2026a, 15 de junio). Empresas en Perú adoptan IA con importantes brechas: 90% sin políticas aprobadas y 66% sin especialistas en el Directorio [Comunicado de prensa]. https://www.ey.com/es_pe/newsroom/2026/06/empresas-adoptan-ia-brechas
- EY Perú. (2026b). La IA ya está aquí. ¿Quién la gobierna? Resultados de la encuesta a Directores y Accionistas AI & Boards 2026. EY. https://www.ey.com/content/dam/ey-unified-site/ey-com/es-pe/campaigns/board-matters/documents/ey-ia-ya-esta-aqui-quien-la-gobierna.pdf
- Microsoft. (2024, 15 de mayo). Estudio de Microsoft revela que el 70% de las grandes empresas peruanas incrementará su presupuesto de IA en los próximos dos años [Comunicado de prensa]. Microsoft News Center Latinoamérica. https://news.microsoft.com/source/latam/company-news-es/estudio-de-microsoft-revela-que-el-70-de-las-grandes-empresas-peruanas-incrementara-su-presupuesto-de-ia-en-los-proximos-dos-anos/

> Verificar cada cifra en la fuente original antes de entregar (el 68 % del WQR proviene de su nota de prensa; los datos de Tricentis, EY 2026a y Microsoft, de comunicados oficiales del emisor).

## 3. Evidencias, línea base y métricas

**Línea base**

| Dato | Valor | Fuente | Periodo |
| :-- | :-- | :-- | :-- |
| Tiempo de regresión | 4 días | propuesta-caso.md, «Problema de calidad que quiero resolver» | Un ciclo de regresión completo (dato del equipo, 03/12/2026) |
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
| I1 | Tiempo de diseño de casos | 20 h | 14 h (−30 %) | 60 × 14 min ÷ 60 = 14 h; reducción (20 − 14) / 20 = 30 % | Hoja de tiempos + checklist de revisión |
| I2 | Tiempo del ciclo de regresión | 4 días (20 h de esfuerzo) | ≤ 2,9 días (−27,5 %) | 42 manuales × 20 min ÷ 60 + corrida en CI 0,5 h (SUPUESTO) = 14,5 h; reducción (20 − 14,5) / 20 = 27,5 %; en días 4 × 14,5 / 20 = 2,9 | Reportes de Playwright / GitHub Actions + hoja de tiempos |
| I3 | Cobertura automatizada | 0 % | 30 % (18/60) | 60 × 30 % = 18 casos (Excel B14) | Reporte de Playwright |
| I4 | Eficiencia de detección (DRE) | sin dato | ≥ 90 % | defectos antes de producción / defectos totales × 100; esperado 21,6 de 24 (escape 2,4) | Registro de defectos |
| I5 | Casos de IA aceptados en revisión | sin dato | ≥ 80 % (SUPUESTO) | casos aceptados / casos generados por IA × 100 | Checklist de revisión |

> Un ciclo manual de 20 h repartido en 4 días implica 5 h de regresión por día. La meta en días es proporcional, así que no depende de ese dato.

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

- **Práctica:** Deja una suite reutilizable de **60 casos** (18 automatizados en CI) para los 3 flujos críticos y un agente de IA aplicable a nuevos flujos; reduce la dependencia de la ejecución manual.
- **Metodológica:** Propone un proceso replicable —la IA genera, una persona revisa, Playwright automatiza y GitHub Actions ejecuta— medido con indicadores (I1–I5) y controlado con PERT y valor ganado (SPI / CPI).
- **Económica:** Cada ciclo de regresión ahorra **5,5 h = S/ 247,50**; la inversión en automatización se recupera en **12 ciclos** (PERT) o 5 (paramétrica).

| Concepto | Cálculo | Resultado |
| :-- | :-- | :-- |
| Costo por hora | Acuerdo del equipo (03/12/2026) | S/ 45,00 |
| Ahorro por ciclo de regresión | (20 − 14,5) h × S/ 45,00 | 5,5 h = S/ 247,50 |
| Ahorro en diseño de casos (una vez) | (20 − 14) h × S/ 45,00 | 6 h = S/ 270,00 |
| Inversión en automatización (PERT) | 65,33 h × S/ 45,00 | S/ 2 940,00 |
| Punto de equilibrio (PERT) | 65,33 / 5,5 = 11,9 | 12 ciclos de regresión |
| Inversión en automatización (paramétrica, Excel B15) | 27 h × S/ 45,00 | S/ 1 215,00 |
| Punto de equilibrio (paramétrica) | 27 / 5,5 = 4,9 | 5 ciclos de regresión |
| Costo del proyecto (PERT) | E = 159,58 h · E + 2σ = 173,08 h | S/ 7 181,25 – S/ 7 788,56 |
| Ahorro anual | 5,5 h × 26 ciclos | S/ 6 435,00 |

- **Ética:**
  - Solo datos sintéticos; nunca datos reales de clientes, en línea con la Ley N.° 29733 de Protección de Datos Personales.
  - Ningún secreto en el repositorio ni en los prompts (se usan GitHub Secrets).
  - Revisión humana obligatoria de todo lo que genere la IA; el uso de IA se declara en cada entregable.
  - Uso responsable del ambiente público: sin pruebas de carga ni de seguridad intrusivas.

## 7. Objetivos, hipótesis y matriz de consistencia

- **Objetivo general (OG):** Reducir el tiempo de diseño y ejecución de pruebas de los 3 flujos críticos de banca digital de ParaBank mediante un agente de IA con automatización en Playwright + TypeScript.
- **Hipótesis general (HG):** La implementación del agente de IA con automatización reduce el tiempo de regresión en al menos **27,5 %** (de 4 a ≤ 2,9 días) y el de diseño en al menos **30 %**.
- **OE1:** Reducir el tiempo de diseño de casos de 20 h a 14 h (−30 %).
  - **HE1:** El generador de casos reduce el tiempo de diseño en al menos 30 %, con ≥ 80 % de casos aceptados en revisión.
- **OE2:** Automatizar el 30 % de los casos (18/60) y reducir la regresión de 4 a ≤ 2,9 días.
  - **HE2:** Con 18 de 60 casos ejecutados en CI, el ciclo de regresión baja al menos 27,5 %.
- **OE3:** Alcanzar una eficiencia de detección de defectos (DRE) ≥ 90 %.
  - **HE3:** El analizador de defectos permite alcanzar una DRE ≥ 90 % (21,6 de 24 defectos esperados).

**Metas escalonadas de regresión**

| Etapa | Casos automatizados | Regresión | Cálculo |
| :-- | :-- | :-- | :-- |
| Meta 1 · este proyecto (conservadora) | 30 % (18/60) | ≤ 2,9 días (−27,5 %) | 42 manuales × 20 min ÷ 60 + 0,5 h de CI = 14,5 h; 4 × 14,5 / 20 = 2,9 días |
| Meta final (posterior al proyecto) | ≥ 78 % (47/60) | ≤ 1 día (−75 %) | 1 día = 20 / 4 × 1 = 5 h; manuales ≤ (5 − 0,5) × 60 / 20 = 13,5 → 13; automatizados ≥ 60 − 13 = 47 |

Variables: **VI** = Agente de IA para QA (generador, automatizador, analizador de defectos, evaluador de requerimientos) + automatización Playwright / TypeScript en CI · **VD** = Eficiencia del proceso de pruebas: tiempo de diseño, tiempo de regresión, cobertura automatizada y DRE

**Matriz de consistencia**

| Nivel | Problema | Objetivo | Hipótesis | Variables | Indicadores | Instrumento |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| General | ¿En qué medida la implementación de un agente de IA, con automatización en Playwright + TypeScript, reduce el tiempo de diseño y ejecución de pruebas en los flujos críticos de banca digital de ParaBank? | Reducir el tiempo de diseño y ejecución de pruebas de los 3 flujos críticos de banca digital de ParaBank mediante un agente de IA con automatización en Playwright + TypeScript. | La implementación del agente de IA con automatización reduce el tiempo de regresión en al menos **27,5 %** (de 4 a ≤ 2,9 días) y el de diseño en al menos **30 %**. | VI: agente de IA + automatización · VD: eficiencia del proceso de pruebas | I1 – I5 | Hoja de tiempos · reportes de CI · registro de defectos |
| Específico 1 | ¿En qué medida el agente generador de casos y evaluador de requerimientos reduce el tiempo de diseño de casos de prueba? | Reducir el tiempo de diseño de casos de 20 h a 14 h (−30 %). | El generador de casos reduce el tiempo de diseño en al menos 30 %, con ≥ 80 % de casos aceptados en revisión. | Generador de casos + Evaluador de requerimientos | I1 Tiempo de diseño de casos · I5 Casos de IA aceptados en revisión | Hoja de tiempos + checklist de revisión · Checklist de revisión |
| Específico 2 | ¿En qué medida la automatización de casos con Playwright y GitHub Actions reduce el tiempo del ciclo de regresión? | Automatizar el 30 % de los casos (18/60) y reducir la regresión de 4 a ≤ 2,9 días. | Con 18 de 60 casos ejecutados en CI, el ciclo de regresión baja al menos 27,5 %. | Automatizador de casos de pruebas | I2 Tiempo del ciclo de regresión · I3 Cobertura automatizada | Reportes de Playwright / GitHub Actions + hoja de tiempos · Reporte de Playwright |
| Específico 3 | ¿En qué medida el agente analizador de defectos mejora la eficiencia de detección de defectos (DRE) antes de producción? | Alcanzar una eficiencia de detección de defectos (DRE) ≥ 90 %. | El analizador de defectos permite alcanzar una DRE ≥ 90 % (21,6 de 24 defectos esperados). | Analizador de defectos | I4 Eficiencia de detección (DRE) | Registro de defectos |

## Pendientes

- [ ] Reparto de los 18 casos automatizados entre API y UI.

<sub>Estimación de referencia: PERT E = 159,58 h · σ = 6,75 h · E + 2σ = 173,08 h · capacidad 32 h × 6 sem = 192 h → Sí, con margen.</sub>
