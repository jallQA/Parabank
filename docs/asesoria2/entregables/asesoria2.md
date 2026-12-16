<!-- ARCHIVO GENERADO por docs/asesoria2/scripts/principal/actualizar.js — no editar a mano.
     Corregir docs/asesoria1/caso/* (Capítulo I) o docs/asesoria2/caso/* (Capítulo II) y correr: node docs/asesoria2/scripts/principal/actualizar.js -->

# Asesoría 2 · Reducción del tiempo de pruebas en los flujos críticos de banca digital de ParaBank mediante un agente de IA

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

# Capítulo II · Marco teórico

## 2.1 Antecedentes

Se revisaron antecedentes publicados entre 2021 y 2026 sobre tres temas: (T1) automatización de pruebas web o API (Playwright, Selenium, Cypress), (T2) reducción del tiempo de pruebas o de regresión con automatización o integración continua (CI) y (T3) pruebas de software en banca o fintech. Se seleccionaron 8: 5 internacionales y 3 nacionales o latinoamericanos, entre tesis y artículos.

### 2.1.1 Antecedentes internacionales

Moń y Pańczyk (2025), en un artículo publicado en el Journal of Computer Sciences Institute (Polonia), compararon tres herramientas de automatización de pruebas web —Playwright, Cypress y Selenium— para determinar cuál es más eficiente. Diseñaron un experimento con 10 casos de prueba sobre una aplicación de comercio electrónico de código abierto; ejecutaron cada caso 10 veces con cada herramienta y midieron el tiempo de ejecución y el consumo de CPU y de memoria RAM. Playwright fue la herramienta más rápida en más de la mitad de los casos y la que mostró mayor eficacia y flexibilidad; Selenium consumió menos memoria. **Relación con el proyecto:** Respalda la elección de Playwright con TypeScript para automatizar los 18 casos del proyecto.

Ferreira et al. (2025), en un artículo de la IEEE/ACM International Conference on Automation of Software Test (Portugal), evaluaron en un caso industrial la generación de pruebas de aceptación ejecutables con un gran modelo de lenguaje (GPT-4 Turbo), que pasa de historias de usuario a escenarios Gherkin y de estos a scripts en Cypress con TypeScript. El estudio se realizó en Critical TechWorks, empresa del sector automotriz, con dos herramientas (AutoUAT y Test Flow); se midió su uso real y se encuestó a los usuarios. Los usuarios consideraron útiles el 95 % de los escenarios generados por AutoUAT y el 92 % de los casos generados por Test Flow; el 60 % de los scripts generados se usó sin modificaciones. **Relación con el proyecto:** Es el referente más cercano al agente generador y automatizador del proyecto: la IA acelera el diseño de casos y de scripts, pero una parte de lo generado necesita revisión humana, lo que sustenta la revisión obligatoria y la meta de aceptación de casos generados por IA (≥ 80 %).

Elsner et al. (2022), en un artículo de la International Conference on Software Engineering, área de práctica (Alemania), propusieron seleccionar las pruebas de regresión que se ejecutan en integración continua (CI) según las dependencias del sistema de construcción, en una base de código Java y C/C++ de más de 13 millones de líneas de la empresa IVU Traffic Technologies. Evaluaron la técnica sobre 397 pull requests de la empresa, que suman unos 2700 commits. Excluyeron con seguridad hasta el 75 % de las pruebas en promedio, ahorraron el 72 % del tiempo de pruebas y redujeron hasta en un 63 % el tiempo total del pipeline de CI. **Relación con el proyecto:** Muestra que ejecutar la regresión en CI reduce su duración en una proporción mayor que la meta 1 del proyecto (−27,5 %), lo que respalda que esa meta es conservadora.

Kinsman et al. (2021), en un artículo de la International Conference on Mining Software Repositories (Australia y Estados Unidos), estudiaron cómo usan los desarrolladores GitHub Actions para automatizar sus flujos de trabajo y qué efecto tiene su adopción en los proyectos. Analizaron 416 266 repositorios de GitHub, revisaron 209 issues sobre la herramienta y aplicaron un diseño de regresión discontinua en 926 proyectos. Al momento del estudio, solo el 0,7 % de los repositorios había adoptado GitHub Actions; tras adoptarla aumentó el número mensual de pull requests rechazados y disminuyó el de commits por pull request aceptado. **Relación con el proyecto:** Sustenta el uso de GitHub Actions para ejecutar los casos automatizados en cada cambio y advierte que su adopción modifica el flujo de trabajo del equipo.

Xue et al. (2024), en un artículo del ACM SIGSOFT International Symposium on Software Testing and Analysis (China), propusieron LLM4Fin, un enfoque que genera de forma automática casos de prueba de aceptación para software FinTech a partir de reglas de negocio escritas en lenguaje natural. Combinaron modelos de lenguaje ajustados con generación algorítmica de escenarios y evaluaron el enfoque en un sistema real de negociación bursátil (Guotai Junan Securities), en comparación con ChatGPT y con ingenieros de pruebas con experiencia. Alcanzó hasta 98,18 % de cobertura de escenarios de negocio, con una mejora promedio de 20 % a 110 %, y hasta 93,72 % de cobertura de código; además, redujo el tiempo de generación de 20 minutos a 7 segundos. **Relación con el proyecto:** Confirma que, en el sector financiero, un agente basado en LLM puede reducir el tiempo de diseño de casos sin perder cobertura, lo que respalda la meta de diseño del proyecto (20 h → 14 h, −30 %).

### 2.1.2 Antecedentes nacionales y latinoamericanos

Tataje Tipacti (2025), en su tesis de título profesional en la Universidad Nacional San Luis Gonzaga (Perú), desarrolló e implementó un sistema automatizado de certificación de pruebas de software para mejorar la eficiencia y la cobertura en un banco que opera en un entorno multicanal. Siguió un enfoque mixto con diseño pre-experimental y utilizó XRAY (Jira) con marcos de automatización basados en Selenium, Appium y Cucumber. Obtuvo una reducción del 50 % en el tiempo de ejecución de pruebas frente al método manual, además de mejor trazabilidad y menos fallos en producción. **Relación con el proyecto:** Es el antecedente más cercano por sector y problema (pruebas bancarias manuales y lentas); su reducción del 50 % supera la meta 1 del proyecto (−27,5 % en la regresión) y la disminución de fallos en producción se relaciona con la meta de eficiencia de detección de defectos (DRE ≥ 90 %).

Huayta Ormeño (2025), en su tesis de título profesional en la Universidad Nacional San Luis Gonzaga (Perú), evaluó la automatización en el aseguramiento de la calidad de los flujos de productos de empresas financieras durante 2024. Realizó una investigación aplicada tecnológica, cuantitativa, no experimental, transversal y prospectiva, en la que automatizó flujos como el del préstamo personal con Selenium, Serenity y Cucumber. Logró un ahorro de tiempo promedio de 20 minutos por flujo, además de mejoras en la cobertura y en la precisión de las pruebas. **Relación con el proyecto:** Respalda que automatizar por flujo de negocio, como los 3 flujos críticos de ParaBank, reduce el tiempo de ejecución y aumenta la cobertura automatizada.

Riquelmo et al. (2026), en un artículo del Simpósio Brasileiro de Testes de Software Sistemático e Automatizado (Brasil), migraron la automatización de pruebas móviles de una institución financiera pública de Brasil desde servidores Windows a Linux para hacerla escalable. Realizaron un estudio de caso con Selenium Grid, Appium y pipelines de CI/CD en Jenkins, con ejecución paralela y distribuida. Reportaron una reducción del 40 % en el tiempo de ejecución, un aumento del 25 % en la cobertura de pruebas funcionales y un ciclo de retroalimentación más corto. **Relación con el proyecto:** Confirma en la banca latinoamericana que la ejecución automatizada en pipelines de CI reduce el tiempo y aumenta la cobertura, con una reducción mayor que la meta 1 del proyecto (−27,5 %); el proyecto aplica el mismo principio con GitHub Actions.

**Síntesis de los antecedentes**

| Antecedente | Ámbito | Tipo | Temas | Herramientas | Resultado principal | OE |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| Moń y Pańczyk (2025) | Internacional · Polonia | Artículo | T1 | Playwright, Cypress, Selenium | Playwright fue el más rápido en más de la mitad de los 10 casos | OE2 |
| Ferreira et al. (2025) | Internacional · Portugal | Artículo de congreso | T1 | Cypress, TypeScript, LLM (GPT-4 Turbo) | 92 % – 95 % de los casos generados se consideraron útiles; 60 % de los scripts se usó sin cambios | OE1, OE2 |
| Elsner et al. (2022) | Internacional · Alemania | Artículo de congreso | T2 | Integración continua, Selección de pruebas de regresión | −72 % de tiempo de pruebas y hasta −63 % de tiempo del pipeline de CI | OE2 |
| Kinsman et al. (2021) | Internacional · Australia y Estados Unidos | Artículo de congreso | T2 | GitHub Actions | La adopción de GitHub Actions cambia el flujo de trabajo de los pull requests | OE2 |
| Xue et al. (2024) | Internacional · China | Artículo de congreso | T3 | LLM ajustados, Generación de escenarios | Diseño de casos de 20 min a 7 s, con hasta 98,18 % de cobertura de escenarios | OE1 |
| Tataje Tipacti (2025) | Nacional / LatAm · Perú | Tesis de título profesional | T1, T2, T3 | Selenium, Appium, Cucumber, XRAY (Jira) | −50 % en el tiempo de ejecución de pruebas y menos fallos en producción | OE2, OE3 |
| Huayta Ormeño (2025) | Nacional / LatAm · Perú | Tesis de título profesional | T1, T2, T3 | Selenium, Serenity, Cucumber | Ahorro promedio de 20 minutos por flujo financiero automatizado | OE2 |
| Riquelmo et al. (2026) | Nacional / LatAm · Brasil | Artículo de simposio | T1, T2, T3 | Selenium Grid, Appium, Jenkins (CI/CD) | −40 % en el tiempo de ejecución y +25 % de cobertura funcional | OE2 |

Temas: **T1** Automatización de pruebas web o API (Playwright, Selenium, Cypress) · **T2** Reducción del tiempo de pruebas o de regresión con automatización o integración continua (CI) · **T3** Pruebas de software en banca o fintech.

Los 8 antecedentes coinciden en que la automatización de pruebas, sobre todo cuando se ejecuta en integración continua, reduce el tiempo de prueba: los que reportan un porcentaje lo ubican entre 40 % y 72 % (Elsner et al., 2022; Riquelmo et al., 2026; Tataje Tipacti, 2025), por encima de la meta 1 del proyecto (−27,5 % en la regresión). Los estudios que usan IA (Ferreira et al., 2025; Xue et al., 2024) muestran que un LLM acelera el diseño de casos, pero que lo generado necesita revisión. Ninguno combina en un mismo trabajo Playwright, GitHub Actions y un agente de IA aplicado a los flujos críticos de banca digital; esa es la brecha que aborda este proyecto.

## 2.2 Bases teóricas

Las bases teóricas se organizan según las variables del Capítulo I: la variable independiente (VI), «Agente de IA para QA (generador, automatizador, analizador de defectos, evaluador de requerimientos) + automatización Playwright / TypeScript en CI», y la variable dependiente (VD), «Eficiencia del proceso de pruebas: tiempo de diseño, tiempo de regresión, cobertura automatizada y DRE». Se apoyan en los programas de certificación del International Software Testing Qualifications Board (ISTQB), en normas ISO/IEC y en la documentación oficial de las herramientas del proyecto.

### 2.2.1 Variable independiente

*Agente de IA para QA (generador, automatizador, analizador de defectos, evaluador de requerimientos) + automatización Playwright / TypeScript en CI*

#### Inteligencia artificial generativa y grandes modelos de lenguaje

La IA generativa es un «tipo de inteligencia artificial (IA) que utiliza el aprendizaje automático (AA) para generar contenidos nuevos que se asemejan a los creados por personas» (ISTQB, 2026c). Un gran modelo de lenguaje (LLM) es un «sistema de inteligencia artificial (IA) generativa entrenado con colecciones muy amplias de datos lingüísticos» (ISTQB, 2026c). El programa de certificación en pruebas de IA del ISTQB describe la IA generativa como los sistemas basados en IA especializados en crear contenido nuevo (ISTQB, 2026a).

Estos modelos pueden producir alucinaciones: resultados que parecen correctos, pero que son falsos o irrelevantes para la tarea (ISTQB, 2026b). Por eso, en el proyecto todo lo que genera la IA pasa por revisión humana antes de usarse.

#### Agentes de IA

La norma ISO/IEC 22989 define al agente de IA como una entidad automatizada que percibe su entorno, responde a él y realiza acciones para alcanzar sus objetivos (ISO & IEC, 2022). El ISTQB describe a los agentes basados en LLM como aplicaciones de IA generativa diseñadas para procesar tareas definidas de forma semiautónoma o autónoma (ISTQB, 2026b), y a la IA agéntica como la extensión de estas tecnologías mediante agentes autónomos que planifican, razonan y actúan para alcanzar objetivos (ISTQB, 2026a).

En el proyecto, el agente de IA para QA cumple 4 funciones —generador de casos, automatizador de casos de pruebas, analizador de defectos y evaluador de requerimientos— y cada una responde a un problema específico del Capítulo I.

#### Ingeniería de instrucciones (prompts) y generación de casos de prueba con IA

Una instrucción (prompt) es la «entrada en lenguaje natural proporcionada para educir respuesta específica de la IA generativa y grandes modelos de lenguaje» (ISTQB, 2026c). Como la respuesta depende de cómo se redacta la instrucción, el programa CT-GenAI del ISTQB aborda la ingeniería de instrucciones aplicada a las tareas de prueba (ISTQB, 2026b).

Según ese programa, los LLM ayudan a generar casos de prueba y a proponer objetivos de prueba a partir de requisitos e historias de usuario; también generan procedimientos manuales y scripts automatizados a partir de casos estructurados, y crean datos de prueba sintéticos representativos que preservan la privacidad (ISTQB, 2026b). Estudios industriales confirman este uso en pruebas de aceptación (Ferreira et al., 2025) y en software financiero (Xue et al., 2024).

#### Automatización de pruebas: pirámide, arquitectura y patrón Page Object

La automatización de pruebas es la «conversión de las actividades de prueba en operaciones automáticas» (ISTQB, 2026c). Entre sus beneficios, el ISTQB destaca el tiempo que se ahorra al reducir el trabajo manual repetitivo, como la ejecución de pruebas de regresión (ISTQB, 2024b).

La pirámide de pruebas es un «modelo gráfico que representa la relación de la cantidad de pruebas por nivel, con más cantidad en la parte inferior que en la superior» (ISTQB, 2026c), y muestra que las pruebas pueden tener distinta granularidad (ISTQB, 2024b). En el proyecto, los casos automatizados se reparten entre pruebas de API y pruebas de extremo a extremo (E2E) de la interfaz.

El programa CTAL-TAE propone una arquitectura genérica de automatización de pruebas (gTAA) con capacidades de generación, definición, ejecución y adaptación de pruebas; la adaptación conecta la automatización con el sistema bajo prueba mediante APIs, protocolos y servicios (ISTQB, 2024a). Para la interfaz, el patrón Page Object crea una clase por página, de modo que un cambio en la estructura del sistema se corrige en un solo lugar (ISTQB, 2024a); Playwright lo recomienda para simplificar la escritura y el mantenimiento de las pruebas (Microsoft, s. f.-b).

#### Playwright con TypeScript para pruebas E2E y de API

Playwright es un framework de Microsoft para automatizar pruebas web de extremo a extremo; además, permite acceder a la API REST de la aplicación para probarla directamente (Microsoft, s. f.-a). En una comparación experimental con Cypress y Selenium, fue la herramienta más rápida en la mayoría de los casos evaluados (Moń & Pańczyk, 2025).

En el proyecto, Playwright con TypeScript automatiza los 18 casos de los 3 flujos críticos, tanto en la interfaz como en la API.

#### Integración continua con GitHub Actions

La integración continua es un «procedimiento automatizado de desarrollo de software que fusiona, integra y prueba todos los cambios tan pronto como son confirmados» (ISTQB, 2026c). El ISTQB señala que, donde se usa integración continua, es buena práctica incluir pruebas de regresión automatizadas (ISTQB, 2024b), y que las pruebas automatizadas son candidatas ideales para ejecutarse en pipelines porque corren sin supervisión (ISTQB, 2024a).

GitHub Actions es una plataforma de integración y entrega continua (CI/CD) que automatiza la construcción, las pruebas y el despliegue; sus flujos de trabajo (workflows) son procesos automatizados configurables que ejecutan uno o más trabajos (GitHub, s. f.-b), y pueden construir el código del repositorio y ejecutar sus pruebas (GitHub, s. f.-a). Playwright puede ejecutarse en cualquier proveedor de CI y ofrece un flujo de GitHub Actions que corre las pruebas en cada push y pull request (Microsoft, s. f.-c). La adopción de esta plataforma en proyectos reales ha sido estudiada a gran escala (Kinsman et al., 2021).

### 2.2.2 Variable dependiente

*Eficiencia del proceso de pruebas: tiempo de diseño, tiempo de regresión, cobertura automatizada y DRE*

#### Calidad del producto de software (ISO/IEC 25010)

La norma ISO/IEC 25010:2023 define un modelo de calidad del producto aplicable a productos de software y de tecnologías de la información y comunicación; el modelo se compone de nueve características que se dividen en subcaracterísticas (ISO & IEC, 2023). Frente a la edición de 2011, incorpora la seguridad física (safety) como característica y reemplaza la usabilidad y la portabilidad por la capacidad de interacción y la flexibilidad (ISO & IEC, 2023).

En el proyecto, las pruebas funcionales de UI y de API de los 3 flujos críticos evalúan principalmente la adecuación funcional, y la medición de tiempos de respuesta de la API se relaciona con la eficiencia de desempeño.

#### Proceso de pruebas (ISTQB e ISO/IEC/IEEE 29119)

El ISTQB organiza el proceso de pruebas en grupos de actividades: planificación, monitoreo y control, análisis, diseño, implementación, ejecución y cierre de las pruebas (ISTQB, 2024b). La norma ISO/IEC/IEEE 29119-1 establece los conceptos generales de las pruebas de software para toda la serie 29119 (ISO, IEC & IEEE, 2022).

En el proyecto, la IA interviene en el análisis y el diseño (evaluación de requerimientos y generación de casos), y la automatización en la implementación y la ejecución; por eso la eficiencia del proceso se mide en tiempo de diseño y en tiempo de regresión.

#### Pruebas de regresión

La prueba de regresión es un «tipo de prueba relacionada con el cambio para detectar si se han introducido o descubierto defectos en zonas no modificadas del software» (ISTQB, 2026c). Confirma que un cambio no causó consecuencias adversas y, como se repite tras cada cambio, es una fuerte candidata a la automatización (ISTQB, 2024b).

En ParaBank, un ciclo de regresión manual dura 4 días; la meta 1 del proyecto lo reduce a ≤ 2,9 días (−27,5 %) con 18 de 60 casos automatizados.

#### Pruebas basadas en riesgo

La prueba basada en el riesgo es un «enfoque de prueba en el que la gestión, selección, priorización y uso de las actividades y recursos de la prueba se basan en los tipos y niveles de riesgo correspondientes» (ISTQB, 2026c). El ISTQB la describe como el enfoque en el que las actividades de prueba se seleccionan, priorizan y gestionan a partir del análisis y el control del riesgo (ISTQB, 2024b), y la norma ISO/IEC/IEEE 29119-1 la presenta como el enfoque recomendado para definir la estrategia de pruebas y priorizarlas (ISO, IEC & IEEE, 2022).

El proyecto aplica este enfoque al concentrar el alcance en los 3 flujos críticos de banca digital y al priorizar los casos que se automatizan según los riesgos de producto y de proyecto registrados.

#### Métricas del proceso de pruebas: detección de defectos, cobertura y tiempo

El ISTQB usa métricas de defectos para controlar las pruebas (ISTQB, 2024b); una de ellas es el porcentaje de detección de defectos (PDD), que divide los defectos encontrados por un nivel de prueba entre los encontrados por ese nivel y por cualquier otro medio posterior (ISTQB, 2026c). En el proyecto, el indicador de eficiencia de detección de defectos (DRE) se calcula de esa forma, con una meta ≥ 90 %.

La cobertura es el «grado en que los elementos de cobertura especificados son practicados por un juego de pruebas, expresado como porcentaje» (ISTQB, 2026c); el proyecto la aplica a la automatización: 18 de 60 casos (30 %). Los indicadores de tiempo de diseño y de regresión miden el ahorro que el ISTQB atribuye a la automatización (ISTQB, 2024b).

**Bases teóricas por variable, objetivo e indicador**

| Variable | Base teórica | Concepto clave | OE | Indicadores | Fuentes |
| :-- | :-- | :-- | :-- | :-- | :-- |
| VI | Inteligencia artificial generativa y grandes modelos de lenguaje | IA que genera contenido nuevo; los LLM se entrenan con grandes volúmenes de texto y pueden alucinar. | OE1, OE2, OE3 | I1, I5 | ISTQB, 2026a, 2026b, 2026c |
| VI | Agentes de IA | Entidad automatizada que percibe su entorno y actúa para lograr objetivos; en pruebas, se apoya en un LLM. | OE1, OE2, OE3 | I1, I4, I5 | ISO & IEC, 2022; ISTQB, 2026a, 2026b |
| VI | Ingeniería de instrucciones (prompts) y generación de casos de prueba con IA | Instrucciones en lenguaje natural que guían al LLM para generar casos, scripts y datos sintéticos. | OE1, OE2 | I1, I5 | Ferreira et al., 2025; ISTQB, 2026b, 2026c; Xue et al., 2024 |
| VI | Automatización de pruebas: pirámide, arquitectura y patrón Page Object | Convertir actividades de prueba en operaciones automáticas, organizadas por niveles y con código mantenible. | OE2 | I2, I3 | ISTQB, 2024a, 2024b, 2026c; Microsoft, s. f.-b |
| VI | Playwright con TypeScript para pruebas E2E y de API | Framework para pruebas E2E y de API; base técnica del automatizador de casos. | OE2 | I2, I3 | Microsoft, s. f.-a; Moń & Pańczyk, 2025 |
| VI | Integración continua con GitHub Actions | Ejecutar automáticamente las pruebas en cada cambio; GitHub Actions es la plataforma de CI del proyecto. | OE2 | I2 | GitHub, s. f.-a, s. f.-b; ISTQB, 2024a, 2024b, 2026c; Kinsman et al., 2021; Microsoft, s. f.-c |
| VD | Calidad del producto de software (ISO/IEC 25010) | Modelo de nueve características de calidad que orienta qué se prueba en cada flujo. | OE3 | I4 | ISO & IEC, 2023 |
| VD | Proceso de pruebas (ISTQB e ISO/IEC/IEEE 29119) | Actividades del proceso de pruebas donde se mide el efecto de la IA y la automatización. | OE1, OE2 | I1, I2 | ISO, IEC & IEEE, 2022; ISTQB, 2024b |
| VD | Pruebas de regresión | Prueba que se repite en cada cambio; su duración es el indicador central del proyecto. | OE2 | I2 | ISTQB, 2024b, 2026c |
| VD | Pruebas basadas en riesgo | Priorizar qué probar y qué automatizar según el riesgo de cada flujo. | OE2 | I3 | ISO, IEC & IEEE, 2022; ISTQB, 2024b, 2026c |
| VD | Métricas del proceso de pruebas: detección de defectos, cobertura y tiempo | Indicadores con los que se mide la VD: tiempos, cobertura automatizada y detección de defectos. | OE1, OE2, OE3 | I1, I2, I3, I4 | ISTQB, 2024b, 2026c |

## 2.3 Definición de términos

Las definiciones provienen del glosario del ISTQB en su versión en español (ISTQB, 2026c), salvo la de cobertura automatizada, que es una definición operacional del equipo basada en ese glosario.

- **Agente de IA.** «Programa autónomo que orienta su actividad hacia la consecución de objetivos mediante observaciones y acciones» (ISTQB, 2026c). El glosario del ISTQB lo registra como «agente inteligente».
- **Cobertura automatizada.** Porcentaje de los casos de prueba diseñados que se ejecutan de forma automatizada: casos automatizados / casos diseñados × 100. Definición operacional del equipo, basada en el término «cobertura»: «grado en que los elementos de cobertura especificados son practicados por un juego de pruebas, expresado como porcentaje» (ISTQB, 2026c).
- **Datos sintéticos.** «Datos de prueba creados o generados sin utilizar datos de producción» (ISTQB, 2026c).
- **Defecto.** «Imperfección o deficiencia en un producto de trabajo que implica que no cumpla con los requisitos o las especificaciones, o que dificulte su uso previsto» (ISTQB, 2026c).
- **DRE.** Eficiencia de detección de defectos. «Es el número de defectos encontrados por un nivel de prueba, dividido por el número encontrado por ese nivel de prueba y cualquier otro medio posterior» (ISTQB, 2026c). El glosario del ISTQB lo registra como «porcentaje de detección de defectos (PDD)».
- **IA generativa.** «Tipo de inteligencia artificial (IA) que utiliza el aprendizaje automático (AA) para generar contenidos nuevos que se asemejan a los creados por personas» (ISTQB, 2026c).
- **LLM.** Gran modelo de lenguaje (large language model). «Sistema de inteligencia artificial (IA) generativa entrenado con colecciones muy amplias de datos lingüísticos» (ISTQB, 2026c).
- **Prompt.** Instrucción. «Entrada en lenguaje natural proporcionada para educir respuesta específica de la IA generativa y grandes modelos de lenguaje» (ISTQB, 2026c).
- **Prueba basada en riesgo.** «Enfoque de prueba en el que la gestión, selección, priorización y uso de las actividades y recursos de la prueba se basan en los tipos y niveles de riesgo correspondientes» (ISTQB, 2026c).

**Referencias del Capítulo II (APA 7)**

- Elsner, D., Wuersching, R., Schnappinger, M., Pretschner, A., Graber, M., Dammer, R., & Reimer, S. (2022). Build system aware multi-language regression test selection in continuous integration. En Proceedings of the 44th International Conference on Software Engineering: Software Engineering in Practice (pp. 87–96). ACM. https://doi.org/10.1145/3510457.3513078
- Ferreira, M., Viegas, L., Faria, J. P., & Lima, B. (2025). Acceptance test generation with large language models: An industrial case study. En 2025 IEEE/ACM International Conference on Automation of Software Test (AST) (pp. 1–11). IEEE. https://doi.org/10.1109/AST66626.2025.00007
- GitHub. (s. f.-a). Continuous integration. GitHub Docs. Recuperado el 15 de diciembre de 2026, de https://docs.github.com/en/actions/get-started/continuous-integration
- GitHub. (s. f.-b). Understanding GitHub Actions. GitHub Docs. Recuperado el 15 de diciembre de 2026, de https://docs.github.com/en/actions/get-started/understand-github-actions
- Huayta Ormeño, N. P. (2025). Automation en quality assurance de flujos de productos de empresas financieras: Un enfoque práctico [Tesis de título profesional, Universidad Nacional San Luis Gonzaga]. Repositorio Institucional UNICA. https://hdl.handle.net/20.500.13028/7482
- International Organization for Standardization & International Electrotechnical Commission. (2022). Information technology — Artificial intelligence — Artificial intelligence concepts and terminology (ISO/IEC Standard No. 22989:2022). https://www.iso.org/standard/74296.html
- International Organization for Standardization & International Electrotechnical Commission. (2023). Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model (ISO/IEC Standard No. 25010:2023). https://www.iso.org/standard/78176.html
- International Organization for Standardization, International Electrotechnical Commission, & Institute of Electrical and Electronics Engineers. (2022). Software and systems engineering — Software testing — Part 1: General concepts (ISO/IEC/IEEE Standard No. 29119-1:2022). https://www.iso.org/standard/81291.html
- International Software Testing Qualifications Board. (2024a). Certified Tester Advanced Level Test Automation Engineering syllabus (Versión 2.0). https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTAL-TAE_Syllabus_v2.0.pdf
- International Software Testing Qualifications Board. (2024b). Certified Tester Foundation Level syllabus (Versión 4.0.1). https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
- International Software Testing Qualifications Board. (2026a). Certified Tester AI Testing syllabus (Versión 2.0). https://istqb.org/wp-content/uploads/2026/05/ISTQB-_CTAI_Syllabus_v2.0_Release.pdf
- International Software Testing Qualifications Board. (2026b). Certified Tester Specialist Level syllabus – Testing with generative AI (CT-GenAI) (Versión 1.1). https://istqb.org/certifications/gen-ai/
- International Software Testing Qualifications Board. (2026c). ISTQB® Glossary (Versión de la aplicación 4.8.2) [Glosario en línea]. Recuperado el 15 de diciembre de 2026, de https://glossary.istqb.org
- Kinsman, T., Wessel, M., Gerosa, M. A., & Treude, C. (2021). How do software developers use GitHub Actions to automate their workflows? En 2021 IEEE/ACM 18th International Conference on Mining Software Repositories (MSR) (pp. 420–431). IEEE. https://doi.org/10.1109/MSR52588.2021.00054
- Microsoft. (s. f.-a). API testing. Playwright. Recuperado el 15 de diciembre de 2026, de https://playwright.dev/docs/api-testing
- Microsoft. (s. f.-b). Page object models. Playwright. Recuperado el 15 de diciembre de 2026, de https://playwright.dev/docs/pom
- Microsoft. (s. f.-c). Setting up CI. Playwright. Recuperado el 15 de diciembre de 2026, de https://playwright.dev/docs/ci-intro
- Moń, M., & Pańczyk, B. (2025). A comparative analysis of web application test automation tools. Journal of Computer Sciences Institute, 35, 159–165. https://doi.org/10.35784/jcsi.7119
- Riquelmo, J., da Silva, E. G., da Silva, M. T., Rodrigues, E. de M., & Bernardino, M. (2026). Enabling scalable mobile test automation on Linux: A case study in a public financial institution. En Anais do Simpósio Brasileiro de Testes de Software Sistemático e Automatizado (SAST) (pp. 119–128). SBC. https://doi.org/10.5753/sast.2026.31217
- Tataje Tipacti, G. A. (2025). Automatización del proceso de certificación de pruebas de software para mejorar la eficiencia y cobertura en un entorno multicanal: Caso un banco 2024 [Tesis de título profesional, Universidad Nacional San Luis Gonzaga]. Repositorio Institucional UNICA. https://hdl.handle.net/20.500.13028/8275
- Xue, Z., Li, L., Tian, S., Chen, X., Li, P., Chen, L., Jiang, T., & Zhang, M. (2024). LLM4Fin: Fully automating LLM-powered test case generation for FinTech software acceptance testing. En Proceedings of the 33rd ACM SIGSOFT International Symposium on Software Testing and Analysis (pp. 1643–1655). ACM. https://doi.org/10.1145/3650212.3680388

## Pendientes

- [ ] Reparto de los 18 casos automatizados entre API y UI.

<sub>Estimación de referencia: PERT E = 159,58 h · σ = 6,75 h · E + 2σ = 173,08 h · capacidad 32 h × 6 sem = 192 h → Sí, con margen.</sub>
