# Fuentes · Módulo 04 · Parte 1 · El entorno que sí viaja

Fuente editorial: `04-m3/guion.es.md`, `04-m3/fuentes.md`, `VIDEO-KIT.md` y `ejemplos/ejemplos-por-modulo.md`, exclusivamente su sección `04-m3`. Formato: `03-m2-p1/` y `03-m2-p2/`. No se consultó el archivo privado de hallazgos.

Capturas generadas localmente el 3 de noviembre de 2026, hora de Colombia. Los identificadores de módulo, parte, escena y ejemplo son referencias editoriales, no métricas del producto. `TR-6` y `TI-7` son los identificadores del mapa de ejemplos. Las tarjetas numeran pasos dibujados, no resultados medidos.

## Repositorios y ediciones

| Repositorio público | Edición fijada | Uso |
|---|---|---|
| [criguex/jev-ci-triage](https://github.com/criguex/jev-ci-triage) | `1521ce5169481c75d2479a9d523917fb525394c9` | Arreglo de `.gitignore` y archivos seguidos en `src/report/` |
| El mismo repositorio, padre del arreglo | `a4ef6c2119a103299592c12d5a299c76b90f1766` | Comparación del patrón anterior |
| [criguex/jev-test-impact](https://github.com/criguex/jev-test-impact/tree/163fb8fc6f6f629adf8d0b4e0a5fa756e2fbae7e) | `163fb8fc6f6f629adf8d0b4e0a5fa756e2fbae7e` | Script publicado y ausencia de su archivo destino |

Los hashes completos también quedan en `render/salidas/triage_commit.txt` e `impact_commit.txt`. El padre se obtiene mediante `TRIAGE^` dentro de `capturas.sh`. No se presenta un fallo histórico como si afectara necesariamente a la rama principal actual.

## Qué se ejecutó de verdad

Reproducción: `bash 04-m3-p1/render/salidas/capturas.sh`. El script clona ambos repositorios públicos bajo un directorio temporal fuera del worktree, fija las ediciones, captura stdout y verifica las condiciones esperadas. Al terminar elimina sus clones. No requiere credenciales ni ejecuta el servicio Jev.

| Comprobación | Archivo de salida | Alcance |
|---|---|---|
| `gh run view 36275832117 -R criguex/jev-ci-triage --log-failed | grep -o "error TS2307.*js'" | sort -u` | `render/salidas/ci_historico.txt` | CORRIDA REAL CONSULTADA: [run 36275832117](https://github.com/criguex/jev-ci-triage/actions/runs/36275832117), 26-sep-2026, conclusión `failure`, commit `a4ef6c2119a103299592c12d5a299c76b90f1766`, padre del arreglo. Errores TS2307 para `./report/markdown.js` y `./report/html.js` |
| `git check-ignore --no-index -v src/report/html.ts report/index.html`, antes | `render/salidas/ignore_antes.txt` | CORRIDO: ambas rutas coinciden con `report/` |
| `git check-ignore --no-index --verbose src/report/html.ts report/index.html`, después | `render/salidas/ignore_despues.txt` | CORRIDO: solo la ruta del reporte coincide con `/report/` |
| `git diff HEAD^ HEAD -- .gitignore` | `render/salidas/ignore.diff` | CORRIDO: extrae el diff público; LEÍDO: significado del cambio |
| `git ls-files src/report` | `render/salidas/report_rastreado.txt` | CORRIDO: enumera archivos ya seguidos, incluido `src/report/html.ts` |
| Consulta de `scripts["bench:history"]` con Node | `render/salidas/bench_script.txt` | CORRIDO: devuelve `tsx bench/build-history.ts`; lectura de configuración |
| `existsSync("bench/build-history.ts")` con Node | `render/salidas/bench_existe.txt` | CORRIDO: devuelve `false` en el clon fijado |

`--no-index` hace evaluar el patrón incluso para archivos seguidos. No demuestra que una regla deje de seguir un archivo ya registrado. El script verifica que el código coincida antes, no coincida después y que el reporte generado siga coincidiendo.

La terminal E01 muestra las dos líneas de error del log histórico conservado, consultado mediante el comando documentado arriba. No se reejecutó ese CI en esta preparación. Los logs remotos pueden caducar; `capturas.sh` conserva la consulta como comentario y no intenta descargarla otra vez. La ejecución de `git check-ignore` y `git ls-files` se muestra solo en la parte 2 (E06-E08); la parte 1 la anuncia con una frase puente al final de E07. Ninguna salida se escribió a mano. Las capturas no se normalizan ni se sustituyen por resultados esperados.

## Procedencia por escena

| Escena | Afirmaciones y datos | Fuente |
|---|---|---|
| E01 | Fallo real del CI: código ausente en la copia, error TS2307; presentación del módulo y parte | `ci_historico.txt`, run `36275832117` consultado; contexto del mapa `04-m3`, ejemplo TR-6; [commit del arreglo](https://github.com/criguex/jev-ci-triage/commit/1521ce5169481c75d2479a9d523917fb525394c9), `.gitignore` y archivos agregados de `src/report/` |
| E02 | Maleta: código e instrucciones viajan, dependencias y reportes se regeneran, secretos fuera; entorno, terminal, editor, dependencia y gestor de paquetes | Fuente editorial `04-m3/guion.es.md`, teoría y analogía; [introducción a npm](https://docs.npmjs.com/about-npm) |
| E03 | Node ejecuta JavaScript fuera del navegador; significado de LTS; consultar compatibilidad | [Acerca de Node](https://nodejs.org/en/about), [ciclo de versiones de Node](https://nodejs.org/en/about/previous-releases). No se recomienda una versión numérica |
| E04 | Función de package.json, scripts, lockfile y árbol de dependencias | [package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/), [package-lock.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/). Reproducibilidad de dependencias no equivale a congelar todo el entorno |
| E05 | npm install puede crear o actualizar el lock; npm ci requiere lock y coherencia y elimina node_modules existente antes de instalar | [npm install](https://docs.npmjs.com/cli/v11/commands/npm-install/), [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) |
| E06 | npx usa herramientas de paquetes y puede obtener paquetes ausentes; no-install evita una nueva instalación | [npx](https://docs.npmjs.com/cli/v11/commands/npx/). `--no-install` es una opción conservada por compatibilidad y convertida en `--no`; consulta real de versión en la parte siguiente |
| E07 | Patrón sin barra inicial, anclaje y archivos ya seguidos | [gitignore](https://git-scm.com/docs/gitignore), `ignore.diff`, `ignore_antes.txt`, `ignore_despues.txt` |
| E08 | Commit, rama, diff; convención de mensajes y tipo docs | [Git: registrar cambios](https://git-scm.com/book/es/v2/Fundamentos-de-Git-Guardando-cambios-en-el-Repositorio), [ramas](https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Las-ramas-en-pocas-palabras), [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/). El tipo docs es un ejemplo permitido, no un tipo obligatorio |
| E09 | PR, review y merge; descripción y evidencia | [Acerca de pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests), fuente editorial `04-m3/guion.es.md`, flujo de PR |
| E10 | Script bench:history y archivo ausente | [package.json de jev-test-impact](https://github.com/criguex/jev-test-impact/blob/163fb8fc6f6f629adf8d0b4e0a5fa756e2fbae7e/package.json), `bench_script.txt`, `bench_existe.txt`; ejemplo TI-7 del mapa |
| E11 | Integración continua y workflow; el contenido guardado condiciona la copia | [Comprender GitHub Actions](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions). Descripción conceptual, no afirmación de un CI ejecutado en esta preparación |
| E12 | Recapitulación, reto y continuación en la parte siguiente | Diseño didáctico de esta división y alcance documentado en `04-m3-p2/fuentes.md` |

## Cifras y duración

- Posición `04`, id `m3`, división en partes `1` y `2`: carpeta fuente `04-m3/` y `VIDEO-KIT.md`.
- `TR-6` y `TI-7`: identificadores de la tabla `04-m3` en el mapa de ejemplos; no cantidades de fallos.
- Run `36275832117`, fecha `26-sep-2026`, conclusión `failure` y commit `a4ef6c2`: identificación de la corrida histórica consultada. `TS2307` y posiciones de línea/columna: `ci_historico.txt`. Los números que salen como líneas de `.gitignore`, hashes, contexto del diff y nombres de archivo provienen literalmente de las capturas y de los commits fijados.
- Referencia de `150` palabras por minuto y rango de duración: solicitud del usuario y `VIDEO-KIT.md`. Marcas `[mm:ss]`, capítulos, números de tarjeta y `Exx`: planificación editorial. Cada escena dura `ceil(palabras / 2,5) + 2` segundos. No son tiempos de voz medidos.
- Los `10` tags y límites de `60` caracteres de título y `4` palabras de miniatura son convenciones de `VIDEO-KIT.md`.
- No se trasladaron las versiones ni las cifras de rendimiento de la fuente antigua. Esta parte no afirma tiempos de instalación ni recuentos de pruebas.

## LEÍDO y límites

- LEÍDO: interpretación del arreglo público y su relación con el contexto TR-6. Las consultas locales comparan las reglas; no reconstruyen toda la máquina original ni vuelven a ejecutar aquel CI.
- LEÍDO: `jev-test-impact/package.json`. La ausencia del destino se comprobó localmente; el comando completo se ejecuta y documenta en la parte 2.
- LEÍDO: conceptos de LTS, npm, Git, PR y workflows de la documentación oficial. No se instaló Node, no se abrió un PR y no se hizo merge remoto.
- La analogía de cocina proviene del módulo original. Maleta, recibo, ascensor y cartelera son recursos didácticos, sin cifras empíricas. El miniquiz de comprobación y la mutación se concentran en la parte 2 para mantener teoría y práctica separadas.
- No se generó voz ni se ejecutaron pruebas completas de los repositorios públicos. Las validaciones de esta parte son las consultas indicadas en la tabla.

- La matriz de npm usa dos preguntas binarias: lockfile obligatorio y posibilidad de actualizarlo. Las posiciones de los puntos son de composición visual; no expresan rendimiento ni una medida numérica. Los caminos de PR y CI son conceptuales. Un resultado verde solo acredita las comprobaciones que ejecutó ese flujo.
