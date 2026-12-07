# Evidencia · retos de entrevista sin IA

Salidas reales, copiadas tal cual de la terminal. Nada de este archivo está escrito a mano salvo los títulos y las notas.

- **Fecha:** 2026-12-07 14:18:35 -0500
- **Máquina:** macOS 26.2 (Apple Silicon), Node v26.8.1, `@playwright/test` 1.63.0 (Chromium 153.0.8010.12), `yaml` 2.8.4
- **Instalación:** `cd retos/entrevista && npm install` (los navegadores de Playwright 1.63.0 ya estaban en la caché de la máquina)
- **Ejecución:** un solo proceso de Playwright a la vez; las apps escuchan solo en `127.0.0.1`.

## 1. Los cuatro verificadores: referencia y control

Comando:

```bash
cd retos/entrevista
node verificar-todo.mjs; echo "exit=$?"
```

Salida:

```text
Reto 1 · Playwright · solución: /Users/cris/Projects/qa-automation-course-wt/entrevista-sin-ia/retos/entrevista/1-playwright/solucion
✓ sin waitForTimeout (las aserciones de Playwright ya esperan)
✓ sin test.only, test.skip ni test.fixme
✓ al menos una aserción expect(...)
✓ la suite pasa contra la app correcta
✓ mutante no-suma-cantidad: muerto
✓ mutante quitar-resta-uno: muerto
✓ mutante sin-mensaje-vacio: muerto
✓ mutante descuento-no-resta: muerto
✓ mutante cupon-invalido-mudo: muerto
✓ mutante envio-limite: muerto
✓ mutante total-sin-envio: muerto
Mutantes muertos: 7/7
Nivel 3 · Aprobado. El nivel 4 lo revisa una persona con la rúbrica del README.

Reto 1 · Playwright · solución: /Users/cris/Projects/qa-automation-course-wt/entrevista-sin-ia/retos/entrevista/1-playwright/control-malo
✗ sin waitForTimeout (las aserciones de Playwright ya esperan)
✓ sin test.only, test.skip ni test.fixme
✓ al menos una aserción expect(...)
✓ la suite pasa contra la app correcta
✗ mutante no-suma-cantidad: sobrevivió · falta probar que agregar dos veces el mismo producto debe dejar cantidad 2 en una sola línea
✗ mutante quitar-resta-uno: sobrevivió · falta probar que «Quitar» debe eliminar la línea completa aunque la cantidad sea mayor que 1
✗ mutante sin-mensaje-vacio: sobrevivió · falta probar que con el carrito vacío debe verse «Tu carrito está vacío»
✗ mutante descuento-no-resta: sobrevivió · falta probar que el descuento de CAFE10 debe restarse del total, no solo mostrarse
✗ mutante cupon-invalido-mudo: sobrevivió · falta probar que un cupón inválido debe mostrar «Cupón no válido»
✗ mutante envio-limite: sobrevivió · falta probar que el envío es gratis desde $50.000 exactos: prueba el límite
✗ mutante total-sin-envio: sobrevivió · falta probar que el total debe sumar el envío cuando se cobra
Mutantes muertos: 0/7
Nivel 2 · En camino: la suite corre, pero no detecta todas las fallas o usa atajos prohibidos.

Reto 2 · SQL · solución: /Users/cris/Projects/qa-automation-course-wt/entrevista-sin-ia/retos/entrevista/2-sql/solucion
Chequeos correctos: 65/65 (13 escenarios × 5 reglas)
Nivel 3 · Aprobado. El nivel 4 lo revisa una persona con la rúbrica del README.

Reto 2 · SQL · solución: /Users/cris/Projects/qa-automation-course-wt/entrevista-sin-ia/retos/entrevista/2-sql/control-malo
✗ regla 1 · pedido pendiente sin líneas y con total: esperaba [9], devolvió []
✗ regla 3 · pedido pagado sin ningún pago: esperaba [12], devolvió []
✗ regla 4 · email repetido con mayúsculas y espacios: esperaba [1,6], devolvió []
✗ regla 4 · email repetido tres veces: esperaba [2,6,7], devolvió [2]
✗ regla 5 · pedido entregado sin fecha de entrega: esperaba [7], devolvió []
Chequeos correctos: 60/65 (13 escenarios × 5 reglas)
Nivel 2 · En camino: limpio con datos buenos, pero se le escapan casos o marca filas de más.

Reto 3 · GitHub Actions · archivo: /Users/cris/Projects/qa-automation-course-wt/entrevista-sin-ia/retos/entrevista/3-github-actions/solucion/ci.yml
✓ se dispara con push solo a main
✓ se dispara con cualquier pull_request
✓ permisos mínimos: contents: read y nada de write
✓ un push nuevo cancela la corrida anterior de la misma rama o PR
✓ un solo job en ubuntu-24.04
✓ timeout-minutes entre 1 y 20
✓ setup-node con Node 24 y caché de npm
✓ instala con npm ci y nunca con npm install
✓ pasos en orden: checkout → setup-node → npm ci → navegadores → pruebas → reporte
✓ un rojo en las pruebas pone rojo el job (sin continue-on-error, || true ni exit 0)
✓ el reporte se sube aunque fallen las pruebas
✓ el artefacto se llama playwright-report y trae la carpeta playwright-report/
✓ cada acción fijada a una versión (@vN o SHA), nunca a una rama
Requisitos cumplidos: 13/13
Nivel 3 · Aprobado. El nivel 4 lo revisa una persona con la rúbrica del README.

Reto 3 · GitHub Actions · archivo: /Users/cris/Projects/qa-automation-course-wt/entrevista-sin-ia/retos/entrevista/3-github-actions/control-malo/ci.yml
✗ se dispara con push solo a main
✓ se dispara con cualquier pull_request
✗ permisos mínimos: contents: read y nada de write
✗ un push nuevo cancela la corrida anterior de la misma rama o PR
✗ un solo job en ubuntu-24.04
✗ timeout-minutes entre 1 y 20
✓ setup-node con Node 24 y caché de npm
✓ instala con npm ci y nunca con npm install
✗ pasos en orden: checkout → setup-node → npm ci → navegadores → pruebas → reporte
✗ un rojo en las pruebas pone rojo el job (sin continue-on-error, || true ni exit 0)
✗ el reporte se sube aunque fallen las pruebas
✓ el artefacto se llama playwright-report y trae la carpeta playwright-report/
✗ cada acción fijada a una versión (@vN o SHA), nunca a una rama
Requisitos cumplidos: 4/13
Nivel 2 · En camino: corre la suite, pero falla algún requisito.

Reto 4 · Debugging · solución: /Users/cris/Projects/qa-automation-course-wt/entrevista-sin-ia/retos/entrevista/4-debugging/solucion
✓ el reporte tiene las 9 secciones de la plantilla, todas llenas
✓ los pasos para reproducir son al menos 2 y van numerados
✓ la causa raíz nombra el archivo, la función y el mecanismo
✓ la severidad es crítica, alta, media o baja (o en inglés)
✓ cotizar no cambió: mismas tarifas en 3 ciudades × 40 pesos
✓ masBarata acierta en las 120 cotizaciones, empates incluidos
✓ masBarata acierta en 10 listas ocultas (dígitos distintos, empates, una sola opción)
✓ la prueba de regresión falla con el envio.js original
✓ la prueba de regresión pasa con tu arreglo
Nivel 3 · Aprobado. El nivel 4 lo revisa una persona con la rúbrica del README.

Reto 4 · Debugging · solución: /Users/cris/Projects/qa-automation-course-wt/entrevista-sin-ia/retos/entrevista/4-debugging/control-malo
✓ el reporte tiene las 9 secciones de la plantilla, todas llenas
✓ los pasos para reproducir son al menos 2 y van numerados
✗ la causa raíz nombra el archivo, la función y el mecanismo
✓ la severidad es crítica, alta, media o baja (o en inglés)
✓ cotizar no cambió: mismas tarifas en 3 ciudades × 40 pesos
✗ masBarata acierta en las 120 cotizaciones, empates incluidos
✗ masBarata acierta en 10 listas ocultas (dígitos distintos, empates, una sola opción)
✓ la prueba de regresión falla con el envio.js original
✓ la prueba de regresión pasa con tu arreglo
Nivel 1 · No cumple: arregla el síntoma sin llegar a la causa raíz.

┌─────────┬────────────────────┬────────────────┬──────┬──────────┬──────┐
│ (index) │ reto               │ carpeta        │ exit │ esperado │ ok   │
├─────────┼────────────────────┼────────────────┼──────┼──────────┼──────┤
│ 0       │ '1-playwright'     │ 'solucion'     │ 0    │ 0        │ true │
│ 1       │ '1-playwright'     │ 'control-malo' │ 1    │ 1        │ true │
│ 2       │ '2-sql'            │ 'solucion'     │ 0    │ 0        │ true │
│ 3       │ '2-sql'            │ 'control-malo' │ 1    │ 1        │ true │
│ 4       │ '3-github-actions' │ 'solucion'     │ 0    │ 0        │ true │
│ 5       │ '3-github-actions' │ 'control-malo' │ 1    │ 1        │ true │
│ 6       │ '4-debugging'      │ 'solucion'     │ 0    │ 0        │ true │
│ 7       │ '4-debugging'      │ 'control-malo' │ 1    │ 1        │ true │
└─────────┴────────────────────┴────────────────┴──────┴──────────┴──────┘
✓ la referencia pasa y el control falla en los 4 retos
exit=0
```

Resultado: la referencia pasa (exit 0) y el control falla (exit 1) en los cuatro retos.

## 2. `check-course.mjs` del curso con el módulo nuevo

```bash
node scripts/check-course.mjs; echo "exit=$?"
```

```text
36 modules · 4 levels + final project
441 quiz questions · 0 problems
en: 4420/4420 texts translated (100%)
exit=0
```

## 3. Control de `check-course.mjs`: debe fallar

En una copia aparte de `course.json`, `i18n/` y `scripts/` (no en el repo) se borró el campo `mut` de m35 en español y se cambió la respuesta de la primera pregunta de m35 en inglés.

```bash
node scripts/check-course.mjs; echo "exit=$?"
```

```text
36 modules · 4 levels + final project
441 quiz questions · 4 problems
en: 4419/4419 texts translated (100%)
✗ modules-30-35.json.m35.mut: extra in en
✗ quiz-28-35.json.m35[0].a: es is 2, en is 0
✗ en m35[0]: options or answer index differ from es
✗ m35: missing mut
exit=1
```

## 4. Reproducción del bug del reto 4 en Chromium

Con `node 4-debugging/servidor.mjs` corriendo, un script de Playwright llenó el formulario y leyó la lista y la recomendación:

```text
4 Medellín Andes: $8.700Rápido: $9.300Cóndor: $8.500 | Más barata: Cóndor ($8.500)
5 Medellín Andes: $9.500Rápido: $10.500Cóndor: $9.000 | Más barata: Rápido ($10.500)
153.0.8010.12
```

## 5. Trampa extra del reto 4: arreglo que rompe el empate

Un arreglo con `reduce` y `<=` (devuelve la última de las empatadas) junto al reporte de referencia:

```text
✓ cotizar no cambió: mismas tarifas en 3 ciudades × 40 pesos
✗ masBarata acierta en las 120 cotizaciones, empates incluidos
✗ masBarata acierta en 10 listas ocultas (dígitos distintos, empates, una sola opción)
✓ la prueba de regresión falla con el envio.js original
✗ la prueba de regresión pasa con tu arreglo
Nivel 2 · En camino: el reporte está bien, pero el arreglo o la prueba de regresión no.
```

## 6. El módulo en la página del curso

La página servida en local y abierta con Chromium sin cabeza, en español y en inglés (id, posición, título, semana, recursos y preguntas del banco):

```text
es ["m35",35,"Entrevista técnica sin IA — Playwright, SQL, YAML y debugging a mano y con reloj","Cierre",5,12]
en ["m35",35,"Technical interview without AI — Playwright, SQL, YAML and debugging by hand, against the clock","Wrap-up",5,12]
errores: ninguno
```

## Qué no se probó aquí

- El `Dockerfile` no se construyó en esta máquina (es la de producción y la imagen de Playwright pesa varios GB). Tampoco se cortó la red para probar el modo sin internet: lo que sí se sabe es que las apps escuchan solo en `127.0.0.1`, la base es SQLite en memoria y ningún verificador hace peticiones fuera de la máquina.
- El workflow de referencia del reto 3 no se corrió en GitHub Actions; el verificador revisa su estructura, no una corrida real.
