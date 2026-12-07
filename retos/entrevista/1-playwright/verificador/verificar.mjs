import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const reto = resolve(aqui, '..');
const playwright = resolve(reto, '..', 'node_modules', '.bin', 'playwright');
const solucion = resolve(process.argv[2] ?? join(reto, 'mi-solucion'));
const mutantes = JSON.parse(readFileSync(join(aqui, 'mutantes.json'), 'utf8'));
const pistas = {
  'no-suma-cantidad': 'agregar dos veces el mismo producto debe dejar cantidad 2 en una sola línea',
  'quitar-resta-uno': '«Quitar» debe eliminar la línea completa aunque la cantidad sea mayor que 1',
  'sin-mensaje-vacio': 'con el carrito vacío debe verse «Tu carrito está vacío»',
  'descuento-no-resta': 'el descuento de CAFE10 debe restarse del total, no solo mostrarse',
  'cupon-invalido-mudo': 'un cupón inválido debe mostrar «Cupón no válido»',
  'envio-limite': 'el envío es gratis desde $50.000 exactos: prueba el límite',
  'total-sin-envio': 'el total debe sumar el envío cuando se cobra',
};

const app = readFileSync(join(reto, 'app', 'tienda.js'), 'utf8');
for (const [nombre, [buscar]] of Object.entries(mutantes)) {
  if (app.split(buscar).length !== 2) {
    console.error(`El mutante ${nombre} no aplica sobre app/tienda.js: el verificador está roto.`);
    process.exit(2);
  }
}

const marca = (ok) => (ok ? '✓' : '✗');
console.log(`Reto 1 · Playwright · solución: ${solucion}`);

const specs = existsSync(solucion) ? readdirSync(solucion, { recursive: true }).filter((f) => String(f).endsWith('.spec.ts')) : [];
if (!specs.length) {
  console.log('✗ No hay archivos *.spec.ts en la carpeta de la solución.');
  console.log('Nivel 1 · No cumple');
  process.exit(1);
}
const fuente = specs.map((f) => readFileSync(join(solucion, String(f)), 'utf8')).join('\n');
const estaticos = [
  ['sin waitForTimeout (las aserciones de Playwright ya esperan)', !/waitForTimeout\s*\(/.test(fuente)],
  ['sin test.only, test.skip ni test.fixme', !/\b(test|describe)\.(only|skip|fixme)\s*\(/.test(fuente)],
  ['al menos una aserción expect(...)', /\bexpect\s*\(/.test(fuente)],
];
for (const [texto, ok] of estaticos) console.log(`${marca(ok)} ${texto}`);

const correr = (mutante) => spawnSync(playwright, ['test', '-c', join(reto, 'playwright.config.ts')], {
  cwd: reto,
  env: { ...process.env, SOLUCION: solucion, MUTANTE: mutante, REPORTER: 'dot' },
  encoding: 'utf8',
});

const original = correr('');
const pasaOriginal = original.status === 0;
console.log(`${marca(pasaOriginal)} la suite pasa contra la app correcta`);
if (!pasaOriginal) {
  console.log((original.stdout + original.stderr).split('\n').slice(-25).join('\n'));
  console.log('Nivel 1 · No cumple: la suite tiene que estar en verde contra la app sin defectos.');
  process.exit(1);
}

let muertos = 0;
for (const nombre of Object.keys(mutantes)) {
  const r = correr(nombre);
  const muerto = r.status !== 0;
  if (muerto && !/\b\d+ failed\b/.test(r.stdout)) {
    console.error(`El mutante ${nombre} no llegó a correr las pruebas:\n${(r.stdout + r.stderr).slice(-1500)}`);
    process.exit(2);
  }
  if (muerto) muertos++;
  console.log(`${marca(muerto)} mutante ${nombre}: ${muerto ? 'muerto' : `sobrevivió · falta probar que ${pistas[nombre]}`}`);
}
const total = Object.keys(mutantes).length;
const estaticosOk = estaticos.every(([, ok]) => ok);
console.log(`Mutantes muertos: ${muertos}/${total}`);
if (muertos === total && estaticosOk) {
  console.log('Nivel 3 · Aprobado. El nivel 4 lo revisa una persona con la rúbrica del README.');
  process.exit(0);
}
console.log('Nivel 2 · En camino: la suite corre, pero no detecta todas las fallas o usa atajos prohibidos.');
process.exit(1);
