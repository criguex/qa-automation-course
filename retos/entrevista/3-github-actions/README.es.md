[English](README.md) · **Español**

# Reto 3 · YAML de GitHub Actions desde cero

**Tiempo:** 30 minutos. **Entregas:** `mi-solucion/ci.yml`.

## El encargo

> Soy la líder técnica de Tostadero. La suite de Playwright del carrito ya existe, pero nadie la corre: se rompe y nos enteramos en producción. Necesito el workflow de CI, escrito por ti, que la corra en cada cambio. Lo vamos a revisar antes de activarlo.

El repo donde va el workflow tiene `package.json` y `package-lock.json` en la raíz, las pruebas de Playwright y su config; el reporter HTML deja el reporte en `playwright-report/`. Requisitos:

1. Se dispara con `push` **solo** a la rama `main` y con **todo** `pull_request` (sin filtrar ramas).
2. Permisos mínimos: `contents: read`, y ningún permiso de escritura.
3. Si llega un push nuevo a la misma rama o PR, se cancela la corrida que iba: `concurrency` con un `group` que incluya `github.ref` (o `github.head_ref`) y `cancel-in-progress: true`.
4. Un solo job, en `ubuntu-24.04` (imagen fija, no `latest`), con `timeout-minutes` de 20 o menos.
5. Pasos, en este orden:
   1. `actions/checkout`;
   2. `actions/setup-node` con `node-version: 24` y `cache: npm`;
   3. `npm ci` (nunca `npm install`);
   4. `npx playwright install --with-deps chromium`;
   5. `npx playwright test`;
   6. `actions/upload-artifact` con `name: playwright-report` y `path: playwright-report/`, que se sube **aunque las pruebas fallen** (`if: ${{ !cancelled() }}` o `if: always()`).
6. Si las pruebas fallan, el job queda en rojo: nada de `continue-on-error`, `|| true`, `|| exit 0` ni `set +e`.
7. Cada acción va fijada a una versión (`@v7`, `@v7.0.1` o un SHA de 40 caracteres), nunca a una rama como `@main`.

No hace falta internet ni una cuenta de GitHub: el verificador lee tu YAML con un parser y revisa la estructura, no el texto.

## Cómo correr

```bash
cd retos/entrevista
npm run verificar:3 -- 3-github-actions/mi-solucion
```

## Cómo se evalúa

El verificador parsea `ci.yml` con la librería `yaml` (YAML 1.2) y revisa los requisitos de arriba, en 13 chequeos, sobre la estructura: qué dispara el workflow, en qué orden van los pasos, qué condición tiene la subida del reporte. Por eso no sirve dejar las palabras correctas en comentarios o en el lugar equivocado.

Un detalle que sale en entrevistas: los parsers de YAML 1.1 (por ejemplo PyYAML) leen la clave `on` como el booleano `true`. GitHub la entiende bien, pero si validas un workflow con uno de esos parsers, busca la clave `True`.

El control de `control-malo/` tiene todas las palabras clave, pero corre las pruebas antes de `npm ci` y con `|| true`, usa `permissions: write-all`, `ubuntu-latest`, `@main`, y sube el reporte solo cuando todo sale bien: el verificador lo rechaza.

## Rúbrica

| Nivel | Qué se ve |
|---|---|
| 1 · No cumple | No existe `ci.yml`, no es YAML válido o no corre `npx playwright test`. |
| 2 · En camino | Corre la suite, pero falla al menos un requisito (orden, permisos, reporte, rojo escondido, versiones). |
| 3 · Aprobado | Pasa los 13 chequeos. |
| 4 · Sobresaliente | Además, lo pusiste en un repo tuyo con la suite del reto 1, la corrida de Actions sale verde, y una segunda corrida con una prueba rota a propósito sale roja y deja el reporte como artefacto; entregas los dos enlaces. |
