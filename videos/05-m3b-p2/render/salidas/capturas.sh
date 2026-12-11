#!/usr/bin/env bash
set -euo pipefail
DESTINO="$(cd "$(dirname "$0")" && pwd)"
LAB="$(mktemp -d "/tmp/qa-m05-p2.XXXXXX")"
trap 'rm -rf "$LAB"' EXIT
export GIT_TERMINAL_PROMPT=0 NO_COLOR=1 CI=1
export npm_config_cache="$LAB/npm-cache"
WAR=e6ce6d43b24af993f1a894389af98c8627146ae5
PJ=e68a4cd42aafc77dccd10e8fffb4ca486dbbe2db
git clone -q https://github.com/criguex/war-paradigm.git "$LAB/war"
git clone -q https://github.com/criguex/playwright-jev.git "$LAB/pj"
git -C "$LAB/war" checkout -q --detach "$WAR"
git -C "$LAB/pj" checkout -q --detach "$PJ"
{ git -C "$LAB/war" rev-parse HEAD; git -C "$LAB/pj" rev-parse HEAD; } > "$DESTINO/commits.txt"
node --version > "$DESTINO/node.txt"
git --version > "$DESTINO/git.txt"
cd "$LAB/war/experiments/03-second-brain"
ls vault > "$DESTINO/vault_ls.txt"
find vault -name '*.md' | wc -l > "$DESTINO/vault_notas.txt"
grep -E '^(4|7|9)\. ' "vault/Golden rules.md" > "$DESTINO/reglas_oro.txt"
grep -cE '^[0-9]\. ' "vault/Golden rules.md" > "$DESTINO/reglas_total.txt"
grep '^## ' "vault/99 Templates/Session note.md" > "$DESTINO/plantilla_sesion.txt"
grep '^## ' "vault/04 Sessions/2026-09-24 - mutants on DocFlow.md" > "$DESTINO/sesion_real.txt"
sed -n '1,6p' "vault/02 Workflows/Design scenarios with AI.md" > "$DESTINO/diseno_frontmatter.txt"
grep -E '^[0-9]\. ' "vault/02 Workflows/Design scenarios with AI.md" > "$DESTINO/diseno_lecturas.txt"
grep -F 'Do not invent roles or data' "vault/02 Workflows/Design scenarios with AI.md" > "$DESTINO/diseno_pedido.txt"
grep '^- \[ \]' "vault/01 QA process/Definition of done for a story.md" > "$DESTINO/dod_historia.txt"
npm run demo > "$DESTINO/demo.txt" 2>&1
npm test > "$DESTINO/test_verde.txt" 2>&1
grep -rl --include='*.md' '\[\[Test data - users' vault | sort > "$DESTINO/enlazan.txt"
mv "vault/03 Knowledge/Test data - users.md" .. > "$DESTINO/mv_fuera.txt" 2>&1
if npm test > "$DESTINO/test_mutante.txt" 2>&1; then
  printf '%s\n' 'npm test pasó sin la nota: la mutación sobrevivió' >&2
  exit 1
else
  printf '%s\n' "$?" > "$DESTINO/test_mutante_exit.txt"
fi
mv "../Test data - users.md" "vault/03 Knowledge/" > "$DESTINO/mv_dentro.txt" 2>&1
npm test > "$DESTINO/test_restaurado.txt" 2>&1
git status --short > "$DESTINO/estado_limpio.txt"
cd "$LAB/pj"
grep -F '| 12 |' docs/GOAL.md > "$DESTINO/goal_fila12.txt"
set +e
git grep -E 'v[c]k_[A-Za-z0-9]{8,}' > "$DESTINO/secretos_grep.txt" 2>&1
echo $? > "$DESTINO/secretos_grep_exit.txt"
set -e
{ git log -p | grep -cE 'v[c]k_[A-Za-z0-9]{8,}' || true; } > "$DESTINO/secretos_historial.txt"
grep -Fx '14' <(tr -d ' ' < "$DESTINO/vault_notas.txt") > /dev/null
grep -Fx '9' "$DESTINO/reglas_total.txt" > /dev/null
grep -Fx 'ℹ pass 45' "$DESTINO/test_verde.txt" > /dev/null
grep -Fx 'ℹ pass 44' "$DESTINO/test_mutante.txt" > /dev/null
grep -Fx 'ℹ fail 1' "$DESTINO/test_mutante.txt" > /dev/null
grep -Fx 'ℹ pass 45' "$DESTINO/test_restaurado.txt" > /dev/null
grep -Fx '1' "$DESTINO/test_mutante_exit.txt" > /dev/null
grep -Fx '1' "$DESTINO/secretos_grep_exit.txt" > /dev/null
grep -Fx '0' "$DESTINO/secretos_historial.txt" > /dev/null
test "$(wc -l < "$DESTINO/enlazan.txt" | tr -d ' ')" = 6
test "$(grep -c 'BLOCKED (exit 2)' "$DESTINO/demo.txt")" = 3
test ! -s "$DESTINO/estado_limpio.txt"
