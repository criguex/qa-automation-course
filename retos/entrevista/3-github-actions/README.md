**English** · [Español](README.es.md)

# Challenge 3 · GitHub Actions YAML from scratch

**Time:** 30 minutes. **You deliver:** `mi-solucion/ci.yml`.

## The request

> I am the tech lead at Tostadero. The Playwright suite for the cart exists, but nobody runs it: it breaks and we find out in production. I need the CI workflow, written by you, that runs it on every change. We will review it before turning it on.

The repo the workflow goes in has `package.json` and `package-lock.json` at the root, the Playwright tests and their config; the HTML reporter writes the report to `playwright-report/`. Requirements:

1. It triggers on `push` to the `main` branch **only** and on **every** `pull_request` (no branch filter).
2. Least privilege: `contents: read`, and no write permission at all.
3. If a new push arrives on the same branch or PR, the running workflow is cancelled: `concurrency` with a `group` that includes `github.ref` (or `github.head_ref`) and `cancel-in-progress: true`.
4. A single job, on `ubuntu-24.04` (a fixed image, not `latest`), with `timeout-minutes` of 20 or less.
5. Steps, in this order:
   1. `actions/checkout`;
   2. `actions/setup-node` with `node-version: 24` and `cache: npm`;
   3. `npm ci` (never `npm install`);
   4. `npx playwright install --with-deps chromium`;
   5. `npx playwright test`;
   6. `actions/upload-artifact` with `name: playwright-report` and `path: playwright-report/`, uploaded **even when tests fail** (`if: ${{ !cancelled() }}` or `if: always()`).
6. If the tests fail, the job is red: no `continue-on-error`, `|| true`, `|| exit 0` or `set +e`.
7. Every action is pinned to a version (`@v7`, `@v7.0.1` or a 40-character SHA), never to a branch like `@main`.

No internet or GitHub account needed: the verifier reads your YAML with a parser and checks the structure, not the text.

## How to run

```bash
cd retos/entrevista
npm run verificar:3 -- 3-github-actions/mi-solucion
```

## How it is graded

The verifier parses `ci.yml` with the `yaml` library (YAML 1.2) and checks the requirements above, in 13 checks, against the structure: what triggers the workflow, the order of the steps, the condition on the report upload. So leaving the right words in comments or in the wrong place does not work.

A detail that comes up in interviews: YAML 1.1 parsers (PyYAML, for example) read the `on` key as the boolean `true`. GitHub understands it fine, but if you validate a workflow with one of those parsers, look for the key `True`.

The control in `control-malo/` has every keyword, but runs the tests before `npm ci` and with `|| true`, uses `permissions: write-all`, `ubuntu-latest`, `@main`, and uploads the report only when everything passes: the verifier rejects it.

## Rubric

| Level | What it looks like |
|---|---|
| 1 · Not met | No `ci.yml`, not valid YAML, or it does not run `npx playwright test`. |
| 2 · On the way | Runs the suite, but at least one requirement fails (order, permissions, report, hidden red, versions). |
| 3 · Pass | Passes all 13 checks. |
| 4 · Outstanding | Also, you put it in your own repo with the challenge 1 suite, the Actions run is green, and a second run with a test broken on purpose is red and keeps the report as an artifact; you hand in both links. |
