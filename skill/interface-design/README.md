# interface-design

A Claude skill for designing, extending, refining and auditing web and app interfaces without generic AI-looking output. It works from a written brief (who, what, why, feel, how), studies inspiration sites for principles rather than copying them, follows your existing design system when you have one, and reports honestly on what it checked.

It merges two earlier drafts: `interface-design-brief` (specific anti-pattern catalog, plan-before-code, Tailwind and shadcn/ui rules) and `design-intelligence` (modes, design system policies, multi-surface briefs, acceptance criteria, honest quality gate). See `ASSESSMENT.md` for the comparison behind the merge.

## What's in the folder

| File | Purpose |
|---|---|
| `SKILL.md` | The process Claude follows. Loaded when the skill triggers. |
| `templates/DESIGN-BRIEF.md` | The brief to fill in. Long form, short form, and a Rosnet design system block. |
| `examples/annomation-design-brief.md` | A fully worked brief covering three surfaces. Shows the level of detail to aim for. |
| `references/tells.md` | Named anti-patterns in three tiers: Floor (never ships), Reflex (justify or change), Finish (polish). |
| `references/craft-rules.md` | Hierarchy, spacing, type, color, motion, states, copy and baseline engineering rules. |
| `references/system-fidelity.md` | Rules for working inside a design system, including Tailwind CSS and shadcn/ui specifics. |
| `references/quality-gate.md` | Pass / Needs work / Not verified gate, detailed checks, and the report format. |
| `references/sources.md` | Optional specialist skills and human-authored references, and how to combine them. |
| `CLAUDE-INSTRUCTIONS.md` | A compact version to paste into a Claude Project or CLAUDE.md, for people who won't install the skill. |
| `ASSESSMENT.md` | Comparison of the two earlier drafts and what the merge took from each. |

Claude reads the reference files only when a step needs them, so the skill stays light in everyday use.

## Install

**Claude apps (claude.ai, desktop):** upload this zip as a skill in your skill settings, if your organization allows custom skills. SKILL.md sits inside the `interface-design` folder, which is the layout the uploader expects.

**Claude Code, personal:** unzip into `~/.claude/skills/` so the path is `~/.claude/skills/interface-design/SKILL.md`.

**Claude Code, per project:** unzip into the project's `.claude/skills/` folder and commit it, so everyone on the repo gets it.

If you installed either earlier draft (`interface-design-brief` or `design-intelligence`), remove it so the two don't compete to trigger.

## Use

1. Copy `templates/DESIGN-BRIEF.md`, fill in what you know, and paste it into your request. Blank optional fields are fine; Claude fills them with stated defaults.
2. Or just describe the task. Claude drafts the brief, marks its guesses, and confirms before large work.
3. For small tasks, use the short form at the bottom of the template.

Prompts that work well:
- "Use the interface-design skill. Here's my brief: ..."
- "Audit this screen with the interface-design skill. Don't edit, give me the punch list." (Audit mode)
- "Extend the settings page using our design system, Strict policy." (Extend mode)
- "Create three directions for the onboarding screen that differ in structure, not just color."

What you get back on substantial work: a one-screen plan (palette and type, or a component map under a design system), a note on anything it changed after checking the plan against the anti-pattern list, the build, and a quality gate report saying what it actually verified and what it did not.

## Tips for better results

- **Paste real content.** Real copy, real rows and real error messages do more against generic design than any rule.
- **Say what you like about each reference** in your own words, and what to ignore.
- **Name the one thing** that should make it unmistakably your product (the Annomation example uses "pointing").
- **Write acceptance criteria someone could check**, with times, flows and screen widths.
- **Fill in the design system block** when working in an existing product. Without it, Claude defaults to Strict for an established codebase.

## Limits

- Not yet runtime-tested against a suite of prompts. Treat the first few uses as a trial and adjust the files.
- The Annomation example is illustrative. Its Studio and runtime details are marked "verify" because they come from the public site, not the code.
- The sources list is a starting point, not a code or license audit of the upstream projects. Nothing is fetched or installed automatically.
- Several numeric guidelines (motion timing, line length, target sizes) are common practice, not quotes from a single standard. WCAG 2.2 is the authority for accessibility.
