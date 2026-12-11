#!/usr/bin/env bash
set -euo pipefail
DESTINO="$(cd "$(dirname "$0")" && pwd)"
LAB="$(mktemp -d "/tmp/qa-m05-p1.XXXXXX")"
trap 'rm -rf "$LAB"' EXIT
export GIT_TERMINAL_PROMPT=0
WAR=e6ce6d43b24af993f1a894389af98c8627146ae5
PJ=e68a4cd42aafc77dccd10e8fffb4ca486dbbe2db
SR=38c99f07b97c3ea1912f75107f92c0075a6f4037
git clone -q https://github.com/criguex/war-paradigm.git "$LAB/war"
git clone -q https://github.com/criguex/playwright-jev.git "$LAB/pj"
git clone -q https://github.com/criguex/spec-review-case-study.git "$LAB/sr"
git -C "$LAB/war" checkout -q --detach "$WAR"
git -C "$LAB/pj" checkout -q --detach "$PJ"
git -C "$LAB/sr" checkout -q --detach "$SR"
{ git -C "$LAB/war" rev-parse HEAD; git -C "$LAB/pj" rev-parse HEAD; git -C "$LAB/sr" rev-parse HEAD; } > "$DESTINO/commits.txt"
cd "$LAB/war/experiments/03-second-brain"
grep -F 'Specimen' README.md > "$DESTINO/specimen.txt"
grep -F 'instead of placeholders' "vault/04 Sessions/2026-09-24 - mutants on DocFlow.md" > "$DESTINO/sesion_sin_relleno.txt"
grep -F '[[Roles and permissions]]' "vault/03 Knowledge/Test data - users.md" > "$DESTINO/hilo_roles.txt"
grep -F 'The map, not the territory' "vault/00 - READ FIRST.md" > "$DESTINO/mapa.txt"
cat .claude/settings.json > "$DESTINO/hook_settings.json"
grep -E '^(PROTECTED=|  exit 2)' hooks/block-push-to-main.sh > "$DESTINO/hook_bloqueo.txt"
cd "$LAB/sr"
grep -c '^- \[ \]' docs/checklist.es.md > "$DESTINO/checklist_casillas.txt"
grep '^- \[ \]' docs/checklist.es.md | grep -c '\[F[0-9]' > "$DESTINO/checklist_con_hallazgo.txt"
grep -F 'Cada línea existe' docs/checklist.es.md > "$DESTINO/checklist_origen.txt"
grep -F '[F06]' docs/checklist.es.md > "$DESTINO/checklist_f06.txt"
cd "$LAB/pj"
grep -F 'Each item is a command' docs/GOAL.md > "$DESTINO/goal_regla.txt"
grep -E '^\| (1|8) \|' docs/GOAL.md > "$DESTINO/goal_filas.txt"
grep -Fx '26' "$DESTINO/checklist_casillas.txt" > /dev/null
grep -Fx '22' "$DESTINO/checklist_con_hallazgo.txt" > /dev/null
grep -F '"matcher": "Bash"' "$DESTINO/hook_settings.json" > /dev/null
grep -F 'npm ci' "$DESTINO/goal_filas.txt" > /dev/null
grep -F '0 flaky' "$DESTINO/goal_filas.txt" > /dev/null
