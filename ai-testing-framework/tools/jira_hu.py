#!/usr/bin/env python3
"""Convención de ParaBank en Jira: el título de cada HU es «Parabank: HU-XX · Texto».

El framework usa HU-XX como ID (backlog/HU-XX.md, casos TC-HUXX-…, tags @HU-XX, historial) y la clave de
Jira (p. ej. APQ-301) solo para hablar con Jira. Así el ID es estable y las HU de
ParaBank se distinguen de otros tickets del mismo proyecto.

  node ai-testing-framework/aiqe.mjs jira_hu listar            # HU de ParaBank en Jira (solo lectura)
  node ai-testing-framework/aiqe.mjs jira_hu clave HU-04        # clave de Jira de una HU (solo lectura)

Resolución de HU-XX → clave (clave_jira): 1) línea «**Fuente:** Jira · …/browse/CLAVE» de backlog/HU-XX.md
(sin red); 2) búsqueda en Jira por el título (solo lectura). Una clave de Jira se devuelve tal cual.
"""
import argparse, functools, json, os, re, sys, urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import net  # noqa: E402
from env import ROOT, load_env  # noqa: E402

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

TITULO = re.compile(r"^\s*Parabank\s*:\s*(HU-\d+)\b", re.I)
ES_HU = re.compile(r"^HU-\d+$", re.I)
CLAVE_JIRA = re.compile(r"^[A-Z][A-Z0-9_]+-\d+$")
FUENTE = re.compile(r"^\*\*Fuente:\*\*\s*Jira\s*·\s*\S*/browse/([A-Z][A-Z0-9_]+-\d+)", re.M)


def hu_de_titulo(titulo):
    """'Parabank: HU-04 · Transferencia…' → 'HU-04' (None si no sigue la convención)."""
    m = TITULO.match(titulo or "")
    return m.group(1).upper() if m else None


def es_id_hu(i):
    return bool(ES_HU.match(i or ""))


def clave_en_backlog(i):
    """Clave de Jira registrada en backlog/<i>.md por fetch_hu (sin red)."""
    f = ROOT / "backlog" / f"{i.upper()}.md"
    if not f.exists():
        return None
    m = FUENTE.search(f.read_text(encoding="utf-8"))
    return m.group(1) if m else None


def buscar(proyecto=None):
    """{HU-XX: [{key, titulo, estado}]} de los tickets de Jira que siguen la convención (solo lectura)."""
    load_env()
    proyecto = proyecto or os.environ.get("JIRA_PROJECT", "").strip()
    jql = 'summary ~ "Parabank"' + (f' AND project = "{proyecto}"' if proyecto else "") + " ORDER BY key ASC"
    res, token = {}, None
    while True:
        q = {"jql": jql, "maxResults": 100, "fields": "summary,status"}
        if token:
            q["nextPageToken"] = token
        data = net.request_json("GET", f"{net.jira_base()}/rest/api/3/search/jql?{urllib.parse.urlencode(q)}", net.jira_headers())
        for it in data.get("issues", []):
            f = it.get("fields", {})
            hu = hu_de_titulo(f.get("summary"))
            if hu:
                res.setdefault(hu, []).append({"key": it["key"], "titulo": f.get("summary"),
                                               "estado": (f.get("status") or {}).get("name")})
        token = data.get("nextPageToken")
        if not token or data.get("isLast", True):
            break
    return res


@functools.lru_cache(maxsize=None)
def clave_jira(i, red=True):
    """Clave de Jira para un ID del framework (HU-XX o clave). None si una HU-XX aún no está en Jira."""
    i = (i or "").strip().upper()
    if not es_id_hu(i):
        return i if CLAVE_JIRA.match(i) and not i.startswith("ADO-") else None
    k = clave_en_backlog(i)
    if k or not red:
        return k
    encontrados = buscar().get(i, [])
    if len(encontrados) > 1:
        raise SystemExit(f"{i} aparece en varios tickets de Jira: {', '.join(e['key'] for e in encontrados)}. Deja uno solo con ese título.")
    return encontrados[0]["key"] if encontrados else None


def historia_jira(i):
    """Como clave_jira, pero si Jira no está disponible avisa y devuelve None (no corta flujos locales)."""
    try:
        return clave_jira(i)
    except SystemExit as e:
        print(f"Aviso: no se pudo resolver la clave de Jira de {i} ({e}). Se continúa sin enlace a la historia.", file=sys.stderr)
        return None


def proyecto_de(i):
    """Proyecto de Jira para un ID: JIRA_PROJECT, o el prefijo de su clave de Jira, o el prefijo del ID."""
    return os.environ.get("JIRA_PROJECT", "").strip() or (historia_jira(i) or i).split("-")[0]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="c", required=True)
    s = sp.add_parser("listar"); s.add_argument("--proyecto")
    s = sp.add_parser("clave"); s.add_argument("id")
    a = ap.parse_args()
    if a.c == "listar":
        res = buscar(a.proyecto)
        filas = [{"hu": hu, **e, "en_backlog": clave_en_backlog(hu) == e["key"]} for hu in sorted(res) for e in res[hu]]
        print(json.dumps(filas, ensure_ascii=False, indent=2))
        dup = [hu for hu, l in res.items() if len(l) > 1]
        if dup:
            print(f"Atención: títulos duplicados para {', '.join(dup)}", file=sys.stderr)
            sys.exit(1)
    else:
        k = clave_jira(a.id)
        if not k:
            sys.exit(f"{a.id}: no hay un ticket en Jira con el título «Parabank: {a.id.upper()} · …»")
        print(k)


if __name__ == "__main__":
    main()
