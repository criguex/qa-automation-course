#!/usr/bin/env bash
set -euo pipefail
# Log histórico conservado en ci_historico.txt; consulta original (no ejecutar: los logs caducan): gh run view 36275832117 -R criguex/jev-ci-triage --log-failed | grep -o "error TS2307.*js'" | sort -u
DESTINO="$(cd "$(dirname "$0")" && pwd)"
LAB="$(mktemp -d "/tmp/qa-m04-p1.XXXXXX")"
trap 'rm -rf "$LAB"' EXIT
export GIT_TERMINAL_PROMPT=0
TRIAGE=1521ce5169481c75d2479a9d523917fb525394c9
IMPACT=163fb8fc6f6f629adf8d0b4e0a5fa756e2fbae7e
git clone -q https://github.com/criguex/jev-ci-triage.git "$LAB/triage"
git clone -q https://github.com/criguex/jev-test-impact.git "$LAB/impact"
cd "$LAB/triage"
git checkout -q --detach "$TRIAGE^"
git check-ignore --no-index -v src/report/html.ts report/index.html > "$DESTINO/ignore_antes.txt"
git checkout -q --detach "$TRIAGE"
git check-ignore --no-index --verbose src/report/html.ts report/index.html > "$DESTINO/ignore_despues.txt"
git diff HEAD^ HEAD -- .gitignore > "$DESTINO/ignore.diff"
git ls-files src/report > "$DESTINO/report_rastreado.txt"
git rev-parse HEAD > "$DESTINO/triage_commit.txt"
cd "$LAB/impact"
git checkout -q --detach "$IMPACT"
node -p 'require("./package.json").scripts["bench:history"]' > "$DESTINO/bench_script.txt"
node -p 'require("node:fs").existsSync("bench/build-history.ts")' > "$DESTINO/bench_existe.txt"
git rev-parse HEAD > "$DESTINO/impact_commit.txt"
grep -F 'src/report/html.ts' "$DESTINO/ignore_antes.txt" > /dev/null
if grep -F 'src/report/html.ts' "$DESTINO/ignore_despues.txt" > /dev/null; then exit 1; fi
grep -F 'report/index.html' "$DESTINO/ignore_despues.txt" > /dev/null
grep -Fx 'false' "$DESTINO/bench_existe.txt" > /dev/null
