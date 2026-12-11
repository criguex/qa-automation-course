#!/usr/bin/env bash
set -euo pipefail
DESTINO="$(cd "$(dirname "$0")" && pwd)"
LAB="$(mktemp -d "/tmp/qa-m04-p2.XXXXXX")"
trap 'rm -rf "$LAB"' EXIT
export GIT_TERMINAL_PROMPT=0 NO_COLOR=1 CI=1
export npm_config_cache="$LAB/npm-cache"
TRIAGE=1521ce5169481c75d2479a9d523917fb525394c9
IMPACT=163fb8fc6f6f629adf8d0b4e0a5fa756e2fbae7e
git clone -q https://github.com/criguex/jev-ci-triage.git "$LAB/triage"
git clone -q https://github.com/criguex/jev-test-impact.git "$LAB/impact"
cd "$LAB/triage"
git checkout -q --detach "$TRIAGE"
node --version > "$DESTINO/node.txt"
npm --version > "$DESTINO/npm.txt"
git --version > "$DESTINO/git.txt"
git rev-parse HEAD > "$DESTINO/triage_commit.txt"
npm ci --ignore-scripts --no-audit --no-fund > "$DESTINO/npm_ci.txt" 2>&1
npx --no-install tsc --version > "$DESTINO/tsc.txt" 2>&1
git checkout -q --detach "$TRIAGE^"
git check-ignore --no-index -v src/report/html.ts report/index.html > "$DESTINO/ignore_antes.txt"
git checkout -q --detach "$TRIAGE"
git diff HEAD^ HEAD -- .gitignore > "$DESTINO/ignore.diff"
git check-ignore --no-index -v src/report/html.ts report/index.html > "$DESTINO/ignore_despues.txt"
git ls-files src/report > "$DESTINO/report_rastreado.txt"
git switch -c docs/setup-local > "$DESTINO/rama.txt" 2>&1
git branch --show-current > "$DESTINO/rama_actual.txt"
mv package-lock.json "$LAB/package-lock.json"
if npm ci --ignore-scripts --no-audit --no-fund > "$DESTINO/sin_lock.txt" 2>&1; then
  printf '%s\n' 'npm ci aceptó un proyecto sin lockfile' >&2
  exit 1
else
  printf '%s\n' "$?" > "$DESTINO/sin_lock_exit.txt"
fi
mv "$LAB/package-lock.json" package-lock.json
npm ci --ignore-scripts --no-audit --no-fund > "$DESTINO/restaurado.txt" 2>&1
git diff --exit-code -- package.json package-lock.json > "$DESTINO/sin_cambios.txt"
cd "$LAB/impact"
git checkout -q --detach "$IMPACT"
git rev-parse HEAD > "$DESTINO/impact_commit.txt"
npm ci --ignore-scripts --no-audit --no-fund > "$DESTINO/impact_ci.txt" 2>&1
node -p 'require("./package.json").scripts["bench:history"]' > "$DESTINO/bench_script.txt"
node -p 'require("node:fs").existsSync("bench/build-history.ts")' > "$DESTINO/bench_existe.txt"
if npm run bench:history > "$DESTINO/bench_error.txt" 2>&1; then
  printf '%s\n' 'El script bench:history ya funciona; revisar la evidencia' >&2
  exit 1
else
  printf '%s\n' "$?" > "$DESTINO/bench_exit.txt"
fi
grep -F 'existing package-lock.json' "$DESTINO/sin_lock.txt" > /dev/null
grep -F 'ERR_MODULE_NOT_FOUND' "$DESTINO/bench_error.txt" > /dev/null
grep -F 'bench/build-history.ts' "$DESTINO/bench_error.txt" > /dev/null
grep -Fx '1' "$DESTINO/sin_lock_exit.txt" > /dev/null
grep -Fx '1' "$DESTINO/bench_exit.txt" > /dev/null
grep -Fx 'false' "$DESTINO/bench_existe.txt" > /dev/null
if grep -F 'src/report/html.ts' "$DESTINO/ignore_despues.txt" > /dev/null; then exit 1; fi
