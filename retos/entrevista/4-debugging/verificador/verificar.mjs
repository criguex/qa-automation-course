import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const reto = resolve(aqui, '..');
const solucion = resolve(process.argv[2] ?? join(reto, 'mi-solucion'));
const original = join(reto, 'app', 'envio.js');
const marca = (ok) => (ok ? '✓' : '✗');
console.log(`Reto 4 · Debugging · solución: ${solucion}`);

const faltan = ['REPORTE.md', 'envio.js', 'regresion.test.mjs'].filter((f) => !existsSync(join(solucion, f)));
if (faltan.length) {
  console.log(`✗ faltan: ${faltan.join(', ')}`);
  console.log('Nivel 1 · No cumple');
  process.exit(1);
}

const secciones = [
  ['Título', 'Title'], ['Entorno', 'Environment'], ['Pasos para reproducir', 'Steps to reproduce'],
  ['Resultado esperado', 'Expected result'], ['Resultado observado', 'Actual result'], ['Evidencia', 'Evidence'],
  ['Causa raíz', 'Root cause'], ['Severidad', 'Severity'], ['Corrección propuesta', 'Proposed fix'],
];
const reporte = readFileSync(join(solucion, 'REPORTE.md'), 'utf8');
const bloques = Object.fromEntries(reporte.split(/^##\s+/m).slice(1).map((b) => {
  const [titulo, ...resto] = b.split('\n');
  return [titulo.trim().toLowerCase(), resto.join('\n').trim()];
}));
const seccion = (nombres) => nombres.map((n) => bloques[n.toLowerCase()]).find((t) => t !== undefined);
const llenas = secciones.every((n) => {
  const t = seccion(n);
  return t && !/\b(PENDIENTE|TODO)\b/.test(t);
});
const pasos = seccion(secciones[2]) ?? '';
const causa = seccion(secciones[6]) ?? '';
const severidad = seccion(secciones[7]) ?? '';
const chequeosReporte = [
  ['el reporte tiene las 9 secciones de la plantilla, todas llenas', llenas],
  ['los pasos para reproducir son al menos 2 y van numerados', (pasos.match(/^\s*\d+\./gm) ?? []).length >= 2],
  ['la causa raíz nombra el archivo, la función y el mecanismo', /envio\.js/.test(causa) && /masBarata/.test(causa) && /sort|lexicogr|texto|cadena|string|alfab/i.test(causa)],
  ['la severidad es crítica, alta, media o baja (o en inglés)', /\b(cr[ií]tica|alta|media|baja|critical|high|medium|low)\b/i.test(severidad)],
];

const referencia = (opciones) => opciones.reduce((m, o) => (o.precio < m.precio ? o : m), opciones[0]);
const ciudades = ['Bogotá', 'Medellín', 'Cali'];
const pesosKg = Array.from({ length: 40 }, (_, k) => (k + 1) / 2);
const casos = [
  [10000, 9999, 100000], [5, 40, 300], [300, 40, 5], [500, 500], [9, 10, 9], [12000, 9000, 9000],
  [99999, 100000, 99999], [7], [10500, 9500, 9000], [1000000, 999999, 99999, 9999],
].map((ps) => ps.map((precio, k) => ({ transportadora: `T${k}`, precio })));

let ocultas;
try {
  const alumno = await import(pathToFileURL(join(solucion, 'envio.js')).href);
  const base = await import(pathToFileURL(original).href);
  const mismaTarifa = ciudades.every((c) => pesosKg.every((p) => JSON.stringify(alumno.cotizar(p, c)) === JSON.stringify(base.cotizar(p, c))));
  const enCotizaciones = ciudades.every((c) => pesosKg.every((p) => {
    const ops = alumno.cotizar(p, c);
    return alumno.masBarata(ops) === referencia(ops);
  }));
  const enListas = casos.every((ops) => alumno.masBarata(ops) === referencia(ops));
  ocultas = [
    ['cotizar no cambió: mismas tarifas en 3 ciudades × 40 pesos', mismaTarifa],
    ['masBarata acierta en las 120 cotizaciones, empates incluidos', enCotizaciones],
    ['masBarata acierta en 10 listas ocultas (dígitos distintos, empates, una sola opción)', enListas],
  ];
} catch (err) {
  ocultas = [[`envio.js se puede importar y ejecutar (${err.message})`, false]];
}

const correrPrueba = (envio) => {
  const dir = mkdtempSync(join(tmpdir(), 'reto4-'));
  copyFileSync(join(solucion, 'regresion.test.mjs'), join(dir, 'regresion.test.mjs'));
  copyFileSync(envio, join(dir, 'envio.js'));
  const r = spawnSync(process.execPath, ['--test', 'regresion.test.mjs'], { cwd: dir, encoding: 'utf8' });
  rmSync(dir, { recursive: true, force: true });
  return r.status;
};
const regresion = [
  ['la prueba de regresión falla con el envio.js original', correrPrueba(original) !== 0],
  ['la prueba de regresión pasa con tu arreglo', correrPrueba(join(solucion, 'envio.js')) === 0],
];

for (const [texto, ok] of [...chequeosReporte, ...ocultas, ...regresion]) console.log(`${marca(ok)} ${texto}`);
const reporteOk = chequeosReporte.every(([, ok]) => ok);
const codigoOk = [...ocultas, ...regresion].every(([, ok]) => ok);
if (reporteOk && codigoOk) {
  console.log('Nivel 3 · Aprobado. El nivel 4 lo revisa una persona con la rúbrica del README.');
  process.exit(0);
}
if (reporteOk || codigoOk) {
  console.log(`Nivel 2 · En camino: ${reporteOk ? 'el reporte está bien, pero el arreglo o la prueba de regresión no' : 'el arreglo funciona, pero el reporte no explica la causa raíz'}.`);
  process.exit(1);
}
console.log('Nivel 1 · No cumple: arregla el síntoma sin llegar a la causa raíz.');
process.exit(1);
