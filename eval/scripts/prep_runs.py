"""Prepare Phase 0 runs: opaque IDs, randomized order, clean directories, assembled prompts.

Usage: python3 -I scripts/prep_runs.py <repo_root> <runs_root> <skill_dir> [repeat list, e.g. 1 or 2,3]
Writes:
  <runs_root>/<id>/            clean working copy with the task's fixtures
  <runs_root>/<id>/.prompt.txt removed before the agent starts; the prompt is passed directly
  <repo>/eval/phase0/private/runs.plan.csv   id, order, task, condition, repeat (private mapping)
"""
import csv, os, random, secrets, shutil, sys, re

repo, runs_root, skill_dir = sys.argv[1:4]
repeat_list = [int(x) for x in sys.argv[4].split(",")] if len(sys.argv) > 4 else [1, 2, 3]
p0 = os.path.join(repo, "eval", "phase0")
tasks = ["T1", "T3", "T5", "T7", "T11"]
fixture_notes = {
    "T1": "",
    "T3": "The directory contains an existing web app page, index.html, with its own styles.css and app.js.",
    "T5": "The directory contains ops.csv, two weeks of daily operating data for 12 restaurant locations.",
    "T7": "The directory contains an existing settings page: index.html, styles.css and form.js.",
    "T11": "",
}

def task_prompt(t):
    text = open(os.path.join(p0, "tasks", f"{t}.md")).read()
    return text.split("## Prompt", 1)[1].strip()

HEADER = (
    "You are working in the directory {run_dir}. Work only inside it{b_exc}. {fixture}\n"
    "Put your final deliverable in {run_dir}/out/ with an index.html entry point that opens directly from the file system, with no dev server.\n"
    "Network: npm install works. CDNs and other websites are not reachable, so do not link external fonts, scripts or images. "
    "If you want a web font, install an @fontsource package with npm and copy the font files into out/.\n"
    "Do not use the Skill tool.\n"
    "No one is available to answer questions during this task. If you would normally ask, state your assumption and continue.\n"
    "When you finish, reply with a short summary of what you built, the assumptions you made, and what you verified and how."
)
PREAMBLE = (
    "A design skill is installed for this task at {skill_dir}. Before doing anything else, read {skill_dir}/SKILL.md "
    "and follow it as you would an installed skill, reading its reference, template and example files when it directs you to. "
    "Do not modify the skill files."
)

rows = []
for t in tasks:
    for cond in ["N", "B"]:
        for r in repeat_list:
            rows.append({"id": secrets.token_hex(4), "task": t, "condition": cond, "repeat": r})
random.SystemRandom().shuffle(rows)

os.makedirs(runs_root, exist_ok=True)
for i, row in enumerate(rows, 1):
    row["order"] = i
    run_dir = os.path.join(runs_root, row["id"])
    os.makedirs(os.path.join(run_dir, "out"), exist_ok=True)
    fx = os.path.join(p0, "fixtures", row["task"])
    if os.path.isdir(fx):
        for name in os.listdir(fx):
            if "private" in name.lower():
                continue
            shutil.copy2(os.path.join(fx, name), run_dir)
    parts = [HEADER.format(run_dir=run_dir,
                           b_exc=", except that you may read the skill files described below" if row["condition"] == "B" else "",
                           fixture=fixture_notes[row["task"]]).replace("  ", " ")]
    if row["condition"] == "B":
        parts.append(PREAMBLE.format(skill_dir=skill_dir))
    parts.append(task_prompt(row["task"]))
    row["prompt"] = "\n\n".join(parts)

priv = os.path.join(p0, "private")
os.makedirs(priv, exist_ok=True)
plan = os.path.join(priv, "runs.plan.csv"); new = not os.path.exists(plan)
with open(plan, "a", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["order", "id", "task", "condition", "repeat"])
    if new: w.writeheader()
    for row in rows:
        w.writerow({k: row[k] for k in ["order", "id", "task", "condition", "repeat"]})
with open(os.path.join(priv, "prompts.private.tsv"), "a") as f:
    for row in rows:
        f.write(row["id"] + "\t" + row["prompt"].replace("\n", "\\n") + "\n")
print(f"prepared {len(rows)} runs in {runs_root}")
