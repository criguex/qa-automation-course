import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

const db = new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('./esquema.sql', import.meta.url), 'utf8'));
db.exec(readFileSync(new URL('./semilla.sql', import.meta.url), 'utf8'));
const archivo = process.argv[2];
if (!archivo) {
  console.error('Uso: npm run consultar:2 -- ruta/a/consulta.sql');
  process.exit(2);
}
const filas = db.prepare(readFileSync(archivo, 'utf8')).all();
console.table(filas);
console.log(`${filas.length} fila(s)`);
