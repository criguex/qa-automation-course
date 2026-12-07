import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const retos = ['1-playwright', '2-sql', '3-github-actions', '4-debugging'];
const filas = [];
for (const reto of retos) {
  for (const [carpeta, esperado] of [['solucion', 0], ['control-malo', 1]]) {
    const r = spawnSync(process.execPath, [join(aqui, reto, 'verificador', 'verificar.mjs'), join(aqui, reto, carpeta)], { cwd: aqui, encoding: 'utf8' });
    process.stdout.write(r.stdout + r.stderr + '\n');
    filas.push({ reto, carpeta, exit: r.status, esperado, ok: r.status === esperado });
  }
}
console.table(filas);
const fallas = filas.filter((f) => !f.ok).length;
console.log(fallas ? `✗ ${fallas} resultado(s) distinto(s) a lo esperado` : '✓ la referencia pasa y el control falla en los 4 retos');
process.exit(fallas ? 1 : 0);
