# Changelog

[English](#english) · [Español](#español)

Rebuilt from the `main` history. Each line keeps the short hash of its commit. Dates are Colombia time (UTC−5).

Reconstruido desde la historia de `main`. Cada línea lleva el hash corto de su commit. Las fechas son hora de Colombia (UTC−5).

---

## English

### December 2026

- `c5b7be7` New module m34 "Testing AI agents" (level 3) with 12 scenario questions, 11 glossary terms and a lab in `labs/agentes-ia/` (seeded faults, code evaluators, kappa judge, k repetitions, 7 mutants predicted before running; the control that must fail exits 1).
- `2af15b6` New module m35 "Technical interview without AI" (career stage) with four timed challenges in `retos/entrevista/` (Playwright + TypeScript, hand-written SQL, GitHub Actions YAML, debugging with a bug report); each has a checker, a reference solution and a control that must fail.
- Course now has 37 modules and 453 quiz questions, 100 % in Spanish and English.
- Documentation: the READMEs list the five published videos and module 04 as coming soon, say the course is complete in Spanish and English, name this repo and its GitHub Pages as the canonical site (the old 16-module site was retired on 13 Oct 2026), and announce the two new modules.
- New `CHANGELOG.md` and `CONTRIBUTING.md` / `CONTRIBUTING.es.md`; `videos/VIDEO-KIT.md` describes the current production flow, with English versions of the video docs.

### November 2026

- 2026-11-03 · `f31fb4a` Links to videos 3 and 3.1 (module 03, test design), with their scripts and scenes.

### October 2026

**Videos (28 Oct)**

- `d26aee0` Scripts in Spanish and English, scenes, chart data and real terminal outputs for the course videos in [`videos/`](videos/README.en.md). Video 01 (Mentalidad QA) is linked from the READMEs.
- `1bf75db` Links to videos 2 and 2.1 (module 02, WAR Paradigm).

**Cazabichos, the kids' game (27 Oct)**

- `8465689` Playable prototype of Cazabichos, a 3D game in the browser.
- `7c56307` Camera and mouse actions.
- `1aae43b` Accents in the controls text.
- `bf55b64` Redesigned characters and tidier signs.
- `c343d41` The home page links to the game.

**Public course, grading and English at 100 % (26 Oct)**

- `c439f95` Clean public version of the course.
- `af9d64d` Course updated to 31 modules in 4 levels, with clear grading rules (the [How you are graded](evaluacion.html) page).
- `81525f2` Brand kit, bilingual README, the checker `scripts/check-course.mjs` and the GitHub Pages workflow.
- `12c4679` AI-QA, mutants, pipelines and scientific QA modules merged in: 35 modules, 429 quiz questions, the 20-week route.
- `d59255f` README, banner, diagram and animations with the 35 modules and the 20-week route.
- `f86e60d` Google sign-in and progress in Firestore come back, with guest progress merged into the account.
- `465b528` Bilingual ES/EN structure: texts in `i18n/`, with Spanish as the fallback.
- `391d266` The whole course in English; `<User>` and `<nombre>` placeholders made visible.
- Content corrections, so that every number matches its lab repo: `1034485` (the Lean rejection is in stderr; the hook has 33 cases), `000a8e7` (restful-booker failed on format in 112 files on 15 Oct and in 2 on 16 Oct), `cd0f5ce` (experiment 02 scores 5/7 with `viewer-create`), `e37ed18` (the civica metamorphic relation was backwards), `bb4e6b0` (the war-paradigm 03 hook has 40 cases and six known limits), `f3565cc` (the civica ledger remembers, forgets after 5 runs and warns if it is corrupt), `6f934ea`, `cf20d6f` and `8ad27cc` (the 93.1 % of agent-eval-jev is agreement with labels written by AI and reviewed by a person; the review left no case-by-case record; it cannot be shown that the labels came before the judge), `00f2220` (the 8/10 and κ 0.58 of qa-eval-lab are an illustrative sample, not a measurement).

---

## Español

### Diciembre de 2026

- `c5b7be7` Nuevo módulo m34 «Probar agentes de IA» (nivel 3) con 12 preguntas de escenario, 11 términos de glosario y un laboratorio en `labs/agentes-ia/` (fallas sembradas, evaluadores por código, juez con kappa, k repeticiones, 7 mutantes con predicción escrita antes; el control que debe fallar sale con 1).
- `2af15b6` Nuevo módulo m35 «Entrevista técnica sin IA» (etapa de carrera) con cuatro retos cronometrados en `retos/entrevista/` (Playwright + TypeScript, SQL a mano, YAML de GitHub Actions, debugging con reporte del bug); cada uno con verificador, solución de referencia y un control que debe fallar.
- El curso queda con 37 módulos y 453 preguntas de quiz, al 100 % en español e inglés.
- Documentación: los README listan los cinco videos publicados y el módulo 04 como próximo, dicen que el curso está completo en español y en inglés, nombran este repo y su GitHub Pages como el sitio oficial (el sitio anterior de 16 módulos se retiró el 13 de octubre de 2026) y anuncian los dos módulos nuevos.
- Nuevos `CHANGELOG.md` y `CONTRIBUTING.md` / `CONTRIBUTING.es.md`; `videos/VIDEO-KIT.md` describe el flujo de producción vigente, y los documentos de videos tienen versión en inglés.

### Noviembre de 2026

- 2026-11-03 · `f31fb4a` Enlaces de los videos 3 y 3.1 (módulo 03, diseño de pruebas), con sus guiones y escenas.

### Octubre de 2026

**Videos (28 de octubre)**

- `d26aee0` Guiones en español e inglés, escenas, datos de los gráficos y salidas reales de terminal de los videos del curso en [`videos/`](videos/README.md). El video 01 (Mentalidad QA) queda enlazado desde los README.
- `1bf75db` Enlaces de los videos 2 y 2.1 (módulo 02, WAR Paradigm).

**Cazabichos, el juego para niños (27 de octubre)**

- `8465689` Prototipo jugable de Cazabichos, un juego 3D en el navegador.
- `7c56307` Cámara y acciones con el mouse.
- `1aae43b` Tildes en los textos de los controles.
- `bf55b64` Personajes rediseñados y letreros ordenados.
- `c343d41` La portada enlaza el juego.

**Curso público, evaluación e inglés al 100 % (26 de octubre)**

- `c439f95` Versión pública limpia del curso.
- `af9d64d` Curso actualizado a 31 módulos en 4 niveles, con reglas de evaluación claras (la página [Cómo te evalúas](evaluacion.html)).
- `81525f2` Kit de marca, README bilingüe, el verificador `scripts/check-course.mjs` y el workflow de GitHub Pages.
- `12c4679` Entran los módulos de AI-QA, mutantes, pipelines y QA científico: 35 módulos, 429 preguntas de quiz y la ruta de 20 semanas.
- `d59255f` README, banner, diagrama y animaciones con los 35 módulos y la ruta de 20 semanas.
- `f86e60d` Vuelven el login con Google y el avance en Firestore, y el avance de invitado se suma a la cuenta.
- `465b528` Estructura bilingüe ES/EN: textos en `i18n/`, con respaldo en español.
- `391d266` El curso completo en inglés; los marcadores `<User>` y `<nombre>` quedan visibles.
- Correcciones de contenido, para que cada cifra coincida con su repo de laboratorio: `1034485` (el rechazo de Lean está en stderr; el hook tiene 33 casos), `000a8e7` (restful-booker falló por formato en 112 archivos el 15 de octubre y en 2 el 16), `cd0f5ce` (el marcador del experimento 02 es 5/7 con `viewer-create`), `e37ed18` (la relación metamórfica de civica iba al revés), `bb4e6b0` (el hook de war-paradigm 03 tiene 40 casos y seis límites conocidos), `f3565cc` (el ledger de civica recuerda, olvida tras 5 corridas y avisa si está corrupto), `6f934ea`, `cf20d6f` y `8ad27cc` (el 93.1 % de agent-eval-jev es acuerdo con etiquetas redactadas por IA y revisadas por una persona; la revisión no dejó registro caso por caso; no se puede probar que las etiquetas fueran antes del juez), `00f2220` (el 8/10 y el κ 0.58 de qa-eval-lab son una muestra ilustrativa, no una medición).
