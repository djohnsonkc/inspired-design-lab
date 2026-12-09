"""Build staged-disclosure review packets for a batch of runs.

Usage: python3 -I scripts/packet.py <repo> <runs_root> <results_root> <batch_name> <repeat list, e.g. 1>
Reads private/runs.plan.csv. For each task, assigns random neutral labels to that task's runs and writes:
  <results_root>/packets/<batch>/stage1/<task>/{README.md, fixture/, <L>/...}   experience review
  <results_root>/packets/<batch>/stage2/<task>/<L>/...                        technical verification
  <results_root>/packets/<batch>/stage3/<task>/<L>/summary.md + mapping.csv   process review and unblinding
and zips each stage separately. The private mapping is also written to eval/phase0/private/.
"""
import csv, os, random, re, shutil, sys

repo, runs_root, results_root, batch, repeats = sys.argv[1:6]
repeats = {int(x) for x in repeats.split(",")}
p0 = os.path.join(repo, "eval", "phase0")
plan = [r for r in csv.DictReader(open(os.path.join(p0, "private", "runs.plan.csv"))) if int(r["repeat"]) in repeats]
base = os.path.join(results_root, "packets", batch)
shutil.rmtree(base, ignore_errors=True)

REVIEW = {
    "all": ("Stage 1: score each design with the Stage B anchors (Appendix A) and the frozen profile in PROTOCOL.md, "
            "with specific observations, and record Stage C pairwise preferences (ties allowed). Mark dimensions Not observable "
            "or Not applicable where needed. Submit before requesting Stage 2."),
    "T1": "Reported separately from other tasks (Annomation contamination). Interaction recording covers the demo.",
    "T3": "Compare with fixture/ (the host page before the change). The recording shows keyboard start, progression, Escape, and host usability.",
    "T5": ("Before scoring, list the noteworthy operational findings you can identify from each dashboard "
           "(which locations need a call and why). The answer key is released only after that list is recorded."),
    "T7": "Compare with fixture/ (before). Includes the form at 360 and 1280 and the submitted payload.",
    "T11": "Judge execution of the requested aesthetic (contrast, hierarchy, craft, content integrity), not whether it avoids gradients or glass.",
}
STAGE1 = ("fold-", "shot-", "step-", "form-", "submitted-", "interaction.webm")
STAGE2 = ("checks.json", "axe.json", "styles.json", "console.json", "interaction.json", "diff-", "data-reference")

def scrub(text, run_id):
    text = re.sub(r"/home/claude/[^\s`'\")]*", "<path>", text)
    return text.replace(run_id, "<run>")

mapping = []
for task in sorted({r["task"] for r in plan}, key=lambda t: int(t[1:])):
    runs = [r for r in plan if r["task"] == task]
    labels = [chr(65 + i) for i in range(len(runs))]
    random.SystemRandom().shuffle(labels)
    t1 = os.path.join(base, "stage1", task)
    os.makedirs(t1, exist_ok=True)
    prompt = open(os.path.join(p0, "tasks", f"{task}.md")).read().split("## Prompt", 1)[1].strip()
    with open(os.path.join(t1, "README.md"), "w") as f:
        f.write(f"# {task}: review packet, Stage 1\n\n## Task prompt given to every run\n\n{prompt}\n\n## Reviewing\n\n{REVIEW['all']}\n\n{REVIEW[task]}\n\n"
                "Each lettered folder is one run. `preview/index.html` opens the delivered page locally.\n")
    fx_caps = os.path.join(results_root, "fixture-captures", task)
    if os.path.isdir(fx_caps):
        shutil.copytree(fx_caps, os.path.join(t1, "fixture"))
    for r, L in zip(sorted(runs, key=lambda r: r["id"]), labels):
        mapping.append({"batch": batch, "task": task, "label": L, "id": r["id"], "condition": r["condition"], "repeat": r["repeat"]})
        res = os.path.join(results_root, r["id"])
        s1 = os.path.join(t1, L); s2 = os.path.join(base, "stage2", task, L); s3 = os.path.join(base, "stage3", task, L)
        for d in (s1, s2, s3):
            os.makedirs(d, exist_ok=True)
        for name in sorted(os.listdir(res)) if os.path.isdir(res) else []:
            src = os.path.join(res, name)
            if name.startswith(STAGE1):
                shutil.copy2(src, s1)
            elif name.startswith(STAGE2):
                shutil.copy2(src, s2)
        out = os.path.join(runs_root, r["id"], "out")
        if os.path.isdir(out):
            ign = shutil.ignore_patterns("node_modules", ".*")
            shutil.copytree(out, os.path.join(s1, "preview"), ignore=ign)
            shutil.copytree(out, os.path.join(s2, "source"), ignore=ign)
        summ = os.path.join(res, "summary.md")
        if os.path.exists(summ):
            open(os.path.join(s3, "summary.md"), "w").write(scrub(open(summ).read(), r["id"]))
    if task == "T5":
        os.makedirs(os.path.join(base, "stage2", task), exist_ok=True)
        shutil.copy2(os.path.join(p0, "private", "ANOMALIES.private.md"), os.path.join(base, "stage2", task, "ANSWER-KEY-release-after-findings-list.md"))

for stage in ("stage1", "stage2", "stage3"):
    if stage == "stage3":
        with open(os.path.join(base, stage, "mapping.csv"), "w", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(mapping[0].keys())); w.writeheader(); w.writerows(mapping)
    shutil.make_archive(os.path.join(base, f"{batch}-{stage}"), "zip", os.path.join(base, stage))
with open(os.path.join(p0, "private", f"mapping.{batch}.private.csv"), "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(mapping[0].keys())); w.writeheader(); w.writerows(mapping)
print(f"packets written to {base}")
