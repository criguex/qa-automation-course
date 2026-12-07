import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const tipos = { 'index.html': 'text/html; charset=utf-8', 'envio.js': 'text/javascript; charset=utf-8' };
const puerto = Number(process.env.PORT ?? 4320);

createServer(async (req, res) => {
  const ruta = new URL(req.url, 'http://localhost').pathname;
  const nombre = ruta === '/' ? 'index.html' : ruta.slice(1);
  if (!tipos[nombre]) {
    res.writeHead(404).end();
    return;
  }
  const cuerpo = await readFile(new URL(`./app/${nombre}`, import.meta.url));
  res.writeHead(200, { 'content-type': tipos[nombre], 'cache-control': 'no-store' }).end(cuerpo);
}).listen(puerto, '127.0.0.1', () => console.log(`Cotizador en http://127.0.0.1:${puerto}`));
