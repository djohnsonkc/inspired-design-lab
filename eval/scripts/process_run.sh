#!/usr/bin/env bash
# Usage: scripts/process_run.sh <run_id>   (run from eval/)
set -u
export PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers
id=$1; RUNS=/home/claude/runs; RES=/home/claude/runs-results/$id
task=$(awk -F, -v i="$id" '$2==i{print $3}' phase0/private/runs.plan.csv)
mkdir -p "$RES"
fx="-"; [ -d "phase0/fixtures/$task" ] && [ "$task" != "T5" ] && fx="phase0/fixtures/$task"
node scripts/render.mjs "$RUNS/$id/out" "$RES" 2>&1 | tail -1
node scripts/interact.mjs "$task" "$RUNS/$id/out" "$RES" 2>&1 | tail -1
python3 -I scripts/checks.py "$RUNS/$id" "$fx" "$RES" 2>&1 | tail -1
[ "$task" = "T5" ] && cp phase0/data-reference-T5.md "$RES/data-reference-T5.md"
echo "processed $id"
