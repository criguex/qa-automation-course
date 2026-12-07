**English** · [Español](README.es.md)

# Technical interview challenges without AI

Four timed challenges to practice what QA/SDET technical tests ask for today: writing a Playwright test in TypeScript by hand, SQL assertions, a GitHub Actions workflow and a bug report with its root cause. They are the lab for the course module "Technical interview without AI".

| Challenge | Time | What you deliver in `mi-solucion/` |
|---|---|---|
| [1 · Playwright + TypeScript](1-playwright/README.md) | 45 min | `tienda.spec.ts` |
| [2 · SQL by hand](2-sql/README.md) | 45 min | `1-total.sql` … `5-fechas.sql` |
| [3 · GitHub Actions YAML](3-github-actions/README.md) | 30 min | `ci.yml` |
| [4 · Debugging and bug report](4-debugging/README.md) | 45 min | `REPORTE.md`, `envio.js`, `regresion.test.mjs` |

The apps, data and file names are in Spanish, as they would be in a Colombian company; each README explains every name you need.

## Practice rules

- No AI assistant: disable the assistant extension in your editor for this folder and keep only the regular autocomplete. Official docs are allowed, as in most real tests.
- Set a timer. When time runs out, hand in whatever runs, even if it is incomplete, and write down what is missing.
- Do not open `verificador/` or `solucion/` before trying. In a real test you would not see the hidden tests.
- Each challenge is written in its own `mi-solucion/` folder, inside the challenge.

## Set up (once, with internet)

You need Node 22.13 or newer (it ships `node:sqlite`).

```bash
cd retos/entrevista
npm ci
npx playwright install chromium
```

From then on everything runs offline: the apps are served on `127.0.0.1` and the database is in-memory SQLite.

## Verify

```bash
npm run verificar:1 -- 1-playwright/mi-solucion
npm run verificar:2 -- 2-sql/mi-solucion
npm run verificar:3 -- 3-github-actions/mi-solucion
npm run verificar:4 -- 4-debugging/mi-solucion
```

Each verifier prints a ✓ or ✗ per criterion and a suggested rubric level (1 · Not met, 2 · On the way, 3 · Pass). It exits with 0 only at level 3. Level 4 is decided by a person with the rubric in each challenge README. The verifier output is in Spanish; the criteria are the same as in the README.

Each challenge ships a reference solution (`solucion/`) and a control that must fail (`control-malo/`): a submission that passes the obvious check and that the verifier rejects. `npm run verificar:todo` runs the eight cases and exits with 0 only if the reference passes and the control fails in all four challenges. The real output is in [EVIDENCIA.md](EVIDENCIA.md).

## With Docker, offline

```bash
docker build -t retos-entrevista .
docker run --rm --network none retos-entrevista
docker run --rm --network none -v "$PWD/1-playwright/mi-solucion:/retos/1-playwright/mi-solucion" retos-entrevista node 1-playwright/verificador/verificar.mjs 1-playwright/mi-solucion
```

The image is built once with internet; after that it runs with `--network none`.
