[Leer en español](README.md)

# Course videos

Production material for the course's animated videos, published on YouTube at [@criguex](https://www.youtube.com/@criguex): one script per module in Spanish and English, the scenes, the data behind each chart and the real terminal outputs shown on screen.

Each `NN-<id>` folder (NN = the module's position in the route, `<id>` = the module id in `course.json`) has:

- `guion.es.md` / `guion.en.md`: the narration, with one `[mm:ss] → Exx` block per scene.
- `escenas.json`: each scene's type and on-screen text.
- `render/render.json`: chart data (tables, cards, diagrams) and the narration words that trigger each element.
- `render/salidas/`: real outputs of the labs; `capturas.sh` generates them again. Whatever a terminal shows in a video comes from here.
- `metadata.es.md` / `metadata.en.md`: YouTube title, description and chapters.
- `fuentes.md`: where every fact in the script comes from.

Since module 02, each module is published as two videos of about 10 to 15 minutes: **N** (the idea, with analogies and lots of charts; folder `-p1`) and **N.1** (hands-on; folder `-p2`). The folder without a suffix is the module's source script, in Spanish and English; the two parts have only the Spanish script for now. The folders of a video that is not out yet arrive when it is published. The style rules and the production flow are in [VIDEO-KIT.en.md](VIDEO-KIT.en.md).

The narration uses a synthetic ElevenLabs voice with a Colombian accent, and the Spanish subtitles are our own. The videos are in Spanish, so the titles below are the Spanish ones. The labs they cite are public repos of [criguex](https://github.com/criguex).

| Module | Video | Folder | Title | Status |
|---|---|---|---|---|
| 01 | 1 | `01-m1` | Mentalidad QA: por qué rechacé un 76 sobre 100 | [▶ YouTube](https://youtu.be/s9gIMUDvWE0) |
| 02 | — | `02-m30` | WAR Paradigm: tu suite verde puede estar dormida | source script (before the two-part split) |
| 02 | 2 | `02-m30-p1` | ¿Qué es un mutante? WAR Paradigm explicado fácil | [▶ YouTube](https://youtu.be/cki3wr9xWo4) |
| 02 | 2.1 | `02-m30-p2` | Manos a la obra: tu primer mutante con WAR | [▶ YouTube](https://youtu.be/7Z0lHcEQEtM) |
| 03 | — | `03-m2` | Diseño de pruebas: el límite de 80 que nadie probó | source script (before the two-part split) |
| 03 | 3 | `03-m2-p1` | El límite de 80 que nadie probó | [▶ YouTube](https://youtu.be/_5Etfjl_1NM) |
| 03 | 3.1 | `03-m2-p2` | Manos a la obra | [▶ YouTube](https://youtu.be/h9koygTTKQo) |
| 04 | — | `04-m3` | Setup día 0: Node LTS, lockfile, npx y tu primer PR | source script (before the two-part split) |
| 04 | 4 | `04-m3-p1` | El entorno que sí viaja: Node, npm y Git | [▶ YouTube](https://youtu.be/jEsdzPf5rd4) |
| 04 | 4.1 | `04-m3-p2` | Tu entorno a prueba: lockfile, Git y comandos rotos | [▶ YouTube](https://youtu.be/2yMLYYQfqpY) |
| 05 | — | `05-m3b` | Obsidian para QA: el cuaderno que lee tu IA | source script (before the two-part split) |
| 05 | 5 | `05-m3b-p1` | Obsidian para QA: el cuaderno que lee tu IA | [▶ YouTube](https://youtu.be/8rU_6jpWoPc) |
| 05 | 5.1 | `05-m3b-p2` | Abre el vault y rómpelo: hooks y enlaces a prueba | [▶ YouTube](https://youtu.be/L1_JWZ4CUoI) |
| 06 | — | `06-m4` | TypeScript para QA: lo que el compilador no ve | script ready |
| 07 | — | `07-m5` | Playwright + TypeScript E2E — framework desde cero | script ready |
| 08 | — | `08-m6` | API & Contract Testing — tu especialidad futura | script ready |
| 09 | — | `09-m7` | BDD — Gherkin, Cucumber & Serenity | script ready |
| 10 | — | `10-m7b` | Ejecución disciplinada — ciclos, test data & known issues | script ready |
| 11 | — | `11-m8` | Reportes & Trazabilidad — evidencia que se puede firmar | script ready |
| 12 | — | `12-m8b` | Sign-off — certificar una historia, el cierre del método | script ready |
| 13 | — | `13-m9` | CI/CD y Docker | script ready |
| 14 | — | `14-m28` | Pipelines: anatomía, gates, qué significa un verde y pipelines de evidencia | script ready |
| 15 | — | `15-m27` | Contenedores efímeros y entornos desechables | script ready |
| 16 | — | `16-m10` | Performance y Cloud (k6 · JMeter · AWS) | script ready |
| 17 | — | `17-m20` | Determinismo: mocks, record/replay y fixtures indexados por hash | script ready |
| 18 | — | `18-m11` | QA aumentado con IA | script ready |
| 19 | — | `19-m14` | QA asistida por IA I — el asistente prueba, la persona firma | script ready |
| 20 | — | `20-m15` | Mutation testing — kill rate, sobrevivientes y Stryker/PIT | script ready |
| 21 | — | `21-m29` | Ejecución de mutantes — generar, correr, clasificar y aprender de cada corrida | script ready |
| 22 | — | `22-m21` | Mutantes que aprenden — ledger, priorización y mutantes que miden al auditor | script ready |
| 23 | — | `23-m18` | Triaje de fallos de CI y selección de pruebas por impacto | script ready |
| 24 | — | `24-m16` | Evaluar IA con un LLM como juez — DeepEval, Promptfoo, umbrales y falsos verdes | script ready |
| 25 | — | `25-m17` | Calibrar un juez de IA: kappa, held-out y zona gris | script ready |
| 26 | — | `26-m22` | Jueces de IA con probabilidad: fallas, flip rate y cascadas | script ready |
| 27 | — | `27-m23` | QA con asistentes de IA: hooks, evidencia y firma humana | script ready |
| 28 | — | `28-m19` | Prerregistro en QA: umbrales antes de los datos y huellas | script ready |
| 29 | — | `29-m32` | QA de requisitos: 19 problemas antes de escribir código | script ready |
| 30 | — | `30-m24` | Mutación numérica: controles, oráculo y prueba del arnés | script ready |
| 31 | — | `31-m25` | Física de fluidos y estadística para el depurador | script ready |
| 32 | — | `32-m26` | Verificar una prueba formal sin ser matemático | script ready |
| 33 | — | `33-m31` | Prueba a ciegas con compromiso por hash | script ready |
| 34 | — | `34-m12` | Capstone «Auditoría WAR» | script ready |
| 35 | — | `35-m13` | Tu carrera QA+IA: posicionamiento | script ready |
