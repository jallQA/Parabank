#!/usr/bin/env node
// Lanzador multiplataforma de las herramientas Python del framework (Windows, Mac y Linux; bash,
// zsh, PowerShell o CMD). Se ejecuta desde la RAÍZ del repositorio:
//
//   node ai-testing-framework/aiqe.mjs <herramienta> [argumentos]
//
//   history      historial, compuertas y aprobaciones      (tools/history.py)
//   fetch_hu     trae HU de Jira / Azure DevOps              (tools/fetch_hu.py)
//   push_hu      sube la HU final a Jira                     (tools/push_hu.py)
//   verificar_jira  conexión y configuración de Jira, solo lectura (tools/verificar_jira.py)
//   jira_hu      mapa HU-XX ↔ clave de Jira por título «Parabank: HU-XX · …» (tools/jira_hu.py)
//   techniques   BVA, particiones, estados, pairwise         (tools/techniques.py)
//   testcases    valida/renderiza casos; Xray (en pausa)     (tools/testcases.py)
//   testplan     Plan de Pruebas en Jira                     (tools/testplan.py)
//   sync_agents  regenera .claude/, .github/ y .mcp.json     (tools/sync_agents.py)
//   test         pruebas de las herramientas (unittest)
//
// Busca Python 3 como python3, python o py -3 (en Windows, "python3" puede ser el alias de la tienda).
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const fw = path.dirname(fileURLToPath(import.meta.url));
const [herramienta, ...args] = process.argv.slice(2);

if (!herramienta || herramienta === '-h' || herramienta === '--help') {
  console.log('Uso: node ai-testing-framework/aiqe.mjs <herramienta> [argumentos]\n' +
    'Herramientas: history · fetch_hu · push_hu · verificar_jira · jira_hu · techniques · testcases · testplan · sync_agents · test');
  process.exit(herramienta ? 0 : 2);
}

function buscarPython() {
  const candidatos = process.platform === 'win32'
    ? [['python'], ['py', '-3'], ['python3']]
    : [['python3'], ['python']];
  for (const [cmd, ...pre] of candidatos) {
    const r = spawnSync(cmd, [...pre, '--version'], { encoding: 'utf-8' });
    if (r.status === 0 && /Python 3\.(9|[1-9]\d)/.test(`${r.stdout}${r.stderr}`)) return [cmd, pre];
  }
  console.error('No se encontró Python ≥ 3.9 (python3, python o py -3). Instálalo y vuelve a intentar.');
  process.exit(127);
}

let pyArgs;
if (herramienta === 'test') {
  pyArgs = ['-m', 'unittest', 'discover', '-s', path.join(fw, 'tests'), ...args];
} else {
  const script = path.join(fw, 'tools', `${herramienta.replace(/\.py$/, '')}.py`);
  if (!existsSync(script)) {
    console.error(`No existe la herramienta "${herramienta}" (tools/${herramienta}.py).`);
    process.exit(2);
  }
  pyArgs = [script, ...args];
}

const [py, pre] = buscarPython();
const r = spawnSync(py, [...pre, ...pyArgs], {
  stdio: 'inherit',
  env: { ...process.env, PYTHONIOENCODING: 'utf-8', PYTHONUTF8: '1' },
});
process.exit(r.status ?? 1);
