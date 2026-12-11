# Fuentes · Módulo 05 · Parte 1 · El cuaderno que lee tu IA

Fuente editorial: `05-m3b/guion.es.md`, `05-m3b/fuentes.md`, `VIDEO-KIT.md` y la sección `05-m3b` de `ejemplos/ejemplos-por-modulo.md` (filas SR-8 y PJ-9). Formato: `04-m3-p1/`. Contenido del curso: `criguex/qa-automation-course` @ `2f0e9b63a04f31f3e60d1ebf86e9dd0c1419b51e`, archivos `course.json`, `i18n/es/modules-01-14.json` (clave `m3b`), `i18n/es/quiz-01-10.json` (clave `m3b`) y `i18n/es/ui.json`.

Lecturas reproducidas el 9 de diciembre de 2026, hora de Colombia, en macOS con git 2.50.1. CORRIDO significa ejecutado por `render/salidas/capturas.sh`. LEÍDO significa que se cita un archivo sin ejecutar lo que describe. Esta parte es teoría: no tiene escenas `terminal` ni `codigo`; las salidas guardadas respaldan lo que dicen las tarjetas.

## Repositorios y ediciones fijadas

| Repositorio público | Commit | Uso |
|---|---|---|
| [criguex/war-paradigm](https://github.com/criguex/war-paradigm/tree/e6ce6d43b24af993f1a894389af98c8627146ae5/experiments/03-second-brain) | `e6ce6d43b24af993f1a894389af98c8627146ae5` | Laboratorio del módulo: `experiments/03-second-brain` (vault, hook y prueba de enlaces) |
| [criguex/spec-review-case-study](https://github.com/criguex/spec-review-case-study/blob/38c99f07b97c3ea1912f75107f92c0075a6f4037/docs/checklist.es.md) | `38c99f07b97c3ea1912f75107f92c0075a6f4037` | SR-8: lista de chequeo hecha con hallazgos reales |
| [criguex/playwright-jev](https://github.com/criguex/playwright-jev/blob/e68a4cd42aafc77dccd10e8fffb4ca486dbbe2db/docs/GOAL.md) | `e68a4cd42aafc77dccd10e8fffb4ca486dbbe2db` | PJ-9: definición de terminado en la que cada punto es un comando |

Los SHA completos quedan en `render/salidas/commits.txt`. war-paradigm solo aparece donde el laboratorio lo usa (E01, E05, E08, E10, E11). Los fuentes antiguos de `05-m3b/` citaban los commits `5dc5e92` y `08438a2`; esta parte usa la edición de arriba y no traslada cifras de aquellos.

## Qué se ejecutó de verdad

Reproducir: `bash 05-m3b-p1/render/salidas/capturas.sh`. Clona los tres repositorios públicos en un directorio temporal, fija las ediciones, guarda las salidas y comprueba los valores esperados. Al terminar borra los clones. No necesita credenciales.

| Comando | Archivo | Qué demuestra |
|---|---|---|
| `grep -F 'Specimen' README.md` en `experiments/03-second-brain` | `specimen.txt` | CORRIDO: «an AI assistant asked to write Playwright tests for a flow it has never seen. Clean code, correct syntax, tests nothing that matters.» |
| `grep -F 'instead of placeholders' "vault/04 Sessions/2026-09-24 - mutants on DocFlow.md"` | `sesion_sin_relleno.txt` | CORRIDO: «the scenarios came back with roles, status codes and data from the vault instead of placeholders» |
| `grep -F '[[Roles and permissions]]' "vault/03 Knowledge/Test data - users.md"` | `hilo_roles.txt` | CORRIDO: la nota de usuarios enlaza a la de roles |
| `grep -F 'The map, not the territory' "vault/00 - READ FIRST.md"` | `mapa.txt` | CORRIDO: la nota de entrada se define como el mapa |
| `cat .claude/settings.json` | `hook_settings.json` | CORRIDO: hook `PreToolUse`, `matcher` `Bash`, comando `hooks/block-push-to-main.sh` |
| `grep -E '^(PROTECTED=\|  exit 2)' hooks/block-push-to-main.sh` | `hook_bloqueo.txt` | CORRIDO: ramas protegidas `main` y `master`; salida `2` para bloquear |
| `grep -c '^- \[ \]' docs/checklist.es.md` en spec-review-case-study | `checklist_casillas.txt` | CORRIDO: `26` casillas |
| `grep '^- \[ \]' docs/checklist.es.md \| grep -c '\[F[0-9]'` | `checklist_con_hallazgo.txt` | CORRIDO: `22` casillas llevan el código del hallazgo |
| `grep -F 'Cada línea existe' docs/checklist.es.md` | `checklist_origen.txt` | CORRIDO: frase del documento sobre el origen de cada línea |
| `grep -F '[F06]' docs/checklist.es.md` | `checklist_f06.txt` | CORRIDO: ejemplo de casilla con su hallazgo |
| `grep -F 'Each item is a command' docs/GOAL.md` en playwright-jev | `goal_regla.txt` | CORRIDO: «Each item is a command with an exact expected outcome» |
| `grep -E '^\| (1\|8) \|' docs/GOAL.md` | `goal_filas.txt` | CORRIDO: fila 1 (`npm ci`, exit 0) y fila 8 (integración, `0 failed, 0 flaky`) |

## Procedencia por escena

| Escena | Afirmaciones y datos | Fuente |
|---|---|---|
| E01 | La IA sin contexto escribe código limpio que no prueba lo que importa; el arreglo no fue un prompt mejor; con el vault, los escenarios volvieron con roles, códigos y datos | `specimen.txt`; README del experimento 03 («The fix wasn't a better prompt…»); `sesion_sin_relleno.txt`. «Puso relleno» resume el «instead of placeholders» de la nota de sesión; no hay una salida grabada del asistente sin contexto y no se muestra ninguna |
| E01 | Módulo 5, título «Obsidian — tu segundo cerebro (Fase 0 del método)» | `course.json` (posición 5, id `m3b`); `m3b.title` |
| E02 | Analogía del cuaderno de la clase; la IA llega nueva cada día | `m3b.kid`; `05-m3b/guion.es.md` §2 |
| E03 | «La IA sin contexto es un becario brillante con amnesia»; antes que la IA va la documentación | `m3b.mentor` |
| E04 | Bucle de cinco pasos y nota de sesión al cierre | README del experimento 03, §The loop the vault supports; `m3b.theory[1]`. «Fase cero» sale del título del módulo |
| E05 | Obsidian gratis; notas Markdown en carpetas; enlaces con dobles corchetes; hilo de usuarios a roles | `m3b.res[0]` («Herramienta · gratis»), https://obsidian.md; README del experimento 03, §Part 1; `hilo_roles.txt` |
| E06 | Documentación viva frente a muerta | `quiz-01-10.json` → m3b pregunta 9 |
| E07 | Tres capas: CLAUDE.md, memoria persistente, vault; nunca secretos en CLAUDE.md | `m3b.theory[2]`; preguntas 2, 7 y 8; `m3b.crit[2]`. Las analogías del reglamento, la profe y la biblioteca son recursos didácticos |
| E08 | Contexto suficiente, no todo; ventana de contexto; nota del contrato de pagos | `m3b.theory[3]`; preguntas 1 y 10 |
| E08 | READ FIRST: «the map, not the territory» | `mapa.txt` |
| E08 | MCP: protocolo estándar para conectar herramientas y fuentes de datos al modelo | Pregunta 6 y su explicación («el USB de la IA»); https://modelcontextprotocol.io/. La analogía del enchufe es didáctica |
| E09 | Bug de cuatro horas: nota con causa raíz, solución, cómo se detecta y se previene | Pregunta 5 |
| E09 | Checklist de 26 casillas; 22 con el código de su hallazgo; «cada línea existe porque un hallazgo real… la necesitó» | `checklist_casillas.txt`, `checklist_con_hallazgo.txt`, `checklist_origen.txt`, `checklist_f06.txt`. El catálogo `ejemplos/api-ci-requisitos.md` dice que todas van marcadas; la corrida muestra que 4 de las 26 no llevan código, por eso el guion dice 22 |
| E10 | Hook = algo que pasa solo; una regla escrita se puede ignorar | `m3b.theory[4]`; pregunta 3; README del experimento 03 («A prompt can be ignored») |
| E10 | `PreToolUse` antes de cada comando Bash; push a main sale con 2 y la IA ve el mensaje; lo demás sale con 0 | `hook_settings.json`, `hook_bloqueo.txt`; README del experimento 03, §Part 2 («exits 2 (block, stderr shown to the assistant)»). Los límites conocidos del hook se dicen en la parte 2, E09 |
| E11 | La documentación también se prueba; el laboratorio revisa los enlaces | `m3b.mut`; `m3b.top`; `experiments/03-second-brain/tests/vault-links.test.mjs` |
| E11 | GOAL.md: cada punto es un comando con un resultado exacto; filas 1 y 8 | `goal_regla.txt`, `goal_filas.txt`. LEÍDO: no se ejecutaron esas filas; el catálogo (PJ-9) registra que la fila 8 no se cumplió con 5 workers en `6e09ea4` y el commit `ce9b429` lo corrigió después. El video cita la fila, no su resultado |
| E12 | Pregunta de las tres capas y resumen; despedida | `m3b.obj[2]`; diseño didáctico de esta división |

## Cifras y duración

- `26` y `22` casillas: `checklist_casillas.txt` y `checklist_con_hallazgo.txt`. Cuatro horas y seis meses: pregunta 5 del banco. Fila `1` y fila `8`: `goal_filas.txt`. Código de salida `2` y `0`: `hook_bloqueo.txt` y README del experimento 03.
- Posición `05`, id `m3b` y división en partes `1` y `2`: `course.json` y `VIDEO-KIT.md`.
- Duración: 1.684 palabras de narración contadas con `bloques()` de `renderer/voz.py`, 11,2 min a 150 palabras por minuto. Cada escena dura `ceil(palabras / 2,5) + 2` segundos, así que el video planificado dura 11:41. Marcas `[mm:ss]`, capítulos y `Exx` son planificación editorial, no tiempos de voz medidos.
- Título de 60 caracteres o menos, 10 tags y miniatura de 4 palabras o menos: convenciones de `VIDEO-KIT.md`.

## LEÍDO y límites

- No se abrió Obsidian ni se grabó su interfaz; las escenas son diagramas. No se ejecutó el hook en esta parte: se ve funcionando en la parte 2.
- Las analogías (cuaderno, practicante, diario de viaje, hilo de lana, horario en la nevera, colegio, mapa, enchufe, maleta, timbre) son recursos didácticos sin cifras.
- La definición de MCP sale del banco de preguntas del curso; no se consultó la especificación completa del protocolo.
- No se generó voz ni se gastaron créditos de ElevenLabs.
