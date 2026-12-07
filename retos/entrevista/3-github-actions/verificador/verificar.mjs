import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const aqui = dirname(fileURLToPath(import.meta.url));
const reto = resolve(aqui, '..');
const solucion = resolve(process.argv[2] ?? join(reto, 'mi-solucion'));
const archivo = join(solucion, 'ci.yml');

console.log(`Reto 3 · GitHub Actions · archivo: ${archivo}`);
let wf;
try {
  wf = parse(readFileSync(archivo, 'utf8'));
} catch (err) {
  console.log(`✗ ${existsSync(archivo) ? `el YAML no se puede leer: ${err.message.split('\n')[0]}` : 'no existe ci.yml'}`);
  console.log('Nivel 1 · No cumple');
  process.exit(1);
}
const jobs = wf && typeof wf.jobs === 'object' && wf.jobs ? Object.values(wf.jobs) : [];
const job = jobs[0] ?? {};
const pasos = Array.isArray(job.steps) ? job.steps : [];
const disparo = wf?.on ?? {};
const on = typeof disparo === 'string' ? { [disparo]: null } : Array.isArray(disparo) ? Object.fromEntries(disparo.map((d) => [d, null])) : disparo;
const usa = (p, accion) => typeof p.uses === 'string' && p.uses.startsWith(`${accion}@`);
const corre = (p, re) => typeof p.run === 'string' && re.test(p.run);
const indice = (f) => pasos.findIndex(f);
const permisos = wf?.permissions ?? job.permissions;
const concurrencia = wf?.concurrency ?? job.concurrency;

const i = {
  checkout: indice((p) => usa(p, 'actions/checkout')),
  node: indice((p) => usa(p, 'actions/setup-node')),
  ci: indice((p) => corre(p, /\bnpm ci\b/)),
  navegador: indice((p) => corre(p, /\bnpx playwright install --with-deps\b/)),
  pruebas: indice((p) => corre(p, /\bnpx playwright test\b/)),
  reporte: indice((p) => usa(p, 'actions/upload-artifact')),
};
const pasoPruebas = pasos[i.pruebas] ?? {};
const pasoNode = pasos[i.node] ?? {};
const pasoReporte = pasos[i.reporte] ?? {};
const orden = Object.values(i);

const chequeos = [
  ['se dispara con push solo a main', Array.isArray(on.push?.branches) && on.push.branches.length === 1 && on.push.branches[0] === 'main'],
  ['se dispara con cualquier pull_request', 'pull_request' in on && !on.pull_request?.branches],
  ['permisos mínimos: contents: read y nada de write', typeof permisos === 'object' && permisos?.contents === 'read' && !Object.values(permisos).includes('write')],
  ['un push nuevo cancela la corrida anterior de la misma rama o PR', typeof concurrencia?.group === 'string' && /github\.(head_)?ref/.test(concurrencia.group) && concurrencia['cancel-in-progress'] === true],
  ['un solo job en ubuntu-24.04', jobs.length === 1 && job['runs-on'] === 'ubuntu-24.04'],
  ['timeout-minutes entre 1 y 20', Number.isInteger(job['timeout-minutes']) && job['timeout-minutes'] >= 1 && job['timeout-minutes'] <= 20],
  ['setup-node con Node 24 y caché de npm', /^24(\.x)?$/.test(String(pasoNode.with?.['node-version'])) && pasoNode.with?.cache === 'npm'],
  ['instala con npm ci y nunca con npm install', i.ci >= 0 && !pasos.some((p) => corre(p, /\bnpm (install|i)\b/))],
  ['pasos en orden: checkout → setup-node → npm ci → navegadores → pruebas → reporte', orden.every((x) => x >= 0) && orden.every((x, k) => k === 0 || x > orden[k - 1])],
  ['un rojo en las pruebas pone rojo el job (sin continue-on-error, || true ni exit 0)', i.pruebas >= 0 && !pasoPruebas['continue-on-error'] && !job['continue-on-error'] && !/\|\|\s*(true|:|exit 0)|;\s*exit 0|set \+e/.test(pasoPruebas.run ?? '')],
  ['el reporte se sube aunque fallen las pruebas', /always\(\)|!\s*cancelled\(\)/.test(String(pasoReporte.if ?? ''))],
  ['el artefacto se llama playwright-report y trae la carpeta playwright-report/', pasoReporte.with?.name === 'playwright-report' && String(pasoReporte.with?.path ?? '').startsWith('playwright-report')],
  ['cada acción fijada a una versión (@vN o SHA), nunca a una rama', pasos.filter((p) => p.uses).every((p) => /@(v\d+(\.\d+){0,2}|[0-9a-f]{40})$/.test(p.uses))],
];
for (const [texto, ok] of chequeos) console.log(`${ok ? '✓' : '✗'} ${texto}`);
const buenos = chequeos.filter(([, ok]) => ok).length;
console.log(`Requisitos cumplidos: ${buenos}/${chequeos.length}`);
if (i.pruebas < 0) {
  console.log('Nivel 1 · No cumple: el workflow no corre la suite.');
  process.exit(1);
}
if (buenos === chequeos.length) {
  console.log('Nivel 3 · Aprobado. El nivel 4 lo revisa una persona con la rúbrica del README.');
  process.exit(0);
}
console.log('Nivel 2 · En camino: corre la suite, pero falla algún requisito.');
process.exit(1);
