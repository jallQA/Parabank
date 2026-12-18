# language: es
# Flujo de negocio: registro · HU-01 (Jira APQ-11). Casos «Automatizar» de nivel API de
# ai-testing-framework/testcases/HU-01/automation.md (alternativa B). Contrato: specs/HU-01/api.yaml.
# Solo réplica local (R-8): requiere API_BASE_URL e INTERNAL_API_KEY en web/.env.dev. {ts} = sufijo único.
@registro @api
Característica: API interna de registro de clientes

  Antecedentes:
    Dado que la API interna de la réplica está disponible

  @HU-01 @TC-HU01-CA14-01 @seguridad @regresion
  Escenario: API: registro exitoso responde 201 sin devolver la contraseña
    Cuando envío el registro por API con el Username "hu01_ca14_01_{ts}" y la contraseña "Clave123"
    Entonces la respuesta tiene código 201
    Y la respuesta cumple el esquema Customer del contrato
    Y la respuesta no incluye la contraseña ni el Username
    Y el login por API con el Username "hu01_ca14_01_{ts}" y la contraseña "Clave123" responde 200

  @HU-01 @TC-HU01-CA15-01 @regresion
  Escenario: API: Username existente (igual) responde 409
    Dado que existe un cliente con el Username "hu01_ca15_01_{ts}" y la contraseña "Previa123" creado por API
    Cuando envío el registro por API con el Username "hu01_ca15_01_{ts}" y la contraseña "Intento456"
    Entonces la respuesta tiene código 409
    Y el login por API con el Username "hu01_ca15_01_{ts}" y la contraseña "Intento456" responde 401

  @HU-01 @TC-HU01-CA15-02 @regresion
  Escenario: API: Username existente (solo difiere en mayúsculas) responde 409
    Dado que existe un cliente con el Username "hu01_ca15_02_{ts}" y la contraseña "Previa123" creado por la pantalla de registro
    Cuando envío el registro por API con el Username "HU01_CA15_02_{ts}" y la contraseña "Intento456"
    Entonces la respuesta tiene código 409
    Y el login por API con el Username "HU01_CA15_02_{ts}" y la contraseña "Intento456" responde 401

  @HU-01 @TC-HU01-CA15-03 @regresion
  Escenario: API: Username existente (con espacios al inicio y al final) responde 409
    Dado que existe un cliente con el Username "hu01_ca15_03_{ts}" y la contraseña "Previa123" creado por la pantalla de registro
    Cuando envío el registro por API con el Username "  hu01_ca15_03_{ts}  " y la contraseña "Intento456"
    Entonces la respuesta tiene código 409
    Y el login por API con el Username "hu01_ca15_03_{ts}" y la contraseña "Intento456" responde 401

  @HU-01 @regresion
  Esquema del escenario: API: falta <campo> responde 400
    Cuando envío el registro por API sin el campo "<campo>", con el Username "<username>" y la contraseña "Clave123"
    Entonces la respuesta tiene código 400
    Y el login por API con el Username "<username>" y la contraseña "Clave123" responde 401

    @TC-HU01-CA16-01
    Ejemplos:
      | campo     | username          |
      | firstName | hu01_ca16_01_{ts} |

    @TC-HU01-CA16-02
    Ejemplos:
      | campo    | username          |
      | lastName | hu01_ca16_02_{ts} |

    @TC-HU01-CA16-03
    Ejemplos:
      | campo          | username          |
      | address.street | hu01_ca16_03_{ts} |

    @TC-HU01-CA16-04
    Ejemplos:
      | campo        | username          |
      | address.city | hu01_ca16_04_{ts} |

    @TC-HU01-CA16-05
    Ejemplos:
      | campo         | username          |
      | address.state | hu01_ca16_05_{ts} |

    @TC-HU01-CA16-06
    Ejemplos:
      | campo           | username          |
      | address.zipCode | hu01_ca16_06_{ts} |

    @TC-HU01-CA16-07
    Ejemplos:
      | campo | username          |
      | ssn   | hu01_ca16_07_{ts} |

  @HU-01 @regresion
  Esquema del escenario: API: falta <campo> responde 400
    Cuando envío el registro por API sin el campo "<campo>", con el Username "<username>" y la contraseña "Clave123"
    Entonces la respuesta tiene código 400
    Y el código 400 es el resultado observable de que no se creó el cliente

    @TC-HU01-CA16-08
    Ejemplos:
      | campo    | username          |
      | username | hu01_ca16_08_{ts} |

    @TC-HU01-CA16-09
    Ejemplos:
      | campo    | username          |
      | password | hu01_ca16_09_{ts} |

  @HU-01 @TC-HU01-RN12-01 @regresion
  Escenario: API: contraseña de 3 caracteres se acepta porque la API no exige mínimo
    Cuando envío el registro por API con el Username "hu01_rn12_01_{ts}" y la contraseña "abc"
    Entonces la respuesta tiene código 201
    Y el login por API con el Username "hu01_rn12_01_{ts}" y la contraseña "abc" responde 200
