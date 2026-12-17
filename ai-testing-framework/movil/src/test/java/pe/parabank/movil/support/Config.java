package pe.parabank.movil.support;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Properties;

/**
 * Configuración del ambiente móvil. Prioridad: variable de entorno > propiedad del sistema (-D) > movil.properties.
 * Plantilla: movil.properties.example (movil.properties no se versiona). Nunca se imprimen valores.
 */
public final class Config {

    private static final Properties ARCHIVO = new Properties();

    static {
        Path p = Path.of("movil.properties");
        if (Files.exists(p)) {
            try (InputStream in = Files.newInputStream(p)) {
                ARCHIVO.load(in);
            } catch (IOException e) {
                throw new IllegalStateException("No se pudo leer movil.properties", e);
            }
        }
    }

    private Config() {}

    public static String opcional(String nombre, String porDefecto) {
        String v = System.getenv(nombre);
        if (v == null || v.isBlank()) v = System.getProperty(nombre);
        if (v == null || v.isBlank()) v = ARCHIVO.getProperty(nombre);
        return (v == null || v.isBlank()) ? porDefecto : v.trim();
    }

    public static String requerido(String nombre) {
        String v = opcional(nombre, null);
        if (v == null) {
            throw new IllegalStateException("Falta la variable \"" + nombre
                    + "\". Agrégala en movil.properties (ver movil.properties.example) o como variable de entorno.");
        }
        return v;
    }

    /** android | ios */
    public static String plataforma() {
        return opcional("PLATFORM", "android").toLowerCase();
    }
}
