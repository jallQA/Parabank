# language: es
# ESQUELETO: escenario de ejemplo de la estructura móvil. Lleva @pendiente porque aún no existe la app
# (.apk/.app); por eso queda fuera de la ejecución por defecto (ver cucumber.filter.tags en pom.xml).
# Cuando exista la app: se quita @pendiente, se implementan los steps y se ejecuta con
#   mvn test -Dcucumber.filter.tags="@framework and @movil"
@framework @movil @pendiente
Característica: Verificación del framework móvil

  Escenario: La app de ParaBank muestra la pantalla de ingreso
    Dado que abro la app de ParaBank
    Entonces veo la pantalla de ingreso de clientes
