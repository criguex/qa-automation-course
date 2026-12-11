# Fuentes · Módulo 04 · Parte 2 · Comprobar el entorno

Fuente editorial: `04-m3/guion.es.md`, `04-m3/fuentes.md`, `VIDEO-KIT.md` y únicamente la sección `04-m3` de `ejemplos/ejemplos-por-modulo.md`. Formato: `03-m2-p2/`. No se consultó el archivo privado de hallazgos.

Capturas locales del 3 de noviembre de 2026, hora de Colombia; algunos logs llevan la fecha UTC del día siguiente. CORRIDO significa que el comando fue ejecutado por `render/salidas/capturas.sh`. LEÍDO significa que se describe código, documentación o un flujo que no se ejecutó como servicio completo.

## Repositorios y ediciones fijadas

| Repositorio público | Commit | Uso |
|---|---|---|
| [jev-ci-triage](https://github.com/criguex/jev-ci-triage/tree/1521ce5169481c75d2479a9d523917fb525394c9) | `1521ce5169481c75d2479a9d523917fb525394c9` | Instalación, herramienta local, arreglo TR-6, rama y mutación del lockfile |
| Padre del arreglo | `a4ef6c2119a103299592c12d5a299c76b90f1766` | Patrón amplio de `.gitignore` |
| [jev-test-impact](https://github.com/criguex/jev-test-impact/tree/163fb8fc6f6f629adf8d0b4e0a5fa756e2fbae7e) | `163fb8fc6f6f629adf8d0b4e0a5fa756e2fbae7e` | TI-7: `bench:history` apunta a un archivo inexistente |

Los SHA completos se guardaron mediante `git rev-parse HEAD` en `triage_commit.txt` e `impact_commit.txt`. Son ediciones concretas, no una promesa sobre lo que habrá en main cuando se vea el video.

## Ejecuciones reales y archivos conservados

Reproducir desde el repositorio del video: `bash 04-m3-p2/render/salidas/capturas.sh`. El script crea sus propios clones públicos en un directorio temporal externo y los elimina al salir. No usa un clon de trabajo del usuario. Los cambios de rama y la retirada del lockfile ocurren exclusivamente allí.

| Escena | Comando o acción realmente ejecutada | Salida guardada | Qué demuestra |
|---|---|---|---|
| E03 | `node --version`, `npm --version`, `git --version` | `node.txt`, `npm.txt`, `git.txt` | Versiones del entorno de captura |
| E05 | `npm ci --ignore-scripts --no-audit --no-fund` en triage | `npm_ci.txt` | Instalación local terminada correctamente con estas opciones |
| E05 | `npx --no-install tsc --version` | `tsc.txt` | Versión del compilador instalado; no compilación ni pruebas |
| E06 | `git check-ignore --no-index -v src/report/html.ts report/index.html` en el padre | `ignore_antes.txt` | Ambas rutas coinciden con la regla `report/` |
| E07 | `git diff HEAD^ HEAD -- .gitignore` en el arreglo | `ignore.diff` | Diff literal de las reglas de dist y report |
| E08 | Misma consulta de ignore en el arreglo | `ignore_despues.txt` | Solo coincide el reporte de la raíz |
| E08 | `git ls-files src/report` | `report_rastreado.txt` | La carpeta de código contiene archivos seguidos |
| E09–E10 | Mover lockfile a respaldo y ejecutar el mismo npm ci | `sin_lock.txt`, `sin_lock_exit.txt` | EUSAGE y código de salida `1`; el script exige ese fallo |
| E11 | Restaurar lockfile y repetir npm ci | `restaurado.txt` | Instalación vuelve a terminar correctamente |
| E11 | `git diff --exit-code -- package.json package-lock.json` | `sin_cambios.txt` | Salida vacía y terminación correcta: no dejó cambios en esos archivos; no se muestra una terminal vacía |
| E12 | npm ci en impact, con las mismas opciones | `impact_ci.txt` | Instalación completa con advertencia EBADENGINE de Vitest |
| E13 | Consultar el script con Node | `bench_script.txt` | Devuelve `tsx bench/build-history.ts` |
| E13 | Consultar existsSync del destino | `bench_existe.txt` | Devuelve `false` |
| E13 | `npm run bench:history` | `bench_error.txt`, `bench_exit.txt` | ERR_MODULE_NOT_FOUND para ese destino; salida `1`, verificada por el script |
| E14 | `git switch -c docs/setup-local`, `git branch --show-current` en triage | `rama.txt`, `rama_actual.txt` | Rama local creada y nombre comprobado; no push |

Todos los nombres de archivo de la tabla son relativos a `render/salidas/`. Las salidas completas son originales, sin reescritura. Las escenas de terminal seleccionan líneas literales en `texto_pantalla`; los paneles de E03, E05, E06, E08 y E11 explican las mismas salidas conservadas con comandos y resultados identificados. En terminal, `…` indica una omisión visual. No se oculta una ejecución fallida detrás de un mensaje inventado. La salida sin cambios de Git está vacía por diseño y no se representa como una terminal vacía.

Antecedente de la parte 1 — CORRIDA REAL CONSULTADA: run `36275832117`, 26-sep-2026, conclusión `failure`, commit `a4ef6c2`, padre del arreglo. Su log está conservado en `04-m3-p1/render/salidas/ci_historico.txt` y abre aquella parte. No se reejecutó ese CI durante estas capturas locales.

## Fuentes técnicas por concepto

| Escenas | Concepto o afirmación | Procedencia |
|---|---|---|
| E01–E02 | Entorno, clon, commit, edición fija | `04-m3/guion.es.md`, [Git: obtener repositorio](https://git-scm.com/book/es/v2/Fundamentos-de-Git-Obteniendo-un-repositorio-Git), script de capturas |
| E03 | Node ejecuta JavaScript; npm y Git; LTS | [Node](https://nodejs.org/en/about), [versiones de Node](https://nodejs.org/en/about/previous-releases), [npm](https://docs.npmjs.com/about-npm). La versión local no se recomienda como LTS |
| E04–E05 | npm ci, coherencia del lock, flags de captura | [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/). `--ignore-scripts` omite scripts de instalación; `--no-audit` no hace una evaluación de vulnerabilidades; `--no-fund` omite la información de financiación |
| E04–E05 | TypeScript, tsc y consulta de versión | [TypeScript CLI](https://www.typescriptlang.org/docs/handbook/compiler-options.html), `tsc.txt`; [npx](https://docs.npmjs.com/cli/v11/commands/npx/). `--no-install` es la opción de compatibilidad que se convierte en `--no` |
| E06–E08 | TR-6, patrón, barra inicial, tracked e historial | [gitignore](https://git-scm.com/docs/gitignore), [check-ignore](https://git-scm.com/docs/git-check-ignore), [ls-files](https://git-scm.com/docs/git-ls-files), capturas locales y [commit 1521ce5](https://github.com/criguex/jev-ci-triage/commit/1521ce5169481c75d2479a9d523917fb525394c9) |
| E09–E11 | Mutación de lockfile, error y recuperación | `04-m3/guion.es.md`, sección de mutación; `sin_lock.txt`, `sin_lock_exit.txt`, `restaurado.txt` y comprobación final de Git |
| E12–E13 | Script publicado, archivo ausente y fallo real | [package.json fijado](https://github.com/criguex/jev-test-impact/blob/163fb8fc6f6f629adf8d0b4e0a5fa756e2fbae7e/package.json), `bench_*.txt`; [tsx](https://tsx.is/), [npm run](https://docs.npmjs.com/cli/v11/commands/npm-run-script/), [error ERR_MODULE_NOT_FOUND de Node](https://nodejs.org/api/errors.html#err_module_not_found) |
| E14 | Rama, diff, commit, PR, review y merge | `rama.txt`, `rama_actual.txt`, [git switch](https://git-scm.com/docs/git-switch), [pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests) |
| E15 | Miniquiz sobre archivo compartido, lockfile y versión consultada | Preguntas de comprobación creadas para estas capturas; respuestas derivadas de E06–E11 y E05. No se presentan como una ejecución del banco oficial |
| E16 | Continuación con Obsidian | `04-m3/guion.es.md`, cierre, y mapa de módulos: `05-m3b` |

## Registro de cifras, versiones y tiempos

- Node `v25.9.0`, npm `11.12.1`, Git `2.50.1 (Apple Git-155)`: `node.txt`, `npm.txt`, `git.txt`. Son versiones capturadas, no requisitos ni recomendaciones. La tabla oficial de Node clasifica esa línea como fuera de soporte; el guion la distingue de una LTS recomendada.
- TypeScript `5.9.3`: `tsc.txt`. La consulta respondió `Version 5.9.3`.
- Recuentos de paquetes y milisegundos que aparecen en pantalla: líneas literales de `npm_ci.txt` y `restaurado.txt`. Cambiarán entre ejecuciones; son datos de cada captura y no se usan como medida de rendimiento.
- Versiones y rangos de la advertencia de Vitest, incluidos `5.0.2` y los rangos de Node admitidos: `impact_ci.txt`. No se ejecutó Vitest. El fallo mostrado es el de tsx al buscar un archivo ausente; la ausencia también se verificó directamente.
- Código de salida `1` de ambas operaciones fallidas: `sin_lock_exit.txt` y `bench_exit.txt`. No se confunde ese código con una cantidad de pruebas.
- Números de línea, huellas, nombres de archivos, contexto del diff y otros números de los mensajes completos: salida original del comando correspondiente, conservada junto con el script.
- Módulo `04`, id `m3`, partes `1` y `2`, TR-6 y TI-7: identificadores del módulo fuente y del mapa; números de tarjetas y escenas: orden editorial de la explicación.
- `150` palabras por minuto: solicitud y `VIDEO-KIT.md`. Tiempos calculados como `ceil(palabras / 2,5) + 2` segundos por escena. Los `2` segundos son una cola editorial; no una duración de voz medida. Capítulos y `[mm:ss]` usan ese mismo cálculo.
- `10` tags, título de hasta `60` caracteres y miniatura de hasta `4` palabras: formato de `VIDEO-KIT.md`.

## LEÍDO, límites y lo que no se ejecutó

- LEÍDO: interpretación del diff de `.gitignore` y contexto histórico TR-6 del mapa. Las consultas de esta parte verifican localmente reglas y archivos seguidos, sin reconstruir toda la máquina del fallo histórico.
- LEÍDO: documentación oficial sobre herramientas y flujo PR/review/merge. No se abrió un PR, no se hizo commit en los repos públicos y no se publicó ni se combinó ningún cambio remoto. La rama local sí se creó.
- LEÍDO: intención publicada del script bench:history en package.json. Su ejecución sí se intentó y falló por el archivo ausente. No se adivinó una reparación ni se corrió un benchmark alternativo.
- Se omitieron scripts del ciclo de instalación con `--ignore-scripts`. Esta captura no valida instalación completa para todas las plataformas. La instalación de impact advierte sobre la compatibilidad de Vitest con el Node local; no se atribuye a ese aviso el error de archivo ausente.
- No se ejecutaron pruebas completas, compilación, navegadores de los repos públicos, CI remoto, servicios de IA, voz ni una evaluación de seguridad. `npx tsc --version` es únicamente una consulta de versión.
- Cocina, recibo, maleta, llave, ascensor y cartelera son analogías pedagógicas. El reto y su criterio de repetibilidad son diseño didáctico, no una métrica obtenida de los repositorios.

- Las consultas de versión y las instalaciones no acreditan compilación ni pruebas completas. La cantidad de paquetes y el tiempo pueden variar entre máquinas. El aviso de Vitest se conserva por separado del error de archivo ausente del script de historial.
