package pe.parabank.movil.hooks;

import io.appium.java_client.AppiumDriver;
import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.AndroidStartScreenRecordingOptions;
import io.appium.java_client.ios.IOSDriver;
import io.appium.java_client.ios.IOSStartScreenRecordingOptions;
import io.cucumber.java.After;
import io.cucumber.java.AfterStep;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import pe.parabank.movil.drivers.DriverFactory;
import pe.parabank.movil.support.Evidencia;

import java.time.Duration;
import java.util.Base64;

/**
 * Ciclo de vida por escenario @movil: driver, grabación de video y evidencia por paso (como en web).
 * Video: Android usa la grabación de adb (máx. 30 min); iOS requiere ffmpeg instalado en el Mac.
 */
public class Hooks {

    private static final Duration LIMITE_VIDEO = Duration.ofMinutes(30);
    private boolean grabando;

    @Before("@movil")
    public void iniciar() {
        DriverFactory.iniciar();
        grabando = false;
        if (!"off".equals(Evidencia.modoVideo())) {
            try {
                AppiumDriver d = DriverFactory.driver();
                if (d instanceof AndroidDriver android) {
                    android.startRecordingScreen(AndroidStartScreenRecordingOptions.startScreenRecordingOptions()
                            .withTimeLimit(LIMITE_VIDEO));
                    grabando = true;
                } else if (d instanceof IOSDriver ios) {
                    ios.startRecordingScreen(IOSStartScreenRecordingOptions.startScreenRecordingOptions()
                            .withTimeLimit(LIMITE_VIDEO));
                    grabando = true;
                }
            } catch (RuntimeException e) {
                // Sin video no se detiene la prueba (p. ej. falta ffmpeg en iOS).
                System.err.println("No se pudo iniciar la grabación de video: " + e.getMessage());
            }
        }
    }

    @AfterStep("@movil")
    public void evidenciaPorPaso(Scenario escenario) {
        String modo = Evidencia.modo();
        if ("fallos".equals(modo) && !escenario.isFailed()) return;
        Evidencia.capturar(DriverFactory.driver(), "Estado final del paso");
    }

    @After("@movil")
    public void finalizar(Scenario escenario) {
        try {
            if (grabando) {
                String base64 = detenerGrabacion(DriverFactory.driver());
                boolean adjuntar = "on".equals(Evidencia.modoVideo())
                        || ("retain-on-failure".equals(Evidencia.modoVideo()) && escenario.isFailed());
                if (adjuntar && base64 != null && !base64.isEmpty()) {
                    escenario.attach(Base64.getMimeDecoder().decode(base64), "video/mp4", "video");
                }
            }
        } catch (RuntimeException e) {
            System.err.println("No se pudo adjuntar el video: " + e.getMessage());
        } finally {
            DriverFactory.cerrar();
        }
    }

    private static String detenerGrabacion(AppiumDriver d) {
        if (d instanceof AndroidDriver android) return android.stopRecordingScreen();
        if (d instanceof IOSDriver ios) return ios.stopRecordingScreen();
        return null;
    }
}
