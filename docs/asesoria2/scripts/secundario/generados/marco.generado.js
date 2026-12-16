/* ARCHIVO GENERADO por docs/asesoria2/scripts/principal/actualizar.js desde caso/marco-teorico-datos.js — no editar a mano. */
(function (root) {
  const MARCO_TEORICO = {
    "meta": {
      "entrega": "Asesoría 2",
      "curso": "AI Powered Quality Engineering · UTEC Posgrado",
      "titulo": "Reducción del tiempo de pruebas en los flujos críticos de banca digital de ParaBank mediante un agente de IA",
      "equipo": [
        "Jean Claude Ezquerra Ferruzo",
        "Javier Loarte Leiva"
      ],
      "sistema": {
        "nombre": "ParaBank",
        "descripcion": "banco demo de Parasoft",
        "tipo": "web + API",
        "url": "https://parabank.parasoft.com/parabank/"
      },
      "actualizado": "2026-12-15"
    },
    "entrega": "Asesoría 2",
    "actualizado": "2026-12-15",
    "proyecto": {
      "redRegPct": 27.500000000000004,
      "redRegTxt": "27,5 %",
      "nFlujos": 3,
      "agentes": [
        "Generador de casos",
        "Automatizador de casos de pruebas",
        "Analizador de defectos",
        "Evaluador de requerimientos"
      ]
    },
    "antecedentes": {
      "intro": "Se revisaron antecedentes publicados entre 2021 y 2026 sobre tres temas: (T1) automatización de pruebas web o API (Playwright, Selenium, Cypress), (T2) reducción del tiempo de pruebas o de regresión con automatización o integración continua (CI) y (T3) pruebas de software en banca o fintech. Se seleccionaron 8: 5 internacionales y 3 nacionales o latinoamericanos, entre tesis y artículos.",
      "internacionales": [
        {
          "id": "AI1",
          "ambito": "internacional",
          "ref": "mon2025",
          "autor": "Moń y Pańczyk",
          "anio": "2025",
          "cita": "Moń & Pańczyk, 2025",
          "tipo": "Artículo",
          "pais": "Polonia",
          "temas": [
            "T1"
          ],
          "herramientas": [
            "Playwright",
            "Cypress",
            "Selenium"
          ],
          "usaIA": false,
          "reduccionTiempo": null,
          "objetivo": "compararon tres herramientas de automatización de pruebas web —Playwright, Cypress y Selenium— para determinar cuál es más eficiente.",
          "metodologia": "Diseñaron un experimento con 10 casos de prueba sobre una aplicación de comercio electrónico de código abierto; ejecutaron cada caso 10 veces con cada herramienta y midieron el tiempo de ejecución y el consumo de CPU y de memoria RAM.",
          "resultados": "Playwright fue la herramienta más rápida en más de la mitad de los casos y la que mostró mayor eficacia y flexibilidad; Selenium consumió menos memoria.",
          "relacion": "Respalda la elección de Playwright con TypeScript para automatizar los 18 casos del proyecto.",
          "resumen": "Playwright fue el más rápido en más de la mitad de los 10 casos",
          "variables": [
            "VI"
          ],
          "oe": [
            "OE2"
          ],
          "indicadores": [
            "I2",
            "I3"
          ],
          "verificacion": "Texto completo (página de la revista y PDF)",
          "url": "https://doi.org/10.35784/jcsi.7119",
          "parrafo": "Moń y Pańczyk (2025), en un artículo publicado en el Journal of Computer Sciences Institute (Polonia), compararon tres herramientas de automatización de pruebas web —Playwright, Cypress y Selenium— para determinar cuál es más eficiente. Diseñaron un experimento con 10 casos de prueba sobre una aplicación de comercio electrónico de código abierto; ejecutaron cada caso 10 veces con cada herramienta y midieron el tiempo de ejecución y el consumo de CPU y de memoria RAM. Playwright fue la herramienta más rápida en más de la mitad de los casos y la que mostró mayor eficacia y flexibilidad; Selenium consumió menos memoria. **Relación con el proyecto:** Respalda la elección de Playwright con TypeScript para automatizar los 18 casos del proyecto."
        },
        {
          "id": "AI2",
          "ambito": "internacional",
          "ref": "ferreira2025",
          "autor": "Ferreira et al.",
          "anio": "2025",
          "cita": "Ferreira et al., 2025",
          "tipo": "Artículo de congreso",
          "pais": "Portugal",
          "temas": [
            "T1"
          ],
          "herramientas": [
            "Cypress",
            "TypeScript",
            "LLM (GPT-4 Turbo)"
          ],
          "usaIA": true,
          "reduccionTiempo": null,
          "objetivo": "evaluaron en un caso industrial la generación de pruebas de aceptación ejecutables con un gran modelo de lenguaje (GPT-4 Turbo), que pasa de historias de usuario a escenarios Gherkin y de estos a scripts en Cypress con TypeScript.",
          "metodologia": "El estudio se realizó en Critical TechWorks, empresa del sector automotriz, con dos herramientas (AutoUAT y Test Flow); se midió su uso real y se encuestó a los usuarios.",
          "resultados": "Los usuarios consideraron útiles el 95 % de los escenarios generados por AutoUAT y el 92 % de los casos generados por Test Flow; el 60 % de los scripts generados se usó sin modificaciones.",
          "relacion": "Es el referente más cercano al agente generador y automatizador del proyecto: la IA acelera el diseño de casos y de scripts, pero una parte de lo generado necesita revisión humana, lo que sustenta la revisión obligatoria y la meta de aceptación de casos generados por IA (≥ 80 %).",
          "resumen": "92 % – 95 % de los casos generados se consideraron útiles; 60 % de los scripts se usó sin cambios",
          "variables": [
            "VI"
          ],
          "oe": [
            "OE1",
            "OE2"
          ],
          "indicadores": [
            "I1",
            "I5"
          ],
          "verificacion": "Texto completo (preprint arXiv 2504.07244); datos en Crossref",
          "url": "https://doi.org/10.1109/AST66626.2025.00007",
          "parrafo": "Ferreira et al. (2025), en un artículo de la IEEE/ACM International Conference on Automation of Software Test (Portugal), evaluaron en un caso industrial la generación de pruebas de aceptación ejecutables con un gran modelo de lenguaje (GPT-4 Turbo), que pasa de historias de usuario a escenarios Gherkin y de estos a scripts en Cypress con TypeScript. El estudio se realizó en Critical TechWorks, empresa del sector automotriz, con dos herramientas (AutoUAT y Test Flow); se midió su uso real y se encuestó a los usuarios. Los usuarios consideraron útiles el 95 % de los escenarios generados por AutoUAT y el 92 % de los casos generados por Test Flow; el 60 % de los scripts generados se usó sin modificaciones. **Relación con el proyecto:** Es el referente más cercano al agente generador y automatizador del proyecto: la IA acelera el diseño de casos y de scripts, pero una parte de lo generado necesita revisión humana, lo que sustenta la revisión obligatoria y la meta de aceptación de casos generados por IA (≥ 80 %)."
        },
        {
          "id": "AI3",
          "ambito": "internacional",
          "ref": "elsner2022",
          "autor": "Elsner et al.",
          "anio": "2022",
          "cita": "Elsner et al., 2022",
          "tipo": "Artículo de congreso",
          "pais": "Alemania",
          "temas": [
            "T2"
          ],
          "herramientas": [
            "Integración continua",
            "Selección de pruebas de regresión"
          ],
          "usaIA": false,
          "reduccionTiempo": 72,
          "objetivo": "propusieron seleccionar las pruebas de regresión que se ejecutan en integración continua (CI) según las dependencias del sistema de construcción, en una base de código Java y C/C++ de más de 13 millones de líneas de la empresa IVU Traffic Technologies.",
          "metodologia": "Evaluaron la técnica sobre 397 pull requests de la empresa, que suman unos 2700 commits.",
          "resultados": "Excluyeron con seguridad hasta el 75 % de las pruebas en promedio, ahorraron el 72 % del tiempo de pruebas y redujeron hasta en un 63 % el tiempo total del pipeline de CI.",
          "relacion": "Muestra que ejecutar la regresión en CI reduce su duración en una proporción mayor que la meta 1 del proyecto (−27,5 %), lo que respalda que esa meta es conservadora.",
          "resumen": "−72 % de tiempo de pruebas y hasta −63 % de tiempo del pipeline de CI",
          "variables": [
            "VI",
            "VD"
          ],
          "oe": [
            "OE2"
          ],
          "indicadores": [
            "I2"
          ],
          "verificacion": "Solo resumen (página del congreso ICSE 2022); datos en Crossref",
          "url": "https://doi.org/10.1145/3510457.3513078",
          "parrafo": "Elsner et al. (2022), en un artículo de la International Conference on Software Engineering, área de práctica (Alemania), propusieron seleccionar las pruebas de regresión que se ejecutan en integración continua (CI) según las dependencias del sistema de construcción, en una base de código Java y C/C++ de más de 13 millones de líneas de la empresa IVU Traffic Technologies. Evaluaron la técnica sobre 397 pull requests de la empresa, que suman unos 2700 commits. Excluyeron con seguridad hasta el 75 % de las pruebas en promedio, ahorraron el 72 % del tiempo de pruebas y redujeron hasta en un 63 % el tiempo total del pipeline de CI. **Relación con el proyecto:** Muestra que ejecutar la regresión en CI reduce su duración en una proporción mayor que la meta 1 del proyecto (−27,5 %), lo que respalda que esa meta es conservadora."
        },
        {
          "id": "AI4",
          "ambito": "internacional",
          "ref": "kinsman2021",
          "autor": "Kinsman et al.",
          "anio": "2021",
          "cita": "Kinsman et al., 2021",
          "tipo": "Artículo de congreso",
          "pais": "Australia y Estados Unidos",
          "temas": [
            "T2"
          ],
          "herramientas": [
            "GitHub Actions"
          ],
          "usaIA": false,
          "reduccionTiempo": null,
          "objetivo": "estudiaron cómo usan los desarrolladores GitHub Actions para automatizar sus flujos de trabajo y qué efecto tiene su adopción en los proyectos.",
          "metodologia": "Analizaron 416 266 repositorios de GitHub, revisaron 209 issues sobre la herramienta y aplicaron un diseño de regresión discontinua en 926 proyectos.",
          "resultados": "Al momento del estudio, solo el 0,7 % de los repositorios había adoptado GitHub Actions; tras adoptarla aumentó el número mensual de pull requests rechazados y disminuyó el de commits por pull request aceptado.",
          "relacion": "Sustenta el uso de GitHub Actions para ejecutar los casos automatizados en cada cambio y advierte que su adopción modifica el flujo de trabajo del equipo.",
          "resumen": "La adopción de GitHub Actions cambia el flujo de trabajo de los pull requests",
          "variables": [
            "VI"
          ],
          "oe": [
            "OE2"
          ],
          "indicadores": [
            "I2"
          ],
          "verificacion": "Texto completo (preprint arXiv 2103.12224); datos en Crossref",
          "url": "https://doi.org/10.1109/MSR52588.2021.00054",
          "parrafo": "Kinsman et al. (2021), en un artículo de la International Conference on Mining Software Repositories (Australia y Estados Unidos), estudiaron cómo usan los desarrolladores GitHub Actions para automatizar sus flujos de trabajo y qué efecto tiene su adopción en los proyectos. Analizaron 416 266 repositorios de GitHub, revisaron 209 issues sobre la herramienta y aplicaron un diseño de regresión discontinua en 926 proyectos. Al momento del estudio, solo el 0,7 % de los repositorios había adoptado GitHub Actions; tras adoptarla aumentó el número mensual de pull requests rechazados y disminuyó el de commits por pull request aceptado. **Relación con el proyecto:** Sustenta el uso de GitHub Actions para ejecutar los casos automatizados en cada cambio y advierte que su adopción modifica el flujo de trabajo del equipo."
        },
        {
          "id": "AI5",
          "ambito": "internacional",
          "ref": "xue2024",
          "autor": "Xue et al.",
          "anio": "2024",
          "cita": "Xue et al., 2024",
          "tipo": "Artículo de congreso",
          "pais": "China",
          "temas": [
            "T3"
          ],
          "herramientas": [
            "LLM ajustados",
            "Generación de escenarios"
          ],
          "usaIA": true,
          "reduccionTiempo": null,
          "objetivo": "propusieron LLM4Fin, un enfoque que genera de forma automática casos de prueba de aceptación para software FinTech a partir de reglas de negocio escritas en lenguaje natural.",
          "metodologia": "Combinaron modelos de lenguaje ajustados con generación algorítmica de escenarios y evaluaron el enfoque en un sistema real de negociación bursátil (Guotai Junan Securities), en comparación con ChatGPT y con ingenieros de pruebas con experiencia.",
          "resultados": "Alcanzó hasta 98,18 % de cobertura de escenarios de negocio, con una mejora promedio de 20 % a 110 %, y hasta 93,72 % de cobertura de código; además, redujo el tiempo de generación de 20 minutos a 7 segundos.",
          "relacion": "Confirma que, en el sector financiero, un agente basado en LLM puede reducir el tiempo de diseño de casos sin perder cobertura, lo que respalda la meta de diseño del proyecto (20 h → 14 h, −30 %).",
          "resumen": "Diseño de casos de 20 min a 7 s, con hasta 98,18 % de cobertura de escenarios",
          "variables": [
            "VI"
          ],
          "oe": [
            "OE1"
          ],
          "indicadores": [
            "I1"
          ],
          "verificacion": "Texto completo (PDF publicado por ECNU); datos en Crossref",
          "url": "https://doi.org/10.1145/3650212.3680388",
          "parrafo": "Xue et al. (2024), en un artículo del ACM SIGSOFT International Symposium on Software Testing and Analysis (China), propusieron LLM4Fin, un enfoque que genera de forma automática casos de prueba de aceptación para software FinTech a partir de reglas de negocio escritas en lenguaje natural. Combinaron modelos de lenguaje ajustados con generación algorítmica de escenarios y evaluaron el enfoque en un sistema real de negociación bursátil (Guotai Junan Securities), en comparación con ChatGPT y con ingenieros de pruebas con experiencia. Alcanzó hasta 98,18 % de cobertura de escenarios de negocio, con una mejora promedio de 20 % a 110 %, y hasta 93,72 % de cobertura de código; además, redujo el tiempo de generación de 20 minutos a 7 segundos. **Relación con el proyecto:** Confirma que, en el sector financiero, un agente basado en LLM puede reducir el tiempo de diseño de casos sin perder cobertura, lo que respalda la meta de diseño del proyecto (20 h → 14 h, −30 %)."
        }
      ],
      "nacionales": [
        {
          "id": "AN1",
          "ambito": "nacional",
          "ref": "tataje2025",
          "autor": "Tataje Tipacti",
          "anio": "2025",
          "cita": "Tataje Tipacti, 2025",
          "tipo": "Tesis de título profesional",
          "pais": "Perú",
          "temas": [
            "T1",
            "T2",
            "T3"
          ],
          "herramientas": [
            "Selenium",
            "Appium",
            "Cucumber",
            "XRAY (Jira)"
          ],
          "usaIA": false,
          "reduccionTiempo": 50,
          "objetivo": "desarrolló e implementó un sistema automatizado de certificación de pruebas de software para mejorar la eficiencia y la cobertura en un banco que opera en un entorno multicanal.",
          "metodologia": "Siguió un enfoque mixto con diseño pre-experimental y utilizó XRAY (Jira) con marcos de automatización basados en Selenium, Appium y Cucumber.",
          "resultados": "Obtuvo una reducción del 50 % en el tiempo de ejecución de pruebas frente al método manual, además de mejor trazabilidad y menos fallos en producción.",
          "relacion": "Es el antecedente más cercano por sector y problema (pruebas bancarias manuales y lentas); su reducción del 50 % supera la meta 1 del proyecto (−27,5 % en la regresión) y la disminución de fallos en producción se relaciona con la meta de eficiencia de detección de defectos (DRE ≥ 90 %).",
          "resumen": "−50 % en el tiempo de ejecución de pruebas y menos fallos en producción",
          "variables": [
            "VI",
            "VD"
          ],
          "oe": [
            "OE2",
            "OE3"
          ],
          "indicadores": [
            "I2",
            "I4"
          ],
          "verificacion": "Texto completo (PDF del repositorio UNICA). Año de la portada (2025); el repositorio registra 2026",
          "url": "https://hdl.handle.net/20.500.13028/8275",
          "parrafo": "Tataje Tipacti (2025), en su tesis de título profesional en la Universidad Nacional San Luis Gonzaga (Perú), desarrolló e implementó un sistema automatizado de certificación de pruebas de software para mejorar la eficiencia y la cobertura en un banco que opera en un entorno multicanal. Siguió un enfoque mixto con diseño pre-experimental y utilizó XRAY (Jira) con marcos de automatización basados en Selenium, Appium y Cucumber. Obtuvo una reducción del 50 % en el tiempo de ejecución de pruebas frente al método manual, además de mejor trazabilidad y menos fallos en producción. **Relación con el proyecto:** Es el antecedente más cercano por sector y problema (pruebas bancarias manuales y lentas); su reducción del 50 % supera la meta 1 del proyecto (−27,5 % en la regresión) y la disminución de fallos en producción se relaciona con la meta de eficiencia de detección de defectos (DRE ≥ 90 %)."
        },
        {
          "id": "AN2",
          "ambito": "nacional",
          "ref": "huayta2025",
          "autor": "Huayta Ormeño",
          "anio": "2025",
          "cita": "Huayta Ormeño, 2025",
          "tipo": "Tesis de título profesional",
          "pais": "Perú",
          "temas": [
            "T1",
            "T2",
            "T3"
          ],
          "herramientas": [
            "Selenium",
            "Serenity",
            "Cucumber"
          ],
          "usaIA": false,
          "reduccionTiempo": null,
          "objetivo": "evaluó la automatización en el aseguramiento de la calidad de los flujos de productos de empresas financieras durante 2024.",
          "metodologia": "Realizó una investigación aplicada tecnológica, cuantitativa, no experimental, transversal y prospectiva, en la que automatizó flujos como el del préstamo personal con Selenium, Serenity y Cucumber.",
          "resultados": "Logró un ahorro de tiempo promedio de 20 minutos por flujo, además de mejoras en la cobertura y en la precisión de las pruebas.",
          "relacion": "Respalda que automatizar por flujo de negocio, como los 3 flujos críticos de ParaBank, reduce el tiempo de ejecución y aumenta la cobertura automatizada.",
          "resumen": "Ahorro promedio de 20 minutos por flujo financiero automatizado",
          "variables": [
            "VI",
            "VD"
          ],
          "oe": [
            "OE2"
          ],
          "indicadores": [
            "I2",
            "I3"
          ],
          "verificacion": "Texto completo (PDF del repositorio UNICA)",
          "url": "https://hdl.handle.net/20.500.13028/7482",
          "parrafo": "Huayta Ormeño (2025), en su tesis de título profesional en la Universidad Nacional San Luis Gonzaga (Perú), evaluó la automatización en el aseguramiento de la calidad de los flujos de productos de empresas financieras durante 2024. Realizó una investigación aplicada tecnológica, cuantitativa, no experimental, transversal y prospectiva, en la que automatizó flujos como el del préstamo personal con Selenium, Serenity y Cucumber. Logró un ahorro de tiempo promedio de 20 minutos por flujo, además de mejoras en la cobertura y en la precisión de las pruebas. **Relación con el proyecto:** Respalda que automatizar por flujo de negocio, como los 3 flujos críticos de ParaBank, reduce el tiempo de ejecución y aumenta la cobertura automatizada."
        },
        {
          "id": "AN3",
          "ambito": "nacional",
          "ref": "riquelmo2026",
          "autor": "Riquelmo et al.",
          "anio": "2026",
          "cita": "Riquelmo et al., 2026",
          "tipo": "Artículo de simposio",
          "pais": "Brasil",
          "temas": [
            "T1",
            "T2",
            "T3"
          ],
          "herramientas": [
            "Selenium Grid",
            "Appium",
            "Jenkins (CI/CD)"
          ],
          "usaIA": false,
          "reduccionTiempo": 40,
          "objetivo": "migraron la automatización de pruebas móviles de una institución financiera pública de Brasil desde servidores Windows a Linux para hacerla escalable.",
          "metodologia": "Realizaron un estudio de caso con Selenium Grid, Appium y pipelines de CI/CD en Jenkins, con ejecución paralela y distribuida.",
          "resultados": "Reportaron una reducción del 40 % en el tiempo de ejecución, un aumento del 25 % en la cobertura de pruebas funcionales y un ciclo de retroalimentación más corto.",
          "relacion": "Confirma en la banca latinoamericana que la ejecución automatizada en pipelines de CI reduce el tiempo y aumenta la cobertura, con una reducción mayor que la meta 1 del proyecto (−27,5 %); el proyecto aplica el mismo principio con GitHub Actions.",
          "resumen": "−40 % en el tiempo de ejecución y +25 % de cobertura funcional",
          "variables": [
            "VI",
            "VD"
          ],
          "oe": [
            "OE2"
          ],
          "indicadores": [
            "I2",
            "I3"
          ],
          "verificacion": "Solo resumen (ficha de las actas SBC)",
          "url": "https://doi.org/10.5753/sast.2026.31217",
          "parrafo": "Riquelmo et al. (2026), en un artículo del Simpósio Brasileiro de Testes de Software Sistemático e Automatizado (Brasil), migraron la automatización de pruebas móviles de una institución financiera pública de Brasil desde servidores Windows a Linux para hacerla escalable. Realizaron un estudio de caso con Selenium Grid, Appium y pipelines de CI/CD en Jenkins, con ejecución paralela y distribuida. Reportaron una reducción del 40 % en el tiempo de ejecución, un aumento del 25 % en la cobertura de pruebas funcionales y un ciclo de retroalimentación más corto. **Relación con el proyecto:** Confirma en la banca latinoamericana que la ejecución automatizada en pipelines de CI reduce el tiempo y aumenta la cobertura, con una reducción mayor que la meta 1 del proyecto (−27,5 %); el proyecto aplica el mismo principio con GitHub Actions."
        }
      ],
      "sintesis": "Los 8 antecedentes coinciden en que la automatización de pruebas, sobre todo cuando se ejecuta en integración continua, reduce el tiempo de prueba: los que reportan un porcentaje lo ubican entre 40 % y 72 % (Elsner et al., 2022; Riquelmo et al., 2026; Tataje Tipacti, 2025), por encima de la meta 1 del proyecto (−27,5 % en la regresión). Los estudios que usan IA (Ferreira et al., 2025; Xue et al., 2024) muestran que un LLM acelera el diseño de casos, pero que lo generado necesita revisión. Ninguno combina en un mismo trabajo Playwright, GitHub Actions y un agente de IA aplicado a los flujos críticos de banca digital; esa es la brecha que aborda este proyecto.",
      "tabla": [
        {
          "antecedente": "Moń y Pańczyk (2025)",
          "ambito": "Internacional · Polonia",
          "tipo": "Artículo",
          "temas": "T1",
          "herramientas": "Playwright, Cypress, Selenium",
          "resultado": "Playwright fue el más rápido en más de la mitad de los 10 casos",
          "oe": "OE2"
        },
        {
          "antecedente": "Ferreira et al. (2025)",
          "ambito": "Internacional · Portugal",
          "tipo": "Artículo de congreso",
          "temas": "T1",
          "herramientas": "Cypress, TypeScript, LLM (GPT-4 Turbo)",
          "resultado": "92 % – 95 % de los casos generados se consideraron útiles; 60 % de los scripts se usó sin cambios",
          "oe": "OE1, OE2"
        },
        {
          "antecedente": "Elsner et al. (2022)",
          "ambito": "Internacional · Alemania",
          "tipo": "Artículo de congreso",
          "temas": "T2",
          "herramientas": "Integración continua, Selección de pruebas de regresión",
          "resultado": "−72 % de tiempo de pruebas y hasta −63 % de tiempo del pipeline de CI",
          "oe": "OE2"
        },
        {
          "antecedente": "Kinsman et al. (2021)",
          "ambito": "Internacional · Australia y Estados Unidos",
          "tipo": "Artículo de congreso",
          "temas": "T2",
          "herramientas": "GitHub Actions",
          "resultado": "La adopción de GitHub Actions cambia el flujo de trabajo de los pull requests",
          "oe": "OE2"
        },
        {
          "antecedente": "Xue et al. (2024)",
          "ambito": "Internacional · China",
          "tipo": "Artículo de congreso",
          "temas": "T3",
          "herramientas": "LLM ajustados, Generación de escenarios",
          "resultado": "Diseño de casos de 20 min a 7 s, con hasta 98,18 % de cobertura de escenarios",
          "oe": "OE1"
        },
        {
          "antecedente": "Tataje Tipacti (2025)",
          "ambito": "Nacional / LatAm · Perú",
          "tipo": "Tesis de título profesional",
          "temas": "T1, T2, T3",
          "herramientas": "Selenium, Appium, Cucumber, XRAY (Jira)",
          "resultado": "−50 % en el tiempo de ejecución de pruebas y menos fallos en producción",
          "oe": "OE2, OE3"
        },
        {
          "antecedente": "Huayta Ormeño (2025)",
          "ambito": "Nacional / LatAm · Perú",
          "tipo": "Tesis de título profesional",
          "temas": "T1, T2, T3",
          "herramientas": "Selenium, Serenity, Cucumber",
          "resultado": "Ahorro promedio de 20 minutos por flujo financiero automatizado",
          "oe": "OE2"
        },
        {
          "antecedente": "Riquelmo et al. (2026)",
          "ambito": "Nacional / LatAm · Brasil",
          "tipo": "Artículo de simposio",
          "temas": "T1, T2, T3",
          "herramientas": "Selenium Grid, Appium, Jenkins (CI/CD)",
          "resultado": "−40 % en el tiempo de ejecución y +25 % de cobertura funcional",
          "oe": "OE2"
        }
      ],
      "temas": [
        {
          "id": "T1",
          "nombre": "Automatización de pruebas web o API (Playwright, Selenium, Cypress)",
          "corto": "Automatización web / API"
        },
        {
          "id": "T2",
          "nombre": "Reducción del tiempo de pruebas o de regresión con automatización o integración continua (CI)",
          "corto": "Menos tiempo de prueba / CI"
        },
        {
          "id": "T3",
          "nombre": "Pruebas de software en banca o fintech",
          "corto": "Banca y fintech"
        }
      ],
      "temaNombre": {
        "T1": "Automatización de pruebas web o API (Playwright, Selenium, Cypress)",
        "T2": "Reducción del tiempo de pruebas o de regresión con automatización o integración continua (CI)",
        "T3": "Pruebas de software en banca o fintech"
      }
    },
    "bases": {
      "intro": "Las bases teóricas se organizan según las variables del Capítulo I: la variable independiente (VI), «Agente de IA para QA (generador, automatizador, analizador de defectos, evaluador de requerimientos) + automatización Playwright / TypeScript en CI», y la variable dependiente (VD), «Eficiencia del proceso de pruebas: tiempo de diseño, tiempo de regresión, cobertura automatizada y DRE». Se apoyan en los programas de certificación del International Software Testing Qualifications Board (ISTQB), en normas ISO/IEC y en la documentación oficial de las herramientas del proyecto.",
      "vi": "Agente de IA para QA (generador, automatizador, analizador de defectos, evaluador de requerimientos) + automatización Playwright / TypeScript en CI",
      "vd": "Eficiencia del proceso de pruebas: tiempo de diseño, tiempo de regresión, cobertura automatizada y DRE",
      "VI": [
        {
          "id": "B1",
          "variable": "VI",
          "titulo": "Inteligencia artificial generativa y grandes modelos de lenguaje",
          "parrafos": [
            "La IA generativa es un «tipo de inteligencia artificial (IA) que utiliza el aprendizaje automático (AA) para generar contenidos nuevos que se asemejan a los creados por personas» (ISTQB, 2026c). Un gran modelo de lenguaje (LLM) es un «sistema de inteligencia artificial (IA) generativa entrenado con colecciones muy amplias de datos lingüísticos» (ISTQB, 2026c). El programa de certificación en pruebas de IA del ISTQB describe la IA generativa como los sistemas basados en IA especializados en crear contenido nuevo (ISTQB, 2026a).",
            "Estos modelos pueden producir alucinaciones: resultados que parecen correctos, pero que son falsos o irrelevantes para la tarea (ISTQB, 2026b). Por eso, en el proyecto todo lo que genera la IA pasa por revisión humana antes de usarse."
          ],
          "concepto": "IA que genera contenido nuevo; los LLM se entrenan con grandes volúmenes de texto y pueden alucinar.",
          "oe": [
            "OE1",
            "OE2",
            "OE3"
          ],
          "indicadores": [
            "I1",
            "I5"
          ],
          "fuentes": [
            "ISTQB, 2026a, 2026b, 2026c"
          ]
        },
        {
          "id": "B2",
          "variable": "VI",
          "titulo": "Agentes de IA",
          "parrafos": [
            "La norma ISO/IEC 22989 define al agente de IA como una entidad automatizada que percibe su entorno, responde a él y realiza acciones para alcanzar sus objetivos (ISO & IEC, 2022). El ISTQB describe a los agentes basados en LLM como aplicaciones de IA generativa diseñadas para procesar tareas definidas de forma semiautónoma o autónoma (ISTQB, 2026b), y a la IA agéntica como la extensión de estas tecnologías mediante agentes autónomos que planifican, razonan y actúan para alcanzar objetivos (ISTQB, 2026a).",
            "En el proyecto, el agente de IA para QA cumple 4 funciones —generador de casos, automatizador de casos de pruebas, analizador de defectos y evaluador de requerimientos— y cada una responde a un problema específico del Capítulo I."
          ],
          "concepto": "Entidad automatizada que percibe su entorno y actúa para lograr objetivos; en pruebas, se apoya en un LLM.",
          "oe": [
            "OE1",
            "OE2",
            "OE3"
          ],
          "indicadores": [
            "I1",
            "I4",
            "I5"
          ],
          "fuentes": [
            "ISO & IEC, 2022",
            "ISTQB, 2026a, 2026b"
          ]
        },
        {
          "id": "B3",
          "variable": "VI",
          "titulo": "Ingeniería de instrucciones (prompts) y generación de casos de prueba con IA",
          "parrafos": [
            "Una instrucción (prompt) es la «entrada en lenguaje natural proporcionada para educir respuesta específica de la IA generativa y grandes modelos de lenguaje» (ISTQB, 2026c). Como la respuesta depende de cómo se redacta la instrucción, el programa CT-GenAI del ISTQB aborda la ingeniería de instrucciones aplicada a las tareas de prueba (ISTQB, 2026b).",
            "Según ese programa, los LLM ayudan a generar casos de prueba y a proponer objetivos de prueba a partir de requisitos e historias de usuario; también generan procedimientos manuales y scripts automatizados a partir de casos estructurados, y crean datos de prueba sintéticos representativos que preservan la privacidad (ISTQB, 2026b). Estudios industriales confirman este uso en pruebas de aceptación (Ferreira et al., 2025) y en software financiero (Xue et al., 2024)."
          ],
          "concepto": "Instrucciones en lenguaje natural que guían al LLM para generar casos, scripts y datos sintéticos.",
          "oe": [
            "OE1",
            "OE2"
          ],
          "indicadores": [
            "I1",
            "I5"
          ],
          "fuentes": [
            "Ferreira et al., 2025",
            "ISTQB, 2026b, 2026c",
            "Xue et al., 2024"
          ]
        },
        {
          "id": "B4",
          "variable": "VI",
          "titulo": "Automatización de pruebas: pirámide, arquitectura y patrón Page Object",
          "parrafos": [
            "La automatización de pruebas es la «conversión de las actividades de prueba en operaciones automáticas» (ISTQB, 2026c). Entre sus beneficios, el ISTQB destaca el tiempo que se ahorra al reducir el trabajo manual repetitivo, como la ejecución de pruebas de regresión (ISTQB, 2024b).",
            "La pirámide de pruebas es un «modelo gráfico que representa la relación de la cantidad de pruebas por nivel, con más cantidad en la parte inferior que en la superior» (ISTQB, 2026c), y muestra que las pruebas pueden tener distinta granularidad (ISTQB, 2024b). En el proyecto, los casos automatizados se reparten entre pruebas de API y pruebas de extremo a extremo (E2E) de la interfaz.",
            "El programa CTAL-TAE propone una arquitectura genérica de automatización de pruebas (gTAA) con capacidades de generación, definición, ejecución y adaptación de pruebas; la adaptación conecta la automatización con el sistema bajo prueba mediante APIs, protocolos y servicios (ISTQB, 2024a). Para la interfaz, el patrón Page Object crea una clase por página, de modo que un cambio en la estructura del sistema se corrige en un solo lugar (ISTQB, 2024a); Playwright lo recomienda para simplificar la escritura y el mantenimiento de las pruebas (Microsoft, s. f.-b)."
          ],
          "concepto": "Convertir actividades de prueba en operaciones automáticas, organizadas por niveles y con código mantenible.",
          "oe": [
            "OE2"
          ],
          "indicadores": [
            "I2",
            "I3"
          ],
          "fuentes": [
            "ISTQB, 2024a, 2024b, 2026c",
            "Microsoft, s. f.-b"
          ]
        },
        {
          "id": "B5",
          "variable": "VI",
          "titulo": "Playwright con TypeScript para pruebas E2E y de API",
          "parrafos": [
            "Playwright es un framework de Microsoft para automatizar pruebas web de extremo a extremo; además, permite acceder a la API REST de la aplicación para probarla directamente (Microsoft, s. f.-a). En una comparación experimental con Cypress y Selenium, fue la herramienta más rápida en la mayoría de los casos evaluados (Moń & Pańczyk, 2025).",
            "En el proyecto, Playwright con TypeScript automatiza los 18 casos de los 3 flujos críticos, tanto en la interfaz como en la API."
          ],
          "concepto": "Framework para pruebas E2E y de API; base técnica del automatizador de casos.",
          "oe": [
            "OE2"
          ],
          "indicadores": [
            "I2",
            "I3"
          ],
          "fuentes": [
            "Microsoft, s. f.-a",
            "Moń & Pańczyk, 2025"
          ]
        },
        {
          "id": "B6",
          "variable": "VI",
          "titulo": "Integración continua con GitHub Actions",
          "parrafos": [
            "La integración continua es un «procedimiento automatizado de desarrollo de software que fusiona, integra y prueba todos los cambios tan pronto como son confirmados» (ISTQB, 2026c). El ISTQB señala que, donde se usa integración continua, es buena práctica incluir pruebas de regresión automatizadas (ISTQB, 2024b), y que las pruebas automatizadas son candidatas ideales para ejecutarse en pipelines porque corren sin supervisión (ISTQB, 2024a).",
            "GitHub Actions es una plataforma de integración y entrega continua (CI/CD) que automatiza la construcción, las pruebas y el despliegue; sus flujos de trabajo (workflows) son procesos automatizados configurables que ejecutan uno o más trabajos (GitHub, s. f.-b), y pueden construir el código del repositorio y ejecutar sus pruebas (GitHub, s. f.-a). Playwright puede ejecutarse en cualquier proveedor de CI y ofrece un flujo de GitHub Actions que corre las pruebas en cada push y pull request (Microsoft, s. f.-c). La adopción de esta plataforma en proyectos reales ha sido estudiada a gran escala (Kinsman et al., 2021)."
          ],
          "concepto": "Ejecutar automáticamente las pruebas en cada cambio; GitHub Actions es la plataforma de CI del proyecto.",
          "oe": [
            "OE2"
          ],
          "indicadores": [
            "I2"
          ],
          "fuentes": [
            "GitHub, s. f.-a, s. f.-b",
            "ISTQB, 2024a, 2024b, 2026c",
            "Kinsman et al., 2021",
            "Microsoft, s. f.-c"
          ]
        }
      ],
      "VD": [
        {
          "id": "B7",
          "variable": "VD",
          "titulo": "Calidad del producto de software (ISO/IEC 25010)",
          "parrafos": [
            "La norma ISO/IEC 25010:2023 define un modelo de calidad del producto aplicable a productos de software y de tecnologías de la información y comunicación; el modelo se compone de nueve características que se dividen en subcaracterísticas (ISO & IEC, 2023). Frente a la edición de 2011, incorpora la seguridad física (safety) como característica y reemplaza la usabilidad y la portabilidad por la capacidad de interacción y la flexibilidad (ISO & IEC, 2023).",
            "En el proyecto, las pruebas funcionales de UI y de API de los 3 flujos críticos evalúan principalmente la adecuación funcional, y la medición de tiempos de respuesta de la API se relaciona con la eficiencia de desempeño."
          ],
          "concepto": "Modelo de nueve características de calidad que orienta qué se prueba en cada flujo.",
          "oe": [
            "OE3"
          ],
          "indicadores": [
            "I4"
          ],
          "fuentes": [
            "ISO & IEC, 2023"
          ]
        },
        {
          "id": "B8",
          "variable": "VD",
          "titulo": "Proceso de pruebas (ISTQB e ISO/IEC/IEEE 29119)",
          "parrafos": [
            "El ISTQB organiza el proceso de pruebas en grupos de actividades: planificación, monitoreo y control, análisis, diseño, implementación, ejecución y cierre de las pruebas (ISTQB, 2024b). La norma ISO/IEC/IEEE 29119-1 establece los conceptos generales de las pruebas de software para toda la serie 29119 (ISO, IEC & IEEE, 2022).",
            "En el proyecto, la IA interviene en el análisis y el diseño (evaluación de requerimientos y generación de casos), y la automatización en la implementación y la ejecución; por eso la eficiencia del proceso se mide en tiempo de diseño y en tiempo de regresión."
          ],
          "concepto": "Actividades del proceso de pruebas donde se mide el efecto de la IA y la automatización.",
          "oe": [
            "OE1",
            "OE2"
          ],
          "indicadores": [
            "I1",
            "I2"
          ],
          "fuentes": [
            "ISO, IEC & IEEE, 2022",
            "ISTQB, 2024b"
          ]
        },
        {
          "id": "B9",
          "variable": "VD",
          "titulo": "Pruebas de regresión",
          "parrafos": [
            "La prueba de regresión es un «tipo de prueba relacionada con el cambio para detectar si se han introducido o descubierto defectos en zonas no modificadas del software» (ISTQB, 2026c). Confirma que un cambio no causó consecuencias adversas y, como se repite tras cada cambio, es una fuerte candidata a la automatización (ISTQB, 2024b).",
            "En ParaBank, un ciclo de regresión manual dura 4 días; la meta 1 del proyecto lo reduce a ≤ 2,9 días (−27,5 %) con 18 de 60 casos automatizados."
          ],
          "concepto": "Prueba que se repite en cada cambio; su duración es el indicador central del proyecto.",
          "oe": [
            "OE2"
          ],
          "indicadores": [
            "I2"
          ],
          "fuentes": [
            "ISTQB, 2024b, 2026c"
          ]
        },
        {
          "id": "B10",
          "variable": "VD",
          "titulo": "Pruebas basadas en riesgo",
          "parrafos": [
            "La prueba basada en el riesgo es un «enfoque de prueba en el que la gestión, selección, priorización y uso de las actividades y recursos de la prueba se basan en los tipos y niveles de riesgo correspondientes» (ISTQB, 2026c). El ISTQB la describe como el enfoque en el que las actividades de prueba se seleccionan, priorizan y gestionan a partir del análisis y el control del riesgo (ISTQB, 2024b), y la norma ISO/IEC/IEEE 29119-1 la presenta como el enfoque recomendado para definir la estrategia de pruebas y priorizarlas (ISO, IEC & IEEE, 2022).",
            "El proyecto aplica este enfoque al concentrar el alcance en los 3 flujos críticos de banca digital y al priorizar los casos que se automatizan según los riesgos de producto y de proyecto registrados."
          ],
          "concepto": "Priorizar qué probar y qué automatizar según el riesgo de cada flujo.",
          "oe": [
            "OE2"
          ],
          "indicadores": [
            "I3"
          ],
          "fuentes": [
            "ISO, IEC & IEEE, 2022",
            "ISTQB, 2024b, 2026c"
          ]
        },
        {
          "id": "B11",
          "variable": "VD",
          "titulo": "Métricas del proceso de pruebas: detección de defectos, cobertura y tiempo",
          "parrafos": [
            "El ISTQB usa métricas de defectos para controlar las pruebas (ISTQB, 2024b); una de ellas es el porcentaje de detección de defectos (PDD), que divide los defectos encontrados por un nivel de prueba entre los encontrados por ese nivel y por cualquier otro medio posterior (ISTQB, 2026c). En el proyecto, el indicador de eficiencia de detección de defectos (DRE) se calcula de esa forma, con una meta ≥ 90 %.",
            "La cobertura es el «grado en que los elementos de cobertura especificados son practicados por un juego de pruebas, expresado como porcentaje» (ISTQB, 2026c); el proyecto la aplica a la automatización: 18 de 60 casos (30 %). Los indicadores de tiempo de diseño y de regresión miden el ahorro que el ISTQB atribuye a la automatización (ISTQB, 2024b)."
          ],
          "concepto": "Indicadores con los que se mide la VD: tiempos, cobertura automatizada y detección de defectos.",
          "oe": [
            "OE1",
            "OE2",
            "OE3"
          ],
          "indicadores": [
            "I1",
            "I2",
            "I3",
            "I4"
          ],
          "fuentes": [
            "ISTQB, 2024b, 2026c"
          ]
        }
      ],
      "tabla": [
        {
          "variable": "VI",
          "base": "Inteligencia artificial generativa y grandes modelos de lenguaje",
          "concepto": "IA que genera contenido nuevo; los LLM se entrenan con grandes volúmenes de texto y pueden alucinar.",
          "oe": "OE1, OE2, OE3",
          "indicadores": "I1, I5",
          "fuentes": "ISTQB, 2026a, 2026b, 2026c"
        },
        {
          "variable": "VI",
          "base": "Agentes de IA",
          "concepto": "Entidad automatizada que percibe su entorno y actúa para lograr objetivos; en pruebas, se apoya en un LLM.",
          "oe": "OE1, OE2, OE3",
          "indicadores": "I1, I4, I5",
          "fuentes": "ISO & IEC, 2022; ISTQB, 2026a, 2026b"
        },
        {
          "variable": "VI",
          "base": "Ingeniería de instrucciones (prompts) y generación de casos de prueba con IA",
          "concepto": "Instrucciones en lenguaje natural que guían al LLM para generar casos, scripts y datos sintéticos.",
          "oe": "OE1, OE2",
          "indicadores": "I1, I5",
          "fuentes": "Ferreira et al., 2025; ISTQB, 2026b, 2026c; Xue et al., 2024"
        },
        {
          "variable": "VI",
          "base": "Automatización de pruebas: pirámide, arquitectura y patrón Page Object",
          "concepto": "Convertir actividades de prueba en operaciones automáticas, organizadas por niveles y con código mantenible.",
          "oe": "OE2",
          "indicadores": "I2, I3",
          "fuentes": "ISTQB, 2024a, 2024b, 2026c; Microsoft, s. f.-b"
        },
        {
          "variable": "VI",
          "base": "Playwright con TypeScript para pruebas E2E y de API",
          "concepto": "Framework para pruebas E2E y de API; base técnica del automatizador de casos.",
          "oe": "OE2",
          "indicadores": "I2, I3",
          "fuentes": "Microsoft, s. f.-a; Moń & Pańczyk, 2025"
        },
        {
          "variable": "VI",
          "base": "Integración continua con GitHub Actions",
          "concepto": "Ejecutar automáticamente las pruebas en cada cambio; GitHub Actions es la plataforma de CI del proyecto.",
          "oe": "OE2",
          "indicadores": "I2",
          "fuentes": "GitHub, s. f.-a, s. f.-b; ISTQB, 2024a, 2024b, 2026c; Kinsman et al., 2021; Microsoft, s. f.-c"
        },
        {
          "variable": "VD",
          "base": "Calidad del producto de software (ISO/IEC 25010)",
          "concepto": "Modelo de nueve características de calidad que orienta qué se prueba en cada flujo.",
          "oe": "OE3",
          "indicadores": "I4",
          "fuentes": "ISO & IEC, 2023"
        },
        {
          "variable": "VD",
          "base": "Proceso de pruebas (ISTQB e ISO/IEC/IEEE 29119)",
          "concepto": "Actividades del proceso de pruebas donde se mide el efecto de la IA y la automatización.",
          "oe": "OE1, OE2",
          "indicadores": "I1, I2",
          "fuentes": "ISO, IEC & IEEE, 2022; ISTQB, 2024b"
        },
        {
          "variable": "VD",
          "base": "Pruebas de regresión",
          "concepto": "Prueba que se repite en cada cambio; su duración es el indicador central del proyecto.",
          "oe": "OE2",
          "indicadores": "I2",
          "fuentes": "ISTQB, 2024b, 2026c"
        },
        {
          "variable": "VD",
          "base": "Pruebas basadas en riesgo",
          "concepto": "Priorizar qué probar y qué automatizar según el riesgo de cada flujo.",
          "oe": "OE2",
          "indicadores": "I3",
          "fuentes": "ISO, IEC & IEEE, 2022; ISTQB, 2024b, 2026c"
        },
        {
          "variable": "VD",
          "base": "Métricas del proceso de pruebas: detección de defectos, cobertura y tiempo",
          "concepto": "Indicadores con los que se mide la VD: tiempos, cobertura automatizada y detección de defectos.",
          "oe": "OE1, OE2, OE3",
          "indicadores": "I1, I2, I3, I4",
          "fuentes": "ISTQB, 2024b, 2026c"
        }
      ]
    },
    "terminos": {
      "intro": "Las definiciones provienen del glosario del ISTQB en su versión en español (ISTQB, 2026c), salvo la de cobertura automatizada, que es una definición operacional del equipo basada en ese glosario.",
      "lista": [
        {
          "termino": "Agente de IA",
          "istqb": "agente inteligente",
          "operacional": false,
          "definicion": "«Programa autónomo que orienta su actividad hacia la consecución de objetivos mediante observaciones y acciones» (ISTQB, 2026c).",
          "nota": "El glosario del ISTQB lo registra como «agente inteligente»."
        },
        {
          "termino": "Cobertura automatizada",
          "istqb": "cobertura",
          "operacional": true,
          "definicion": "Porcentaje de los casos de prueba diseñados que se ejecutan de forma automatizada: casos automatizados / casos diseñados × 100.",
          "nota": "Definición operacional del equipo, basada en el término «cobertura»: «grado en que los elementos de cobertura especificados son practicados por un juego de pruebas, expresado como porcentaje» (ISTQB, 2026c)."
        },
        {
          "termino": "Datos sintéticos",
          "istqb": "datos de prueba sintéticos",
          "operacional": false,
          "definicion": "«Datos de prueba creados o generados sin utilizar datos de producción» (ISTQB, 2026c).",
          "nota": ""
        },
        {
          "termino": "Defecto",
          "istqb": "defecto",
          "operacional": false,
          "definicion": "«Imperfección o deficiencia en un producto de trabajo que implica que no cumpla con los requisitos o las especificaciones, o que dificulte su uso previsto» (ISTQB, 2026c).",
          "nota": ""
        },
        {
          "termino": "DRE",
          "istqb": "porcentaje de detección de defectos (PDD)",
          "operacional": false,
          "definicion": "Eficiencia de detección de defectos. «Es el número de defectos encontrados por un nivel de prueba, dividido por el número encontrado por ese nivel de prueba y cualquier otro medio posterior» (ISTQB, 2026c).",
          "nota": "El glosario del ISTQB lo registra como «porcentaje de detección de defectos (PDD)»."
        },
        {
          "termino": "IA generativa",
          "istqb": "IA generativa",
          "operacional": false,
          "definicion": "«Tipo de inteligencia artificial (IA) que utiliza el aprendizaje automático (AA) para generar contenidos nuevos que se asemejan a los creados por personas» (ISTQB, 2026c).",
          "nota": ""
        },
        {
          "termino": "LLM",
          "istqb": "gran modelo de lenguaje",
          "operacional": false,
          "definicion": "Gran modelo de lenguaje (large language model). «Sistema de inteligencia artificial (IA) generativa entrenado con colecciones muy amplias de datos lingüísticos» (ISTQB, 2026c).",
          "nota": ""
        },
        {
          "termino": "Prompt",
          "istqb": "instrucción",
          "operacional": false,
          "definicion": "Instrucción. «Entrada en lenguaje natural proporcionada para educir respuesta específica de la IA generativa y grandes modelos de lenguaje» (ISTQB, 2026c).",
          "nota": ""
        },
        {
          "termino": "Prueba basada en riesgo",
          "istqb": "prueba basada en el riesgo",
          "operacional": false,
          "definicion": "«Enfoque de prueba en el que la gestión, selección, priorización y uso de las actividades y recursos de la prueba se basan en los tipos y niveles de riesgo correspondientes» (ISTQB, 2026c).",
          "nota": ""
        }
      ]
    },
    "referencias": [
      {
        "id": "elsner2022",
        "apa": "Elsner, D., Wuersching, R., Schnappinger, M., Pretschner, A., Graber, M., Dammer, R., & Reimer, S. (2022). Build system aware multi-language regression test selection in continuous integration. En Proceedings of the 44th International Conference on Software Engineering: Software Engineering in Practice (pp. 87–96). ACM.",
        "url": "https://doi.org/10.1145/3510457.3513078",
        "verificacion": "Solo resumen"
      },
      {
        "id": "ferreira2025",
        "apa": "Ferreira, M., Viegas, L., Faria, J. P., & Lima, B. (2025). Acceptance test generation with large language models: An industrial case study. En 2025 IEEE/ACM International Conference on Automation of Software Test (AST) (pp. 1–11). IEEE.",
        "url": "https://doi.org/10.1109/AST66626.2025.00007",
        "verificacion": "Texto completo (preprint)"
      },
      {
        "id": "gh-ci",
        "apa": "GitHub. (s. f.-a). Continuous integration. GitHub Docs. Recuperado el 15 de diciembre de 2026, de",
        "url": "https://docs.github.com/en/actions/get-started/continuous-integration",
        "verificacion": "Texto completo"
      },
      {
        "id": "gh-actions",
        "apa": "GitHub. (s. f.-b). Understanding GitHub Actions. GitHub Docs. Recuperado el 15 de diciembre de 2026, de",
        "url": "https://docs.github.com/en/actions/get-started/understand-github-actions",
        "verificacion": "Texto completo"
      },
      {
        "id": "huayta2025",
        "apa": "Huayta Ormeño, N. P. (2025). Automation en quality assurance de flujos de productos de empresas financieras: Un enfoque práctico [Tesis de título profesional, Universidad Nacional San Luis Gonzaga]. Repositorio Institucional UNICA.",
        "url": "https://hdl.handle.net/20.500.13028/7482",
        "verificacion": "Texto completo"
      },
      {
        "id": "iso22989",
        "apa": "International Organization for Standardization & International Electrotechnical Commission. (2022). Information technology — Artificial intelligence — Artificial intelligence concepts and terminology (ISO/IEC Standard No. 22989:2022).",
        "url": "https://www.iso.org/standard/74296.html",
        "verificacion": "Catálogo y vista previa (norma de pago)"
      },
      {
        "id": "iso25010",
        "apa": "International Organization for Standardization & International Electrotechnical Commission. (2023). Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model (ISO/IEC Standard No. 25010:2023).",
        "url": "https://www.iso.org/standard/78176.html",
        "verificacion": "Catálogo y vista previa (norma de pago)"
      },
      {
        "id": "iso29119",
        "apa": "International Organization for Standardization, International Electrotechnical Commission, & Institute of Electrical and Electronics Engineers. (2022). Software and systems engineering — Software testing — Part 1: General concepts (ISO/IEC/IEEE Standard No. 29119-1:2022).",
        "url": "https://www.iso.org/standard/81291.html",
        "verificacion": "Catálogo y vista previa (norma de pago)"
      },
      {
        "id": "istqb-tae",
        "apa": "International Software Testing Qualifications Board. (2024a). Certified Tester Advanced Level Test Automation Engineering syllabus (Versión 2.0).",
        "url": "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTAL-TAE_Syllabus_v2.0.pdf",
        "verificacion": "Texto completo"
      },
      {
        "id": "istqb-ctfl",
        "apa": "International Software Testing Qualifications Board. (2024b). Certified Tester Foundation Level syllabus (Versión 4.0.1).",
        "url": "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf",
        "verificacion": "Texto completo"
      },
      {
        "id": "istqb-ctai",
        "apa": "International Software Testing Qualifications Board. (2026a). Certified Tester AI Testing syllabus (Versión 2.0).",
        "url": "https://istqb.org/wp-content/uploads/2026/05/ISTQB-_CTAI_Syllabus_v2.0_Release.pdf",
        "verificacion": "Texto completo"
      },
      {
        "id": "istqb-genai",
        "apa": "International Software Testing Qualifications Board. (2026b). Certified Tester Specialist Level syllabus – Testing with generative AI (CT-GenAI) (Versión 1.1).",
        "url": "https://istqb.org/certifications/gen-ai/",
        "verificacion": "Texto completo"
      },
      {
        "id": "istqb-glosario",
        "apa": "International Software Testing Qualifications Board. (2026c). ISTQB® Glossary (Versión de la aplicación 4.8.2) [Glosario en línea]. Recuperado el 15 de diciembre de 2026, de",
        "url": "https://glossary.istqb.org",
        "verificacion": "Entradas verificadas en la API pública del glosario"
      },
      {
        "id": "kinsman2021",
        "apa": "Kinsman, T., Wessel, M., Gerosa, M. A., & Treude, C. (2021). How do software developers use GitHub Actions to automate their workflows? En 2021 IEEE/ACM 18th International Conference on Mining Software Repositories (MSR) (pp. 420–431). IEEE.",
        "url": "https://doi.org/10.1109/MSR52588.2021.00054",
        "verificacion": "Texto completo (preprint)"
      },
      {
        "id": "pw-api",
        "apa": "Microsoft. (s. f.-a). API testing. Playwright. Recuperado el 15 de diciembre de 2026, de",
        "url": "https://playwright.dev/docs/api-testing",
        "verificacion": "Texto completo"
      },
      {
        "id": "pw-pom",
        "apa": "Microsoft. (s. f.-b). Page object models. Playwright. Recuperado el 15 de diciembre de 2026, de",
        "url": "https://playwright.dev/docs/pom",
        "verificacion": "Texto completo"
      },
      {
        "id": "pw-ci",
        "apa": "Microsoft. (s. f.-c). Setting up CI. Playwright. Recuperado el 15 de diciembre de 2026, de",
        "url": "https://playwright.dev/docs/ci-intro",
        "verificacion": "Texto completo"
      },
      {
        "id": "mon2025",
        "apa": "Moń, M., & Pańczyk, B. (2025). A comparative analysis of web application test automation tools. Journal of Computer Sciences Institute, 35, 159–165.",
        "url": "https://doi.org/10.35784/jcsi.7119",
        "verificacion": "Texto completo"
      },
      {
        "id": "riquelmo2026",
        "apa": "Riquelmo, J., da Silva, E. G., da Silva, M. T., Rodrigues, E. de M., & Bernardino, M. (2026). Enabling scalable mobile test automation on Linux: A case study in a public financial institution. En Anais do Simpósio Brasileiro de Testes de Software Sistemático e Automatizado (SAST) (pp. 119–128). SBC.",
        "url": "https://doi.org/10.5753/sast.2026.31217",
        "verificacion": "Solo resumen"
      },
      {
        "id": "tataje2025",
        "apa": "Tataje Tipacti, G. A. (2025). Automatización del proceso de certificación de pruebas de software para mejorar la eficiencia y cobertura en un entorno multicanal: Caso un banco 2024 [Tesis de título profesional, Universidad Nacional San Luis Gonzaga]. Repositorio Institucional UNICA.",
        "url": "https://hdl.handle.net/20.500.13028/8275",
        "verificacion": "Texto completo; año de la portada"
      },
      {
        "id": "xue2024",
        "apa": "Xue, Z., Li, L., Tian, S., Chen, X., Li, P., Chen, L., Jiang, T., & Zhang, M. (2024). LLM4Fin: Fully automating LLM-powered test case generation for FinTech software acceptance testing. En Proceedings of the 33rd ACM SIGSOFT International Symposium on Software Testing and Analysis (pp. 1643–1655). ACM.",
        "url": "https://doi.org/10.1145/3650212.3680388",
        "verificacion": "Texto completo"
      }
    ],
    "trazabilidad": {
      "oe": [
        {
          "id": "OE1",
          "texto": "Reducir el tiempo de diseño de casos de 20 h a 14 h (−30 %)."
        },
        {
          "id": "OE2",
          "texto": "Automatizar el 30 % de los casos (18/60) y reducir la regresión de 4 a ≤ 2,9 días."
        },
        {
          "id": "OE3",
          "texto": "Alcanzar una eficiencia de detección de defectos (DRE) ≥ 90 %."
        }
      ],
      "indicadores": [
        {
          "id": "I1",
          "nombre": "Tiempo de diseño de casos"
        },
        {
          "id": "I2",
          "nombre": "Tiempo del ciclo de regresión"
        },
        {
          "id": "I3",
          "nombre": "Cobertura automatizada"
        },
        {
          "id": "I4",
          "nombre": "Eficiencia de detección (DRE)"
        },
        {
          "id": "I5",
          "nombre": "Casos de IA aceptados en revisión"
        }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = MARCO_TEORICO;
  else root.MARCO_TEORICO = MARCO_TEORICO;
})(typeof globalThis !== 'undefined' ? globalThis : this);
