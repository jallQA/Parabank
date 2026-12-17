package pe.parabank.movil.support;

import io.appium.java_client.AppiumDriver;
import io.qameta.allure.Allure;
import io.qameta.allure.AttachmentOptions;
import org.openqa.selenium.OutputType;

import java.io.ByteArrayInputStream;
import java.util.Set;

/**
 * Evidencia para Allure, igual que en web (variable EVIDENCIA):
 *  - acciones (por defecto): captura tras cada acción (tocar, escribir…) como sub-paso, y al final de cada paso.
 *  - pasos:                  solo al final de cada paso Gherkin.
 *  - fallos:                 solo cuando el paso falla.
 * Video: variable VIDEO = on (por defecto) | retain-on-failure | off (ver hooks/Hooks.java).
 */
public final class Evidencia {

    private static final Set<String> MODOS = Set.of("acciones", "pasos", "fallos");
    private static final Set<String> MODOS_VIDEO = Set.of("on", "retain-on-failure", "off");

    private Evidencia() {}

    public static String modo() {
        String m = Config.opcional("EVIDENCIA", "acciones").toLowerCase();
        return MODOS.contains(m) ? m : "acciones";
    }

    public static String modoVideo() {
        String m = Config.opcional("VIDEO", "on").toLowerCase();
        return MODOS_VIDEO.contains(m) ? m : "on";
    }

    /** Ejecuta una acción como sub-paso de Allure y, en modo "acciones", adjunta la captura resultante. */
    public static void accion(AppiumDriver driver, String descripcion, Runnable accion) {
        Allure.step(descripcion, () -> {
            accion.run();
            if ("acciones".equals(modo())) capturar(driver, descripcion);
        });
    }

    /** Adjunta una captura al paso en curso. Nunca hace fallar la prueba. */
    public static void capturar(AppiumDriver driver, String titulo) {
        try {
            byte[] png = driver.getScreenshotAs(OutputType.BYTES);
            Allure.attachment(titulo, "image/png", new ByteArrayInputStream(png), AttachmentOptions.withFileExtension("png"));
        } catch (RuntimeException e) {
            Allure.attachment(titulo + " (sin captura)", "No se pudo capturar la evidencia: " + e.getMessage());
        }
    }
}
