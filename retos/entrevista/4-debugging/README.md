**English** · [Español](README.es.md)

# Challenge 4 · Debugging to the root cause and bug report

**Time:** 45 minutes. **You deliver in `mi-solucion/`:**

- `REPORTE.md`: the report, using the template `plantilla-reporte.en.md` (or `plantilla-reporte.md` if you write it in Spanish);
- `envio.js`: a copy of `app/envio.js` with your fix;
- `regresion.test.mjs`: a `node:test` test that imports `./envio.js` and guards the fix.

## The request

> I am the logistics PM. Support escalated this: "A customer in Medellín quoted a 5 kg parcel and the quote tool marked Rápido as the cheapest at $10.500, but in the same list Cóndor was $9.000. It does not happen with other weights". I need to know what is going on, how long it may have been happening and how serious it is, with a report the dev team can pick up without asking you anything. If you find the fix, even better, but without changing the rates.

The app is in `app/`: `index.html` is the page and `envio.js` holds the logic (`cotizar` = quote, `masBarata` = cheapest). The UI is in Spanish: «Peso (kg)» is the weight, «Ciudad» the city, «Cotizar» the button and «Más barata» the recommendation. Business rule: the recommended option is the lowest price; if two tie, the one that comes first in the list wins.

## How to run

```bash
cd retos/entrevista
node 4-debugging/servidor.mjs
```

Open http://127.0.0.1:4320 in Chrome and use DevTools (Sources → `envio.js`, breakpoints, console). When you have your submission:

```bash
npm run verificar:4 -- 4-debugging/mi-solucion
```

## How it is graded

1. **The report:** the 9 template sections filled in; at least 2 numbered steps; the root cause names the file, the function and the failure mechanism; severity is critical, high, medium or low.
2. **The fix:** hidden tests compare your `masBarata` with the rule on 120 quotes (3 cities × 40 weights) and on 10 hand-made lists, ties included. Also, `cotizar` must return exactly what it returned before.
3. **The regression test:** it runs twice, against the original `envio.js` (it must fail) and against your fix (it must pass). A test that passes on the broken code guards nothing.

The control in `control-malo/` "fixes" the Medellín case with an `if` for the $10.500 price, ships a test that only covers that case and a report with no root cause: it passes the obvious check and the verifier leaves it at level 1.

## Rubric

| Level | What it looks like |
|---|---|
| 1 · Not met | Fixes the symptom (an `if` for the reported case) and the report does not reach the root cause, or a file is missing. |
| 2 · On the way | The report reaches the root cause but the fix fails a hidden case or the regression test does not fail on the original code; or the other way round. |
| 3 · Pass | Complete report with the root cause, a fix that passes every hidden test and a regression test that fails on the original and passes on the fix. |
| 4 · Outstanding | Also, the report explains why it fails only with some weights and cities, gives another failing case in another city and includes debugger evidence (variable values at the breakpoint). |
