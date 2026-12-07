[Leer en español](CONTRIBUTING.es.md)

# Contributing

Thanks for wanting to improve the course. This guide explains how the repo is built, how to add a module with its quiz in both languages, how to check your change and what the content rules are.

## How the course is built

It is a static site with no build step and no backend. GitHub Pages serves the repository root as it is.

| Path | What it holds |
|---|---|
| [`course.json`](course.json) | What does not depend on the language: module order, `id`, level (`track`: `n1`–`n4` or `cap`), icon, stars, weeks and resource links (`res`). Also `qn` (questions per quiz, 8) and `qpass` (share needed to pass). |
| [`i18n/es/`](i18n/es/) and [`i18n/en/`](i18n/en/) | All the texts. Both folders have the same files and the same keys. |
| `i18n/*/modules-*.json` | One object per module `id`: `title`, `hours`, `mentor`, `kid`, `obj`, `pre`, `theory`, `res`, `hands`, `crit`, `deliver`, `mut` and a rubric (`top` for the generic one, or `rubm` with rows `{ "row", "levels": [4 texts] }`). |
| `i18n/*/quiz-*.json` | One bank per module `id`: a list of `{ "q", "o": [options], "a": index of the right option, "why" }`. |
| `i18n/*/exam.json` | The final exam, same format, under the key `final`. |
| `i18n/*/glossary.json` | A list of `{ "term", "def" }`. |
| `i18n/*/pages.json` | The home page and the [How you are graded](evaluacion.html) page. |
| `i18n/*/ui.json` | Interface texts. |
| [`app.js`](app.js) / [`i18n.js`](i18n.js) | `app.js` draws the course; `i18n.js` loads the texts and falls back to Spanish when an English text is empty. |
| [`juego/`](juego/) | Cazabichos, the kids' game. `node juego/prueba.mjs` checks its game logic. |
| [`videos/`](videos/README.en.md) | Scripts, scenes, chart data and real outputs of the videos. The rules are in [`videos/VIDEO-KIT.en.md`](videos/VIDEO-KIT.en.md). |
| [`scripts/check-course.mjs`](scripts/check-course.mjs) | The checker. |

## Add a module

1. **`course.json`:** add an entry in `modules`, at the place in the route where it goes, with a new `id` (for example `m33`), its `track`, `icon`, `level`, `weeks` and one `res` item per resource.
2. **Spanish texts:** in one of the `i18n/es/modules-*.json` files, add an object under the same `id` with every field listed above. `res` needs exactly as many items `{ "label", "type" }` as `course.json` has for that module.
3. **English texts:** the same object, with the same keys and the same number of items in every list, in the `i18n/en/` file with the same name. Adapt the text so it reads naturally in English; do not leave it empty.
4. **Quiz in both languages:** in `i18n/es/quiz-*.json`, add a bank under the same `id` with at least 8 questions. Each `why` explains why the right option is right. In `i18n/en/quiz-*.json`, the same questions in the same order, with the same number of options and the same `a`.
5. **Glossary:** if the module brings new terms, add them to both `glossary.json` files, in the same position, so both lists stay the same length.
6. **A new file?** The checker reads every `.json` in the folder, but the site does not: add the name to `FILES` in `app.js` and to the `Object.assign` line that joins the modules or the quizzes.
7. Run the checker and open the site locally (below).

## Check your change

```bash
python3 -m http.server 8080        # open http://localhost:8080
node scripts/check-course.mjs      # must end with exit code 0
```

Today it prints:

```
35 modules · 4 levels + final project
429 quiz questions · 0 problems
en: 4285/4285 texts translated (100%)
```

It checks that every module has all its fields and a rubric, that every quiz bank has at least `qn` questions, that every answer points to an option that exists, that `i18n/es` and `i18n/en` have the same files, keys and list sizes, and that every English question keeps the options count and the right answer of the Spanish one. Each problem is printed as a line that starts with `✗`, and the exit code is 1.

**The control that must fail.** Before you trust a green run, watch the checker catch a planted mistake. In any question of an `i18n/es/quiz-*.json` file, change `"a"` to `9`, run the checker and confirm that it exits with code 1 and prints `3 problems`: the Spanish answer is out of range (`✗ es <id>[<n>]: answer index out of range`), and the English question no longer matches the Spanish one (two more lines). If you plant the same `9` in the English file too, it prints `2 problems`, one per language. Then undo the change with `git checkout -- i18n/` and run it again until it shows `0 problems`. If the planted mistake does not make it fail, the checker is broken: report it before anything else.

## How it is deployed

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs on every push to `main` (and by hand with `workflow_dispatch`). It runs `node scripts/check-course.mjs` and, only if it ends with 0, publishes the repository root to GitHub Pages. A broken quiz never reaches the site. Work in a branch and open a pull request against `main`.

## Content rules

- **Real evidence only.** Every number, result, version or command in a module comes from a run you can point to: a public repo with its commit, an official doc, or a run you recorded. Write down the date and the versions.
- **Recorded runs, not invented ones.** Terminal outputs on screen or in a lab are copied from a real run. If you shortened one, say so. Do not write the output you expect to see.
- **Say when evidence is not independent**, for example when the same person built the test and the system, or when an AI assistant ran something under your direction.
- **No copied third-party material.** Link to it and explain it in your own words. Short quotes go with their source.
- **No private data:** no keys, no client names, no internal processes of any company.
- **Both languages in the same change.** A text in Spanish without its English version (or the other way around) is not finished.
- Plain words, with every new term defined the first time it appears. Spanish from Colombia.
- Commits use [Conventional Commits](https://www.conventionalcommits.org/) (`feat(curso): …`, `fix(contenido): …`, `docs: …`).

## License

By contributing you agree that your code is published under [MIT](LICENSE) and your course content under [CC BY 4.0](LICENSE-CONTENT), the same as the rest of the repo.
