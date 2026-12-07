[Leer en español](VIDEO-KIT.md)

# Course video kit

Rules for turning each course module into animated videos. The source of every module is this repo: [`course.json`](../course.json) gives the order and the id; the texts are in `i18n/es/modules-*.json` and `i18n/es/quiz-*.json` (and in `i18n/en/` for the English script). Published course: https://criguex.github.io/qa-automation-course/

## Status

Production has started. Modules 01, 02 and 03 are on YouTube ([@criguex](https://www.youtube.com/@criguex)), and module 04 is ready and coming soon. The list with links is in [README.en.md](README.en.md).

## Current format

- Animated, no camera: branded scenes with a voice-over. Nobody on screen.
- Each module comes out as two videos of about 10 to 15 minutes: **N** (the idea, explained with analogies) and **N.1** (hands-on). Module 01 came out as a single video, before this format.
- Explained so anyone can follow it: one analogy and one chart per concept, lots of graphics on screen, short sentences, and every term defined the first time.
- At about 150 words per minute, each part has between 1,500 and 2,250 words of narration.
- Synthetic ElevenLabs voice with a Colombian accent. The text is in the first person: it is Cristian telling his own work.
- Our own Spanish subtitles (`.es`), made from the script, not YouTube's automatic ones.
- The videos are in Spanish. Every module also has a full English script, adapted to sound natural (not a word-for-word translation).

## Production flow

1. **ES/EN script** from the course module, with its sources (`fuentes.md`).
2. **`escenas.json`**: what is on screen for each block of the script.
3. **Render**: voice, charts and scenes into one video. The renderer is a private tool; only its inputs are published here (`render/render.json` and `render/salidas/`).
4. **Frame review**: frames are taken from the whole video and checked one by one (cut-off text, empty charts, states in the wrong color, numbers that do not match `fuentes.md`). Automatic measurements do not replace this look.
5. **Publishing** on YouTube with `metadata.es.md` and the subtitles.
6. **Copy to the public repo**: scripts, scenes, chart data and real outputs are copied to `videos/` in this repo, and the link is added to [README.en.md](README.en.md) and to the main README.

## One folder per video

`NN-<id>/` is the module's source package (NN = position 01–35 in `course.json`, `<id>` = module id, for example `m30`). The two parts live in `NN-<id>-p1/` (N) and `NN-<id>-p2/` (N.1).

- `guion.es.md` and `guion.en.md`: the full narration, in blocks with a `[mm:ss]` timestamp. Each block names the scene it goes with (`→ E07`).
- `escenas.json`: a list of scenes `{id, inicio, fin, tipo, visual, texto_pantalla:{es,en}, assets, notas_animacion}`.
  - `tipo` is one of: `titulo`, `animacion`, `diagrama`, `terminal`, `codigo`, `navegador`, `quiz`, `analogia`, `resumen`.
  - In `terminal` and `codigo`: only REAL commands and outputs copied from the repos or the module's lab, with the path they come from.
- `render/render.json`: chart data and the narration words that trigger each element.
- `render/salidas/`: real outputs of the labs; `capturas.sh` generates them again.
- `metadata.es.md` and `metadata.en.md`: title (60 characters or fewer), description with chapters (timestamps), 10 tags, thumbnail text (4 words or fewer) and links to the course module and the repos.
- `fuentes.md`: every claim with data (numbers, results, versions) has its source (repo file, section or URL). Anything without a source stays out of the script.

## Structure

**Part N (the idea)**

1. **Hook (0:00–0:45).** A real problem from the module: a failure, a false green or a mutant that survives. No "hi, welcome".
2. **Explained like you're 8.** The module's analogy, animated.
3. **Theory** in 3 to 5 blocks with animated diagrams.
4. **Wrap-up:** 3 key ideas and what part N.1 does.

**Part N.1 (hands-on)**

1. **Step-by-step lab:** terminal and browser with the real commands of the module and the public repos.
2. **WAR mutation of the week:** break something on purpose and see if the tests notice.
3. **The challenge and how it is graded:** verifiable criteria and rubric.
4. **On-screen mini quiz:** 3 questions from the module's bank, with a pause.
5. **Wrap-up:** summary and the next module.

## Brand

- Palette: navy #071B2B, deep #0D2638, panel #123448, grid #214456, mint #55DFBD (good), coral #FB8176 (failure), gold #FFC56E (watch out), text #F4F7F5 / #ABC0C8.
- States always with symbol + word (✓ pass, ✗ fail, ⚠ watch out).
- On-screen signature: `Cristian Guerra · QA · Medellín`.

## Rules

- Do not invent data, metrics, results, clients or commands. Everything comes from the module, from Cristian's public repos or from official docs. Numbers and warnings already in the course are quoted as they are, for example: "qa-eval-lab's CI without the secret does not evaluate the LLM".
- When an AI assistant ran something under Cristian's direction, the script says so.
- Warm, concrete narration, with no filler and no AI tics.
- No keys, private data or internal details of the renderer in this repo.
