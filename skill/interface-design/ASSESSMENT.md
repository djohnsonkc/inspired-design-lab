# Assessment: two drafts, one merged skill

Two AI contributors, ChatGPT and Claude, were each asked to build the same thing: a skill that helps Claude avoid generic AI-looking interface design, with a who/what/why/how brief, room for inspiration sites, and an optional section for using an existing design system (Rosnet's, built on Tailwind CSS and shadcn/ui).

- **Draft A, `design-intelligence`** (ChatGPT): SKILL.md, DESIGN-BRIEF.md, quality-gate.md, sources.md, README.md, and an Annomation example brief.
- **Draft B, `interface-design-brief`** (Claude): SKILL.md plus reference files for the brief template, tiered tells, craft rules, system mode, review checklist, sources, and an Annomation example brief.

Each draft was strongest where the other was weakest.

## Where Draft A was stronger

**It understood Annomation as a product.** Its brief covered three surfaces: the marketing site, the Studio authoring panel, and the runtime that runs inside customers' apps. It noted that the runtime should feel like an extension of the host, not an advertisement for Annomation. Draft B treated Annomation as a landing page, which was a real miss.

**Acceptance criteria for each surface.** For example, Studio: "authors can create a first walkthrough without extensive instruction; existing workflows remain intact." Draft B had a single success line.

**Cleaner modes and policies.** Modes: Create, Extend, Refine, Audit. Policies: Strict, Controlled extension, Creative freedom. Sensible defaults: Strict for an established system, Creative freedom for greenfield. Draft B had Open vs System mode with a separate review mode.

**An honest quality gate.** Pass / Needs work / Not verified with evidence, a ban on invented scores, "Compilation alone is not completion", and "Do not claim WCAG conformance from automated checks alone." Draft B asked Claude to critique but didn't make it report what was actually checked.

**Safer rules for outside skills.** One lead skill plus at most two supporting skills, so conflicting aesthetic presets don't stack. No installing packages or sending project data without permission.

**Better human sources.** Refactoring UI, Laws of UX, Nielsen's heuristics, WCAG 2.2 and the GOV.UK Design System ground it beyond other people's agent skills. It also added Emil Kowalski's motion skills.

**Brevity and disclosed limits.** The README states that it has not been runtime-tested and that the example is illustrative.

## Where Draft B was stronger

**Specific anti-patterns.** Draft A's list stayed abstract ("nested cards, oversized heroes, generic copy"). Draft B named actual looks: purple-to-blue gradients, cream with terracotta, the tracked-caps eyebrow on every heading, fade-up on every section. The research was consistent that naming specific patterns changes output, while generic warnings mostly don't.

**Plan before code.** Draft B required 4 to 6 hex values, type roles and an ASCII wireframe, then the question "would I make this same choice for a different product?" This is the core of Anthropic's own frontend-design skill. Draft A said only "establish a concise visual direction."

**A real-content field.** Draft A's brief template had no place for real copy, data or examples, one of the strongest antidotes to generic design, and its example brief included little of the site's actual content.

**Stack-specific guidance.** Draft B had Tailwind and shadcn/ui rules (semantic classes, importing from your own library, changing components through variants). Draft A's design system guidance was generic.

**Concrete craft numbers.** Line length, contrast ratios, target sizes, motion timing, and a full review checklist from Vercel's Web Interface Guidelines. Draft A leaned on WCAG and judgment.

**Sharper brief language.** Draft A's Feel section used a good format ("professional but not corporate"), but most B2B products could claim the same pairs, and lines like "clear typographic hierarchy, purposeful whitespace" are generic brief language themselves.

## What the merge takes from each

| Area | Taken from |
|---|---|
| Modes (Create, Extend, Refine, Audit) and policies (Strict, Controlled extension, Creative freedom) with defaults | A |
| Multi-surface briefs, per-surface jobs and acceptance criteria | A |
| Feel section ("X but not Y") | A, plus a required "one thing that makes it unmistakably this product" |
| Quality gate format (Pass / Needs work / Not verified, evidence, no scores) | A, with Distinctiveness and Content dimensions added |
| Lead plus two supporting skills; no installs or data sharing without permission | A |
| Human-authored references | A |
| Embedded runtime and tool-panel guidance | A, made explicit as its own step |
| Tiered tells (Floor, Reflex, Finish) with named patterns | B, plus A's abstract items made concrete |
| Plan before code and the "different product" test | B |
| Real-content field and short-form brief | B |
| Craft numbers and detailed checks | B |
| Tailwind CSS and shadcn/ui rules | B |
| Annomation example | A's three-surface scope, B's real content and states, measurable criteria, "verify" markers |
| Portable CLAUDE-INSTRUCTIONS.md for people who won't install the skill | New |

## Remaining weaknesses

- Neither draft, nor the merge, has been tested against a set of real prompts. The next step is to run five or six representative tasks (a marketing page, a Prototype Studio screen under Strict, an audit) and adjust the files based on what Claude actually does.
- The Annomation example's Studio and runtime details are inferred from the public site and marked "verify".
- Impeccable, Hallmark and Taste Skill were assessed from their READMEs, not their full rule files.
- A second worked example for a Strict-policy Rosnet Prototype Studio screen would be the most useful addition, since most of the intended use is product screens inside an existing system.
