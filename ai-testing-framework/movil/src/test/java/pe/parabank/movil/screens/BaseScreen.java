package pe.parabank.movil.screens;

import io.appium.java_client.AppiumDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import pe.parabank.movil.drivers.DriverFactory;
import pe.parabank.movil.support.Evidencia;

import java.time.Duration;

/**
 * Screen Object base (equivalente móvil del BasePage web). Cada pantalla extiende esta clase y separa
 * sus secciones: Localizadores (privados) · Acciones · Validaciones. Localizadores preferidos:
 * accessibility id (AppiumBy.accessibilityId) e id de recurso; XPath solo si no hay alternativa.
 * Toda interacción pasa por tocar/escribir para que cada acción quede en Allure con su captura.
 */
public abstract class BaseScreen {

    protected final AppiumDriver driver;
    private final WebDriverWait espera;

    protected BaseScreen() {
        this.driver = DriverFactory.driver();
        this.espera = new WebDriverWait(driver, Duration.ofSeconds(15));
    }

    protected WebElement visible(By localizador) {
        return espera.until(ExpectedConditions.visibilityOfElementLocated(localizador));
    }

    protected void tocar(By localizador, String descripcion) {
        Evidencia.accion(driver, "Tocar " + descripcion,
                () -> espera.until(ExpectedConditions.elementToBeClickable(localizador)).click());
    }

    protected void escribir(By localizador, String texto, String descripcion) {
        escribir(localizador, texto, descripcion, false);
    }

    /** {@code sensible = true} oculta el valor en el nombre del paso (contraseñas, PIN…). */
    protected void escribir(By localizador, String texto, String descripcion, boolean sensible) {
        String valor = sensible ? "••••" : "\"" + texto + "\"";
        Evidencia.accion(driver, "Escribir " + valor + " en " + descripcion, () -> {
            WebElement e = visible(localizador);
            e.clear();
            e.sendKeys(texto);
        });
    }
}
