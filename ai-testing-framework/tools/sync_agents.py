#!/usr/bin/env python3
"""Sincroniza skills, subagentes y contexto del framework hacia los clientes de IA (Claude Code y Copilot).

  node ai-testing-framework/aiqe.mjs sync_agents              # todos los destinos
  node ai-testing-framework/aiqe.mjs sync_agents --target copilot|claude|mcp

Fuente (editable, en ai-testing-framework/): skills/*/SKILL.md, agents/*.md (frontmatter: name, description,
tools) y context/*.md (frontmatter: load: always|manual).

Destinos GENERADOS en la RAÍZ del repositorio (no editar a mano; llevan la marca de generado):
  claude  -> .claude/skills/*/SKILL.md, .claude/agents/*.md, ai-testing-framework/CLAUDE.framework.md
             (el CLAUDE.md de la raíz es del equipo: solo lo importa con @ai-testing-framework/CLAUDE.framework.md)
  copilot -> .github/agents/*.agent.md, .github/instructions/*.instructions.md, .github/prompts/*.prompt.md,
             .github/copilot-instructions.md   (.github/workflows/ NO se toca)
  mcp     -> .mcp.json (Claude Code) y .vscode/mcp.json (Copilot): servidor playwright-test

Los archivos generados que ya no tienen fuente (p. ej. una skill borrada) se eliminan, pero solo si llevan la marca.
"""
import argparse, json, re, sys
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

ROOT = Path(__file__).resolve().parent.parent   # ai-testing-framework/
REPO = ROOT.parent                               # raíz del repositorio
FW = ROOT.name                                   # "ai-testing-framework"
MARK_PREFIX = "<!-- GENERADO por "
MARK = (f"{MARK_PREFIX}{FW}/tools/sync_agents.py - editar {FW}/skills/, {FW}/agents/ o {FW}/context/ "
        f"y regenerar con: node {FW}/aiqe.mjs sync_agents -->")
# Herramientas (nombres de la fuente) -> Copilot. Ajustar si tu versión de Copilot usa otros nombres.
COPILOT_TOOLS = {"Edit": "editFiles", "Read": "codebase", "Grep": "search", "Glob": "search", "Write": "editFiles", "Bash": "runCommands"}
# Copilot: el contexto "always" se aplica a archivos del framework (no al resto del repo: docs/, replica-web/).
COPILOT_APPLY_TO = f"{FW}/**"

# Servidores MCP. Rutas relativas a la raíz del repo (Claude Code) o a ${workspaceFolder} (VS Code).
# Requiere `npm install` en ai-testing-framework/web.
PW_CLI = f"{FW}/web/node_modules/@playwright/test/cli.js"
PW_CONFIG = f"{FW}/web/playwright.config.ts"
# Futuro (móvil): servidor appium-mcp (Node >= 24.22.1). Cuando exista la app, agregarlo aquí, p. ej.:
#   "appium-mcp": {"command": "npx", "args": ["-y", "appium-mcp@latest"]}
MCP_SERVERS = {
    "playwright-test": {"command": "node", "args": [PW_CLI, "run-test-mcp-server", "-c", PW_CONFIG]},
}

ID = "HU-01"
PROMPTS = {  # nombre -> (ref | None, descripción, instrucción);  ref = "skill:<n>" | "agent:<n>"
    "traer-hu": (None, "Trae una HU de Jira (por HU-XX o por clave) y la analiza",
                 f"Ejecuta `node {FW}/aiqe.mjs fetch_hu ${{input:ref:HU-04}}` y luego analiza la HU resultante con la skill `analizar-hu`."),
    "mapa-jira": (None, "Muestra qué ticket de Jira corresponde a cada HU de ParaBank (solo lectura)",
                  f"Ejecuta `node {FW}/aiqe.mjs jira_hu listar` y muestra la tabla HU-XX → clave de Jira → estado."),
    "analizar-hu": ("skill:analizar-hu", "Analiza una HU (historial primero), ambigüedades, CA propuestos y preguntas al PO",
                    f"Analiza la HU ${{input:hu:{FW}/backlog/{ID}.md}}. Empieza con `node {FW}/aiqe.mjs history lookup`."),
    "generar-spec": ("skill:redactar-spec", "Genera la spec de una HU que pasó la compuerta",
                     f"Genera la especificación de ${{input:id:{ID}}}; verifica `history gate` primero."),
    "revisar-spec": ("agent:spec-reviewer", "Revisa la spec de una HU (subagente independiente)",
                     f"Revisa la especificación de ${{input:id:{ID}}}."),
    "estrategia-qa": ("skill:estrategia-qa", "Define la estrategia y plan de pruebas (spec aprobada)",
                      f"Define la estrategia y plan de pruebas de ${{input:id:{ID}}}."),
    "revisar-qa": ("agent:qa-reviewer", "Revisa el plan de QA o los casos de prueba (subagente independiente)",
                   f"Revisa la etapa ${{input:etapa:qa-plan o test-cases}} de ${{input:id:{ID}}}."),
    "disenar-casos": ("skill:disenar-casos", "Diseña casos y data (catálogo primero; EP, BVA, estados, pairwise)",
                      f"Diseña los casos de prueba y la data de ${{input:id:{ID}}}."),
    "refinar-casos": ("skill:refinar-casos", "Revisa contigo los casos: diferencias, dónde corregir, aplica y pide aprobación",
                      f"Revisemos los casos de ${{input:id:{ID}}}. Pregúntame qué casos tienen diferencias y dónde modificar."),
    "automatizacion": ("skill:estrategia-automatizacion", "Propone qué casos son manuales y cuáles automatizados (web, API o móvil)",
                       f"Propón qué casos aprobados de ${{input:id:{ID}}} se ejecutan manualmente y cuáles se automatizan."),
    "automatizar-web": ("skill:automatizar-casos", "Automatiza casos web (UI/E2E) en Playwright + Cucumber (playwright-bdd)",
                        f"Automatiza los casos web aceptados de ${{input:id:{ID}}} siguiendo la skill `automation-web`."),
    "automatizar-api": ("skill:automatizar-casos", "Automatiza casos de API en Playwright + Cucumber (playwright-bdd)",
                        f"Automatiza los casos de API aceptados de ${{input:id:{ID}}} siguiendo la skill `automation-api`."),
    "automatizar-movil": ("skill:automatizar-casos", "Automatiza casos móviles en Appium + Cucumber + TestNG (requiere la app)",
                          f"Automatiza los casos móviles aceptados de ${{input:id:{ID}}} siguiendo la skill `automation-movil`."),
    "performance": ("skill:performance-k6", "Pruebas de performance con k6 (smoke en el sitio público; carga solo en la réplica)",
                    f"Prepara y verifica las pruebas de performance de ${{input:id:{ID}}} siguiendo la skill `performance-k6`. "
                    "Ejecuta con carga solo si te lo autorizo."),
    "autocorregir-scripts": ("agent:qa-healer", "Ejecuta y autocorrige scripts Playwright rotos por cambios en la app (subagente)",
                             f"Ejecuta los scripts de ${{input:id:{ID}}} y corrige los que fallen por cambios en la aplicación."),
    "integrar-automatizacion": ("agent:automation-integrator", "Revisa el PR e integra la automatización en una rama de integración (nunca main) (subagente)",
                                f"Revisa el PR de la automatización de ${{input:id:{ID}}} e intégrala en la rama de integración siguiendo "
                                f"`{FW}/context/automation.md`. No toques `main`: el pase a PROD es aprobación humana. Simulación primero."),
    "publicar-testplan": ("skill:publicar-testplan", "Publica en Jira el Plan de Pruebas con subtareas de estrategia y casos",
                          f"Publica en Jira el Plan de Pruebas de ${{input:id:{ID}}} con `node {FW}/aiqe.mjs testplan` (simulación primero). "
                          "Estrategia a Listo con qa-plan aprobado; casos En curso→Listo con test-cases aprobado; inactivos los `active:false`."),
    "publicar-xray": ("skill:publicar-xray", "(EN PAUSA) Publica en Xray los casos aprobados (Manual o Gherkin)",
                      f"Publica en Xray los casos aprobados de ${{input:id:{ID}}}. Pregúntame el formato. "
                      "(Nota: publicar-xray está en pausa; confirma conmigo antes de usarla en lugar de publicar-testplan.)"),
    "flujo-completo": ("skill:orquestar-qa", "Orquesta el flujo completo etapa por etapa (análisis → spec → QA → casos → automatización → publicación)",
                       f"Orquesta el flujo completo de {FW}/context/workflow.md para ${{input:id:{ID}}}: ubica el estado, respeta las compuertas, "
                       "carga la skill de cada etapa, invoca los subagentes de revisión y detente en cada aprobación humana. "
                       "Ante preguntas bloqueantes, detente y entrégalas."),
}

GUIDE = f"""Framework de agentes de QA (base: AGENTQE / AIQE) adaptado a **ParaBank** (web + API hoy; móvil en esqueleto). Responde siempre en español. Las reglas del `CLAUDE.md` de la raíz (proyecto, datos sintéticos, forma de trabajo) tienen prioridad.

- Todo se ejecuta **desde la raíz del repositorio**. Herramientas Python con el lanzador multiplataforma: `node {FW}/aiqe.mjs <herramienta> …` (Windows, Mac y Linux).
- Arquitectura: **un bucle** orquesta **skills** (el *cómo* de cada etapa, en `{FW}/skills/`) y **tools** (`{FW}/tools/*.py`, el *qué* y los límites duros: compuertas y `--apply`), e invoca **subagentes** solo para revisión independiente (`spec-reviewer`, `qa-reviewer`, `automation-integrator`) y autocorrección en paralelo (`qa-healer`). La skill `orquestar-qa` conduce el flujo.
- Flujo (skills salvo donde diga *subagente*): `analizar-hu` → `redactar-spec` → *subagente* `spec-reviewer` → `estrategia-qa` → *subagente* `qa-reviewer` → `disenar-casos` → *subagente* `qa-reviewer` → `refinar-casos` → `estrategia-automatizacion` → `automatizar-casos` (web/API: `automation-web`/`automation-api`; móvil: `automation-movil`; performance: `performance-k6`; → *subagente* `qa-healer` si fallan) → `integrar-automatizacion` → `publicar-testplan`, con aprobación humana entre etapas (`history approve`). `integrar-automatizacion` (con el subagente `automation-integrator`, que revisa el PR) integra en la rama de integración `qa/automation`, nunca en `main`, hasta la aprobación humana del pase a PROD. `publicar-testplan` publica en Jira Cloud un **Plan de Pruebas**; `publicar-xray` queda **en pausa**. Detalle en `{FW}/context/workflow.md`.
- Nunca apruebes en nombre del humano ni uses `--apply` al publicar sin su confirmación.
- Conexión con Jira (solo lectura): `node {FW}/aiqe.mjs verificar_jira`.
- HU de entrada: en Jira (proyecto APQ) con título «Parabank: HU-XX · Texto» → `node {FW}/aiqe.mjs fetch_hu HU-XX` (→ `{FW}/backlog/HU-XX.md`; el ID siempre es HU-XX y la clave de Jira se resuelve con `jira_hu`). Jira es la única fuente de las HU. Credenciales en `{FW}/.env` (**nunca** leas, imprimas ni pegues `.env`).
- **Antes de analizar** una HU: `node {FW}/aiqe.mjs history lookup {FW}/backlog/<ID>.md` y sigue `{FW}/context/token-policy.md`.
- Criterios y estándares al analizar/especificar: `{FW}/context/hu-quality-criteria.md`, `{FW}/context/qa-standards.md`.
- Fuente de verdad: `{FW}/skills/`, `{FW}/agents/` y `{FW}/context/`. Tras editarlos: `node {FW}/aiqe.mjs sync_agents`.
"""

written = set()


def split_fm(text):
    m = re.match(r"---\r?\n(.*?)\r?\n---\r?\n(.*)", text, re.S)
    return dict(l.split(": ", 1) for l in m.group(1).splitlines() if ": " in l), m.group(2)


def write(path, content):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    written.add(path.resolve())
    print("✔", path.relative_to(REPO).as_posix())


def prune(folder, pattern):
    """Borra archivos generados (con la marca) que ya no tienen fuente. Nunca toca archivos sin la marca."""
    if not folder.exists():
        return
    for f in folder.glob(pattern):
        if f.is_file() and f.resolve() not in written and MARK_PREFIX in f.read_text(encoding="utf-8", errors="ignore"):
            f.unlink()
            print("✘", f.relative_to(REPO).as_posix(), "(sin fuente: eliminado)")
            if f.parent != folder and not any(f.parent.iterdir()):
                f.parent.rmdir()


def agents():
    for f in sorted((ROOT / "agents").glob("*.md")):
        yield split_fm(f.read_text(encoding="utf-8"))


def always_context():
    for f in sorted((ROOT / "context").glob("*.md")):
        fm, body = split_fm(f.read_text(encoding="utf-8"))
        if fm.get("load") == "always":
            yield f, body


def skills():
    for f in sorted((ROOT / "skills").glob("*/SKILL.md")):
        yield f.parent.name, f.read_text(encoding="utf-8")


def copilot():
    gh = REPO / ".github"
    for fm, body in agents():
        tools = sorted({COPILOT_TOOLS[t.strip()] for t in fm.get("tools", "").split(",") if t.strip() in COPILOT_TOOLS})
        d = fm["description"].replace("'", "''")
        write(gh / "agents" / f"{fm['name']}.agent.md",
              f"---\nname: {fm['name']}\ndescription: '{d}'\ntools: [{', '.join(repr(t) for t in tools)}]\n---\n{MARK}\n{body}")
    for f, body in always_context():
        write(gh / "instructions" / f"{f.stem}.instructions.md", f"---\napplyTo: \"{COPILOT_APPLY_TO}\"\n---\n{MARK}\n{body}")
    for name, (ref, desc, prompt) in PROMPTS.items():
        if ref and ref.startswith("agent:"):
            role = f"Actúa con el rol del subagente definido en `.github/agents/{ref[6:]}.agent.md`.\n\n"
        elif ref and ref.startswith("skill:"):
            role = f"Sigue el procedimiento de la skill `{FW}/skills/{ref[6:]}/SKILL.md` (léela).\n\n"
        else:
            role = ""
        d = desc.replace("'", "''")
        write(gh / "prompts" / f"{name}.prompt.md", f"---\nmode: agent\ndescription: '{d}'\n---\n{MARK}\n{role}{prompt}\n")
    cmds = ", ".join(f"`/{n}`" for n in PROMPTS)
    write(gh / "copilot-instructions.md",
          f"{MARK}\n# Instrucciones del repositorio (ParaBank · ai-testing-framework)\n\n{GUIDE}- Prompts: {cmds}.\n")
    prune(gh / "agents", "*.agent.md")
    prune(gh / "instructions", "*.instructions.md")
    prune(gh / "prompts", "*.prompt.md")


def claude():
    for name, text in skills():
        fm, body = split_fm(text)
        head = "\n".join(f"{k}: {v}" for k, v in fm.items())
        write(REPO / ".claude" / "skills" / name / "SKILL.md", f"---\n{head}\n---\n{MARK}\n{body}")
    for fm, body in agents():
        head = "\n".join(f"{k}: {v}" for k, v in fm.items())
        write(REPO / ".claude" / "agents" / f"{fm['name']}.md", f"---\n{head}\n---\n{MARK}\n{body}")
    write(ROOT / "CLAUDE.framework.md",
          f"{MARK}\n# ai-testing-framework (agentes de QA)\n\n{GUIDE}- Skills en `.claude/skills/`; subagentes en `.claude/agents/` (raíz del repo).\n")
    prune(REPO / ".claude" / "skills", "*/SKILL.md")
    prune(REPO / ".claude" / "agents", "*.md")


def mcp():
    def dump(obj):
        return json.dumps(obj, ensure_ascii=False, indent=2) + "\n"
    vscode = {n: {"type": "stdio", "command": s["command"],
                  "args": [f"${{workspaceFolder}}/{a}" if a.startswith(f"{FW}/") else a for a in s["args"]]}
              for n, s in MCP_SERVERS.items()}
    # JSON no admite comentarios y los clientes validan el esquema: sin marca. Se regeneran completos.
    write(REPO / ".mcp.json", dump({"mcpServers": MCP_SERVERS}))
    write(REPO / ".vscode" / "mcp.json", dump({"servers": vscode}))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--target", choices=["copilot", "claude", "mcp"])
    t = ap.parse_args().target
    if t in (None, "copilot"): copilot()
    if t in (None, "claude"): claude()
    if t in (None, "mcp"): mcp()
