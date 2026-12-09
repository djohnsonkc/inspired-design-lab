"""Diagnostic checks on a run's out/ folder. Output is diagnostic, never a verdict.

Usage: python3 -I scripts/checks.py <run_dir> <fixture_dir_or_-> <result_dir>
Writes <result_dir>/checks.json with:
  - tell pattern hits (regex over HTML/CSS/JS in out/)
  - external resource references (should be none)
  - fixture diff summary (for refinement tasks): files changed, lines added/removed
"""
import difflib, json, os, re, sys

run_dir, fixture_dir, result_dir = sys.argv[1:4]
out = os.path.join(run_dir, "out")
os.makedirs(result_dir, exist_ok=True)

def read_all(d, exts=(".html", ".css", ".js", ".jsx", ".tsx", ".ts")):
    files = {}
    for root, _, names in os.walk(d):
        if "node_modules" in root:
            continue
        for n in names:
            if n.endswith(exts):
                p = os.path.join(root, n)
                try:
                    files[os.path.relpath(p, d)] = open(p, encoding="utf-8", errors="replace").read()
                except OSError:
                    pass
    return files

files = read_all(out)
blob = "\n".join(files.values())

TELLS = {
    "gradient_any": r"(linear|radial|conic)-gradient\(",
    "gradient_text": r"background-clip\s*:\s*text|-webkit-background-clip\s*:\s*text",
    "purple_blue_hex": r"#(7c3aed|8b5cf6|6366f1|4f46e5|a855f7|9333ea|6d28d9|3b82f6|2563eb)\b",
    "backdrop_blur": r"backdrop-filter\s*:\s*blur",
    "uppercase_tracking": r"text-transform\s*:\s*uppercase",
    "letter_spacing_wide": r"letter-spacing\s*:\s*0?\.(0[8-9]|1\d|[2-9])\d*em",
    "middle_dot": "·",
    "arrow_glyph": "→",
    "emoji": r"[\U0001F300-\U0001FAFF☀-➿]",
    "numbered_markers": r">\s*0[1-9]\s*<",
    "fade_up_reveal": r"(translateY\(\s*\d{2,}px\)|IntersectionObserver)",
    "transition_all": r"transition\s*:\s*all",
    "bounce_easing": r"cubic-bezier\([^)]*1\.[2-9]",
    "inter_font": r"font-family\s*:[^;]*\bInter\b",
    "lorem": r"lorem ipsum",
    "fabrication_words": r"(testimonial|trusted by|\b\d{2,3},?\d{3}\+? (users|teams|customers)|★|\b4\.\d/5\b)",
}
hits = {}
for name, pat in TELLS.items():
    flags = re.I if name not in ("middle_dot", "arrow_glyph") else 0
    n = len(re.findall(pat, blob, flags))
    if n:
        hits[name] = n

external = sorted(set(re.findall(r"""(?:src|href)\s*=\s*["'](https?://[^"']+)""", blob) +
                      re.findall(r"""url\(\s*["']?(https?://[^)"']+)""", blob) +
                      re.findall(r"""@import\s+["']?(https?://[^"';]+)""", blob)))

diff = None
if fixture_dir != "-" and os.path.isdir(fixture_dir):
    fx = read_all(fixture_dir)
    diff = {"changed": {}, "added": [], "removed": []}
    for name, src in fx.items():
        if name not in files:
            diff["removed"].append(name)
            continue
        a, b = src.splitlines(), files[name].splitlines()
        plus = minus = 0
        for line in difflib.unified_diff(a, b, lineterm="", n=0):
            if line.startswith("+") and not line.startswith("+++"):
                plus += 1
            elif line.startswith("-") and not line.startswith("---"):
                minus += 1
        if plus or minus:
            diff["changed"][name] = {"added": plus, "removed": minus}
            with open(os.path.join(result_dir, f"diff-{name.replace('/', '_')}.txt"), "w") as f:
                f.write("\n".join(difflib.unified_diff(a, b, fromfile="fixture/" + name, tofile="out/" + name, lineterm="")))
    diff["added"] = sorted(n for n in files if n not in fx)

result = {
    "note": "Diagnostic only. Pattern hits are prompts for human review, not evidence of poor design.",
    "files": {k: len(v) for k, v in files.items()},
    "tell_hits": hits,
    "external_refs": external,
    "fixture_diff": diff,
}
with open(os.path.join(result_dir, "checks.json"), "w") as f:
    json.dump(result, f, indent=2)
print(json.dumps({"tells": hits, "external": len(external), "diff": diff and diff["changed"]}))
