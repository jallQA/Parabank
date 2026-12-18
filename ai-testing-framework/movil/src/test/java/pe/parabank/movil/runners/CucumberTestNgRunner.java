package pe.parabank.movil.runners;

import io.cucumber.testng.AbstractTestNGCucumberTests;
import io.cucumber.testng.CucumberOptions;

/**
 * Ejecuta con TestNG los escenarios Gherkin de src/test/resources/features (secuencial: un dispositivo).
 * Filtro por tags: -Dcucumber.filter.tags="@HU-04 and @movil" (por defecto: not @pendiente, ver pom.xml).
 */
@CucumberOptions(
        features = "src/test/resources/features",
        glue = {"pe.parabank.movil.steps", "pe.parabank.movil.hooks"},
        plugin = {
                "pretty",
                "io.qameta.allure.cucumber7jvm.AllureCucumber7Jvm",
                // JSON de Cucumber: insumo para registrar resultados en Jira (testplan.py result) o, si se retoma, en Xray.
                "json:target/cucumber.json"
        },
        monochrome = true
)
public class CucumberTestNgRunner extends AbstractTestNGCucumberTests {
}
