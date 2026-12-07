import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const aqui = (p) => new URL(p, import.meta.url);
const tipos = { 'index.html': 'text/html; charset=utf-8', 'tienda.js': 'text/javascript; charset=utf-8' };
const puerto = Number(process.env.PORT ?? 4310);
const mutante = process.env.MUTANTE
  ? JSON.parse(await readFile(aqui('./verificador/mutantes.json'), 'utf8'))[process.env.MUTANTE]
  : null;
if (process.env.MUTANTE && !mutante) throw new Error(`mutante desconocido: ${process.env.MUTANTE}`);

createServer(async (req, res) => {
  const ruta = new URL(req.url, 'http://localhost').pathname;
  const nombre = ruta === '/' ? 'index.html' : ruta.slice(1);
  if (!tipos[nombre]) {
    res.writeHead(404).end();
    return;
  }
  let cuerpo = await readFile(aqui(`./app/${nombre}`), 'utf8');
  if (mutante && nombre === 'tienda.js') cuerpo = cuerpo.replace(mutante[0], () => mutante[1]);
  res.writeHead(200, { 'content-type': tipos[nombre], 'cache-control': 'no-store' }).end(cuerpo);
}).listen(puerto, '127.0.0.1', () => console.log(`Tostadero en http://127.0.0.1:${puerto}`));
