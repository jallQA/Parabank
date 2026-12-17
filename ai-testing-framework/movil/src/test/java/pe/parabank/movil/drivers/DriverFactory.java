package pe.parabank.movil.drivers;

import io.appium.java_client.AppiumDriver;
import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;
import io.appium.java_client.ios.IOSDriver;
import io.appium.java_client.ios.options.XCUITestOptions;
import pe.parabank.movil.support.Config;

import java.net.URI;
import java.net.URL;
import java.nio.file.Path;
import java.time.Duration;

/**
 * Crea y guarda (por hilo) el driver de Appium según PLATFORM:
 *  - android: UiAutomator2 + APP_PATH (.apk). Windows, Mac o Linux.
 *  - ios: XCUITest + APP_PATH (.app de simulador o .ipa). Solo macOS con Xcode.
 */
public final class DriverFactory {

    private static final ThreadLocal<AppiumDriver> DRIVER = new ThreadLocal<>();

    private DriverFactory() {}

    public static AppiumDriver driver() {
        AppiumDriver d = DRIVER.get();
        if (d == null) throw new IllegalStateException("El driver no está iniciado (¿el escenario tiene el tag @movil?)");
        return d;
    }

    public static void iniciar() {
        URL servidor = url(Config.opcional("APPIUM_URL", "http://127.0.0.1:4723"));
        String app = Path.of(Config.requerido("APP_PATH")).toAbsolutePath().toString();
        Duration espera = Duration.ofSeconds(Long.parseLong(Config.opcional("NEW_COMMAND_TIMEOUT", "120")));

        AppiumDriver d = switch (Config.plataforma()) {
            case "android" -> new AndroidDriver(servidor, new UiAutomator2Options()
                    .setApp(app)
                    .setDeviceName(Config.opcional("DEVICE_NAME", "Android Emulator"))
                    .setNewCommandTimeout(espera)
                    .setAutoGrantPermissions(true));
            case "ios" -> new IOSDriver(servidor, opcionesIos(app, espera));
            default -> throw new IllegalStateException("PLATFORM debe ser android o ios");
        };
        DRIVER.set(d);
    }

    private static XCUITestOptions opcionesIos(String app, Duration espera) {
        XCUITestOptions o = new XCUITestOptions()
                .setApp(app)
                .setDeviceName(Config.opcional("DEVICE_NAME", "iPhone 16"))
                .setNewCommandTimeout(espera);
        String version = Config.opcional("PLATFORM_VERSION", null);
        return version == null ? o : o.setPlatformVersion(version);
    }

    public static void cerrar() {
        AppiumDriver d = DRIVER.get();
        if (d != null) {
            try {
                d.quit();
            } finally {
                DRIVER.remove();
            }
        }
    }

    private static URL url(String texto) {
        try {
            return URI.create(texto).toURL();
        } catch (Exception e) {
            throw new IllegalStateException("APPIUM_URL no es una URL válida", e);
        }
    }
}
