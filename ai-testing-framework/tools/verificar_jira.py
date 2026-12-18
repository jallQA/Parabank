#!/usr/bin/env python3
"""Verificación de SOLO LECTURA de la conexión con Jira Cloud y de la configuración del Plan de Pruebas.

  node ai-testing-framework/aiqe.mjs verificar_jira

Solo hace peticiones GET. Nunca imprime el token, el email ni la URL del sitio. Comprueba:
  1. Autenticación (usuario de la cuenta).
  2. Proyectos visibles y JIRA_PROJECT (si está definido).
  3. Tipos de issue del Plan de Pruebas (JIRA_TESTPLAN_ISSUETYPE, JIRA_SUBTASK_ISSUETYPE).
  4. Estados del workflow (JIRA_STATUS_ENCURSO / LISTO / INACTIVO).
  5. Campo personalizado JIRA_RESULTADO_FIELD.
Con JIRA_PROJECT definido, 3 y 4 se validan dentro del proyecto; sin él, en todo el sitio.
Las variables aún no disponibles (JIRA_PROJECT, JIRA_RESULTADO_FIELD) se informan como PENDIENTES, no como error.
Exit 0 si no hay errores (puede haber pendientes); 1 si algo configurado no existe en Jira.
"""
import os, sys, urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import net  # noqa: E402
from env import load_env  # noqa: E402

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

errores, pendientes = [], []


def ok(msg): print(f"  ✔ {msg}")
def info(msg): print(f"  · {msg}")
def pendiente(var, msg):
    pendientes.append(var)
    print(f"  ⏳ {var} pendiente: {msg}")
def mal(var, msg):
    errores.append(var)
    print(f"  ✘ {msg}  → revisa {var}")


def comparar(var, disponibles, donde):
    nombre = os.environ.get(var, "").strip()
    if not nombre:
        pendiente(var, "sin valor en .env")
    elif nombre in disponibles:
        ok(f"{var} = «{nombre}» existe {donde}")
    else:
        mal(var, f"{var} = «{nombre}» no existe {donde}. Disponibles: {', '.join(sorted(d for d in disponibles if d))}")


def main():
    load_env()
    base, h = net.jira_base(), net.jira_headers()
    get = lambda ruta: net.request_json("GET", base + ruta, h)

    print("1. Autenticación")
    yo = get("/rest/api/3/myself")
    ok(f"conectado como: {yo.get('displayName', '(sin nombre)')} (cuenta {'activa' if yo.get('active') else 'inactiva'})")

    print("2. Proyectos")
    proyectos = get("/rest/api/3/project/search?maxResults=50").get("values", [])
    if proyectos:
        info("visibles para tu cuenta: " + " · ".join(f"{p.get('key')} ({p.get('name')})" for p in proyectos))
    else:
        info("tu cuenta no ve ningún proyecto (¿permisos de Browse Projects?)")
    clave = os.environ.get("JIRA_PROJECT", "").strip()
    proj = None
    if not clave:
        pendiente("JIRA_PROJECT", "mientras tanto testplan usa el prefijo de la clave de la HU (p. ej. ABC-12 → ABC)")
    else:
        proj = get(f"/rest/api/3/project/{urllib.parse.quote(clave)}")
        ok(f"JIRA_PROJECT = {proj.get('key')} · {proj.get('name')}")

    print("3. Tipos de issue del Plan de Pruebas" + (f" (en {clave})" if proj else " (en todo el sitio)"))
    tipos = {t.get("name") for t in (proj.get("issueTypes", []) if proj else get("/rest/api/3/issuetype"))}
    donde = f"en {clave}" if proj else "en el sitio"
    for var in ("JIRA_TESTPLAN_ISSUETYPE", "JIRA_SUBTASK_ISSUETYPE"):
        comparar(var, tipos, donde)

    print("4. Estados del workflow" + (f" (en {clave})" if proj else " (en todo el sitio)"))
    if proj:
        estados = {s.get("name") for t in get(f"/rest/api/3/project/{urllib.parse.quote(clave)}/statuses") for s in t.get("statuses", [])}
    else:
        estados = {s.get("name") for s in get("/rest/api/3/status")}
    for var in ("JIRA_STATUS_ENCURSO", "JIRA_STATUS_LISTO", "JIRA_STATUS_INACTIVO"):
        comparar(var, estados, donde)

    print("5. Campo Resultado")
    campos = {f.get("id"): f.get("name") for f in get("/rest/api/3/field")}
    candidatos = [f"{i} «{n}»" for i, n in campos.items() if n and ("result" in n.lower()) and str(i).startswith("customfield_")]
    campo = os.environ.get("JIRA_RESULTADO_FIELD", "").strip()
    if not campo:
        pendiente("JIRA_RESULTADO_FIELD", "solo se necesita para registrar Exitoso/Fallido (testplan result --apply)"
                  + (f". Candidatos en tu Jira: {', '.join(candidatos)}" if candidatos else ". No hay ningún campo «Resultado» creado aún"))
    elif campo in campos:
        ok(f"JIRA_RESULTADO_FIELD = {campo} («{campos[campo]}»)")
    else:
        mal("JIRA_RESULTADO_FIELD", f"{campo} no existe" + (f". Candidatos: {', '.join(candidatos)}" if candidatos else ""))

    print()
    if errores:
        print(f"Resultado: revisar {len(errores)} variable(s): {', '.join(errores)}.")
    else:
        print("Resultado: conexión OK y la configuración definida existe en Jira."
              + (f" Pendientes (no bloquean la simulación): {', '.join(pendientes)}." if pendientes else ""))
    return 1 if errores else 0


if __name__ == "__main__":
    sys.exit(main())
