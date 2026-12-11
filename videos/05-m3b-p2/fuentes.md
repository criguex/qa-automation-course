# Fuentes · Módulo 05 · Parte 2 · Abrir el vault y romperlo a propósito

Fuente editorial: `05-m3b/guion.es.md`, `05-m3b/fuentes.md`, `VIDEO-KIT.md` y la sección `05-m3b` de `ejemplos/ejemplos-por-modulo.md` (fila PJ-9). Formato: `04-m3-p2/`. Contenido del curso: `criguex/qa-automation-course` @ `2f0e9b63a04f31f3e60d1ebf86e9dd0c1419b51e` (`course.json`, `i18n/es/modules-01-14.json` clave `m3b`, `i18n/es/quiz-01-10.json` clave `m3b`, `i18n/es/ui.json`).

Capturas locales del 9 de diciembre de 2026, hora de Colombia: macOS, Node `v26.8.1`, git `2.50.1 (Apple Git-155)`, npm 11.19.0. CORRIDO significa ejecutado por `render/salidas/capturas.sh`. LEÍDO significa que se cita un archivo sin ejecutar lo que describe.

## Repositorios y ediciones fijadas

| Repositorio público | Commit | Uso |
|---|---|---|
| [criguex/war-paradigm](https://github.com/criguex/war-paradigm/tree/e6ce6d43b24af993f1a894389af98c8627146ae5/experiments/03-second-brain) | `e6ce6d43b24af993f1a894389af98c8627146ae5` | Laboratorio del módulo: vault, hook, `npm run demo`, `npm test` y la mutación |
| [criguex/playwright-jev](https://github.com/criguex/playwright-jev/blob/e68a4cd42aafc77dccd10e8fffb4ca486dbbe2db/docs/GOAL.md) | `e68a4cd42aafc77dccd10e8fffb4ca486dbbe2db` | PJ-9: fila 12 de GOAL.md, «No secrets», ejecutada |

Los SHA completos quedan en `render/salidas/commits.txt`. Son ediciones concretas, no una promesa sobre lo que habrá en `main` cuando se vea el video.

## Ejecuciones reales y archivos conservados

Reproducir: `bash 05-m3b-p2/render/salidas/capturas.sh`. El script clona los dos repositorios públicos en un directorio temporal, trabaja dentro de `experiments/03-second-brain`, guarda cada salida y exige los resultados esperados (14 notas, 9 reglas, 3 bloqueos, 45 pasan, mutante con 44 y 1, restauración con 45, 6 notas enlazan, 0 llaves). La mutación mueve la nota solo dentro de ese clon y el script comprueba con `git status --short` que quedó limpio. Al salir borra los clones.

| Escena | Comando realmente ejecutado | Salida guardada | Qué demuestra |
|---|---|---|---|
| E02 | `git rev-parse HEAD`, `node --version`, `git --version` | `commits.txt`, `node.txt`, `git.txt` | Ediciones y entorno de captura |
| E03 | `ls vault` | `vault_ls.txt` | Dos notas de entrada y cinco carpetas |
| E03 | `find vault -name '*.md' \| wc -l` | `vault_notas.txt` | `14` notas |
| E04 | `grep -E '^(4\|7\|9)\. ' "vault/Golden rules.md"` | `reglas_oro.txt` | Texto literal de las reglas 4, 7 y 9 |
| E04 | `grep -cE '^[0-9]\. ' "vault/Golden rules.md"` | `reglas_total.txt` | `9` reglas |
| E05 | `grep '^## '` sobre la plantilla y la nota del 24-sep | `plantilla_sesion.txt`, `sesion_real.txt` | Goal, What happened, Decisions, Next en ambas |
| E06 | `sed -n '1,6p'`, `grep -E '^[0-9]\. '` y `grep -F 'Do not invent roles or data'` sobre `Design scenarios with AI.md` | `diseno_frontmatter.txt`, `diseno_lecturas.txt`, `diseno_pedido.txt` | Frontmatter `type`, `status`, `tags`; orden de lecturas; pedido que apunta a `[[Test data - users]]` |
| E07 | `grep '^- \[ \]'` sobre `Definition of done for a story.md` | `dod_historia.txt` | Las 9 casillas que resume la lista de 5 líneas |
| E08 | `grep -F '\| 12 \|' docs/GOAL.md` en playwright-jev | `goal_fila12.txt` | Fila 12, «No secrets», y su resultado esperado |
| E08 | `git grep -E 'v[c]k_[A-Za-z0-9]{8,}'` y después `echo $?` | `secretos_grep.txt` (vacío), `secretos_grep_exit.txt` | Sin coincidencias; código de salida `1` |
| E08 | `git log -p \| grep -cE 'v[c]k_[A-Za-z0-9]{8,}'` | `secretos_historial.txt` | `0` coincidencias en todo el historial |
| E09 | `npm run demo` | `demo.txt` | 3 comandos bloqueados con exit 2 y 3 permitidos con exit 0, con el mensaje del hook |
| E10 | `npm test` | `test_verde.txt` | `ℹ tests 45`, `ℹ pass 45`, `ℹ fail 0`; las 5 pruebas del vault en verde |
| E11 | `grep -rl --include='*.md' '\[\[Test data - users' vault \| sort` | `enlazan.txt` | Las 6 notas que enlazan a la nota que se va a borrar |
| E12 | `mv "vault/03 Knowledge/Test data - users.md" ..` y `npm test` | `mv_fuera.txt` (vacío), `test_mutante.txt`, `test_mutante_exit.txt` | `ℹ pass 44`, `ℹ fail 1`, la prueba de enlaces lista las 6 rutas; código de salida `1` |
| E12 | `mv "../Test data - users.md" "vault/03 Knowledge/"` y `npm test` | `mv_dentro.txt` (vacío), `test_restaurado.txt`, `estado_limpio.txt` (vacío) | Vuelve a `ℹ pass 45`; el clon queda sin cambios |

En las terminales solo se muestran líneas que aparecen en esas salidas. Las líneas largas se cortan con «…» y el renderer lo anota en su informe; los tiempos por prueba que imprime `node --test` se muestran tal como salieron.

## Procedencia por escena

| Escena | Afirmaciones y datos | Fuente |
|---|---|---|
| E01 | Repaso de la parte 1: becario con amnesia, tres capas, hooks | `05-m3b-p1/guion.es.md`; `m3b.mentor`, `m3b.theory` |
| E02 | Laboratorio en war-paradigm, experimento 03; requiere Node 20 o más y git | README del experimento 03, §Run it («Requires Node 20+ and `git`. Nothing else.»); `commits.txt` |
| E03 | Dos notas de entrada, cinco carpetas del bucle, 14 notas; «structure beats volume» | `vault_ls.txt`, `vault_notas.txt`; README del experimento 03, §Part 1 |
| E04 | Nueve reglas; texto de las reglas 4, 7 y 9 | `reglas_total.txt`, `reglas_oro.txt` |
| E05 | Plantilla Session note con cuatro secciones; nota real del 24-sep con las mismas | `plantilla_sesion.txt`, `sesion_real.txt` |
| E06 | «One note, one question»; lecturas previas; pedido que prohíbe inventar roles o datos; frontmatter | README del experimento 03, §Part 1; `diseno_lecturas.txt`, `diseno_pedido.txt`, `diseno_frontmatter.txt` |
| E07 | Reto «de HU a certificación»; definición de terminado de una historia | `m3b.obj[0]`, `m3b.hands[0]`; `dod_historia.txt` |
| E08 | Fila 12 «No secrets»; llave de Vercel AI Gateway; 0 coincidencias | `goal_fila12.txt`, `secretos_grep_exit.txt`, `secretos_historial.txt`. Ejemplo PJ-9 del mapa, con una fila distinta de la que cita el catálogo |
| E09 | Bloqueos y permisos del hook; mensaje que pide rama de feature y pull request; límites conocidos y protección de rama en el servidor | `demo.txt`; README del experimento 03, §Known limits («The real backstop for `main` is branch protection on the server») |
| E10 | 45 pruebas: 40 del hook y 5 del vault; qué revisa cada una; resolución por nombre | `test_verde.txt`; README del experimento 03, §Run it; `tests/vault-links.test.mjs` (`byName` usa el nombre del archivo sin carpeta) |
| E11 | Mutación de la semana; 6 notas enlazan a `Test data - users`; predicción escrita antes de correr | `m3b.mut`; `enlazan.txt` |
| E12 | 44 pasan y 1 falla con la lista exacta; restaurada, 45 | `test_mutante.txt`, `test_restaurado.txt`, `estado_limpio.txt` |
| E13 | Enlace a nota futura = marcador de trabajo pendiente; el grafo muestra los huecos | `quiz-01-10.json` → m3b pregunta 4 |
| E14 | Forma de un CLAUDE.md: comandos, convenciones, prohibido, enlace al READ FIRST | `m3b.obj[1]`, `m3b.hands[1]`; reglas 4 y 5 de `Golden rules.md`. Es un ejemplo escrito para el video, rotulado «Ejemplo», no un archivo de un repositorio |
| E15 | Entrega, tres criterios, rúbrica de cuatro niveles, aprobar con nivel 3 y 6 de 8 | `m3b.deliver`, `m3b.crit`, `m3b.top`; `ui.json` → `rubric.generic` y `evalNote`; `course.json` (`qn` 8, `qpass` 0,75) |
| E16 | Tres preguntas con pausa de 5 s | `quiz-01-10.json` → m3b preguntas 2 (b), 3 (b) y 7 (c), con opciones resumidas |
| E17 | Siguiente módulo: TypeScript para QA | `course.json` posición 6 = `m4`; `m4.theory`; título de la sección `06-m4` del mapa de ejemplos |

## Cifras y duración

- `14`, `9`, `45`, `40`, `5`, `44`, `1`, `6`, `0` y `12`: archivos de `render/salidas/` citados arriba y README del experimento 03. «Veinticuatro de septiembre»: nombre de la nota `04 Sessions/2026-09-24 - mutants on DocFlow.md`. `403`: `dod_historia.txt`.
- Duración: 1.780 palabras de narración contadas con `bloques()` de `renderer/voz.py`, 11,9 min a 150 palabras por minuto, más tres pausas de 5 s. Cada escena dura `ceil(palabras / 2,5) + 2` segundos más sus pausas, así que el video planificado dura 12:47. Marcas, capítulos y `Exx` son planificación editorial, no tiempos de voz medidos.
- Título, 10 tags y miniatura de 4 palabras o menos: convenciones de `VIDEO-KIT.md`.

## LEÍDO y límites

- No se abrió Obsidian ni se capturó su interfaz; el vault se muestra con `ls`, `find` y `grep`.
- El hook se probó con `npm run demo` y con sus 40 casos de prueba, no dentro de una sesión real de Claude Code.
- No se ejecutaron las demás filas de GOAL.md de playwright-jev; solo la 12.
- No se generó voz ni se gastaron créditos de ElevenLabs. No hay corridas pendientes: cada terminal sale de `capturas.sh`.
