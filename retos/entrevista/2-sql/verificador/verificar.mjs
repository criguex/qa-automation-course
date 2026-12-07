import { DatabaseSync } from 'node:sqlite';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const reto = resolve(aqui, '..');
const solucion = resolve(process.argv[2] ?? join(reto, 'mi-solucion'));
const reglas = { 1: '1-total.sql', 2: '2-sin-lineas.sql', 3: '3-pagos.sql', 4: '4-emails.sql', 5: '5-fechas.sql' };
const esquema = readFileSync(join(reto, 'esquema.sql'), 'utf8');
const semilla = readFileSync(join(reto, 'semilla.sql'), 'utf8');
const escenarios = JSON.parse(readFileSync(join(aqui, 'escenarios.json'), 'utf8'));
const prohibido = /\b(insert|update|delete|drop|alter|create|attach|detach|pragma|vacuum)\b/i;

console.log(`Reto 2 · SQL · solución: ${solucion}`);
const consultas = {};
let estructura = true;
for (const [regla, archivo] of Object.entries(reglas)) {
  const ruta = join(solucion, archivo);
  if (!existsSync(ruta)) {
    console.log(`✗ falta ${archivo}`);
    estructura = false;
    continue;
  }
  const sql = readFileSync(ruta, 'utf8').replace(/--.*$/gm, '').trim().replace(/;\s*$/, '');
  if (!/^(select|with)\b/i.test(sql) || sql.includes(';') || prohibido.test(sql)) {
    console.log(`✗ ${archivo}: debe ser una sola consulta SELECT (o WITH) de solo lectura`);
    estructura = false;
    continue;
  }
  consultas[regla] = sql;
}
if (!estructura) {
  console.log('Nivel 1 · No cumple: faltan consultas o no son de solo lectura.');
  process.exit(1);
}

const ids = (db, sql) => db.prepare(sql).all().map((f) => Number(Object.values(f)[0])).sort((a, b) => a - b);
let aciertos = 0, intentos = 0, limpioOk = true;
for (const e of escenarios) {
  const db = new DatabaseSync(':memory:');
  db.exec(esquema);
  db.exec(semilla);
  if (e.sql) db.exec(e.sql);
  for (const regla of Object.keys(reglas)) {
    const esperado = e.esperado[regla] ?? [];
    let obtenido;
    try {
      obtenido = ids(db, consultas[regla]);
    } catch (err) {
      obtenido = `error: ${err.message}`;
    }
    const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
    intentos++;
    if (ok) aciertos++;
    else {
      if (!e.sql) limpioOk = false;
      console.log(`✗ regla ${regla} · ${e.nombre}: esperaba [${esperado}], devolvió ${Array.isArray(obtenido) ? `[${obtenido}]` : obtenido}`);
    }
  }
  db.close();
}
console.log(`Chequeos correctos: ${aciertos}/${intentos} (${escenarios.length} escenarios × 5 reglas)`);
if (!limpioOk) {
  console.log('Nivel 1 · No cumple: con los datos limpios cada consulta debe devolver cero filas.');
  process.exit(1);
}
if (aciertos === intentos) {
  console.log('Nivel 3 · Aprobado. El nivel 4 lo revisa una persona con la rúbrica del README.');
  process.exit(0);
}
console.log('Nivel 2 · En camino: limpio con datos buenos, pero se le escapan casos o marca filas de más.');
process.exit(1);
