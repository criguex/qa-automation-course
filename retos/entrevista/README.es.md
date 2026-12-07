[English](README.md) · **Español**

# Retos de entrevista técnica sin IA

Cuatro retos con reloj para practicar lo que hoy piden las pruebas técnicas de QA/SDET: escribir a mano una prueba de Playwright con TypeScript, aserciones en SQL, un workflow de GitHub Actions y un reporte de bug con su causa raíz. Son el laboratorio del módulo «Entrevista técnica sin IA» del curso.

| Reto | Tiempo | Qué entregas en `mi-solucion/` |
|---|---|---|
| [1 · Playwright + TypeScript](1-playwright/README.es.md) | 45 min | `tienda.spec.ts` |
| [2 · SQL a mano](2-sql/README.es.md) | 45 min | `1-total.sql` … `5-fechas.sql` |
| [3 · YAML de GitHub Actions](3-github-actions/README.es.md) | 30 min | `ci.yml` |
| [4 · Debugging y reporte de bug](4-debugging/README.es.md) | 45 min | `REPORTE.md`, `envio.js`, `regresion.test.mjs` |

## Reglas de práctica

- Sin asistente de IA: desactiva la extensión del asistente en el editor para esta carpeta y deja solo el autocompletado normal. La documentación oficial sí se vale, igual que en la mayoría de pruebas reales.
- Pon un reloj. Cuando se acabe el tiempo, entregas lo que corra, aunque esté incompleto, y anotas qué faltó.
- No abras `verificador/` ni `solucion/` antes de intentarlo. En una prueba real no verías las pruebas ocultas.
- Cada reto se escribe en su carpeta `mi-solucion/`, dentro del reto.

## Preparar (una vez, con internet)

Necesitas Node 22.13 o más reciente (trae `node:sqlite`).

```bash
cd retos/entrevista
npm ci
npx playwright install chromium
```

Desde ahí todo corre sin internet: las apps se sirven en `127.0.0.1` y la base de datos es SQLite en memoria.

## Verificar

```bash
npm run verificar:1 -- 1-playwright/mi-solucion
npm run verificar:2 -- 2-sql/mi-solucion
npm run verificar:3 -- 3-github-actions/mi-solucion
npm run verificar:4 -- 4-debugging/mi-solucion
```

Cada verificador imprime un ✓ o ✗ por criterio y un nivel sugerido de la rúbrica (1 · No cumple, 2 · En camino, 3 · Aprobado). Sale con 0 solo en el nivel 3. El nivel 4 lo decide una persona con la rúbrica del README de cada reto.

Cada reto trae una solución de referencia (`solucion/`) y un control que debe fallar (`control-malo/`): una entrega que pasa la prueba obvia y que el verificador rechaza. `npm run verificar:todo` corre los ocho casos y termina con 0 solo si la referencia pasa y el control falla en los cuatro retos. La salida real está en [EVIDENCIA.md](EVIDENCIA.md).

## Con Docker, sin red

```bash
docker build -t retos-entrevista .
docker run --rm --network none retos-entrevista
docker run --rm --network none -v "$PWD/1-playwright/mi-solucion:/retos/1-playwright/mi-solucion" retos-entrevista node 1-playwright/verificador/verificar.mjs 1-playwright/mi-solucion
```

La imagen se construye con internet una vez; después corre con `--network none`.
