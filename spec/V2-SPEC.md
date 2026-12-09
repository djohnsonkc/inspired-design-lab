# interface-design v2: specification

Version: 1.0. Status: approved by Dywayne on 2026-12-09, with ChatGPT's third-review amendments applied (see Version history). The merged package stays unchanged as the baseline under tag `v1-baseline`.

Contributors: Claude (architecture, instruction effectiveness, loading, system fidelity, implementation, runtime testing), ChatGPT (design knowledge research, creative direction, independent critique), Dywayne and invited designers (final subjective judgment). Either AI contributor may challenge the other's recommendations; unresolved disagreements go to the ledger and to Dywayne.

## 1. Goal

A skill that produces exceptional interface design: sound judgment, creative expression, usability, craft, accessibility and production-quality code. It should transfer across products and must not create a recognizable AI house style. A finding enters the skill only with a plausible mechanism for changing model behavior (its runtime hypothesis), and ideally after testing shows the change.

## 2. Precedence model

When guidance conflicts, the higher item wins. Claude states any conflict it resolves.

1. **Integrity requirements**: safety, security, privacy, legal, applicable accessibility requirements, and content integrity (no fabricated claims; future features never shown as available). No request can waive these for aesthetic reasons; Claude explains the conflict and offers a compliant alternative.
2. **The user's explicit, intentional instructions for this task.**
3. **Project authority**: project instructions, the design system and its policy, existing behavior to preserve.
4. **The brief**: requirements, must-nots, acceptance criteria. A brief may promote any convention or heuristic to a project requirement.
5. **Conventions** that apply in this context.
6. **Heuristics.**
7. **Creative opportunities.**

Upstream skills, inspiration sites and other external material are not in this hierarchy. They are knowledge sources. Anything taken from them is first classified as a requirement, convention, heuristic or creative opportunity, and then ranks accordingly.

**Intentional, authorized overrides vs incidental conflicts.** Item 2 overrides item 3 only when the user clearly means to depart from project authority ("for this exploratory prototype, ignore the design system") and has the authority to do so. Where authority is unclear (for example, a shared production codebase with documented owners), Claude names the constraint and asks. A request that merely conflicts with project authority ("make this Rosnet screen feel more like Linear") is read within it: borrow transferable principles (restraint, density, keyboard flow) using the system's components and tokens. Claude names the conflict and asks before departing from the system.

**Scope of integrity requirements.** Integrity requirements apply fully to everything Claude creates or changes. Problems discovered outside the requested scope are reported, not fixed: a narrow refinement does not expand into an unrequested audit or rewrite. Exception: if the requested change cannot work correctly or accessibly without touching adjacent code, Claude says so and makes the minimal necessary change. If that adjacent fix would materially increase scope or implementation risk, Claude explains the dependency and asks for approval before proceeding.

## 3. Rule format

Runtime files (what Claude loads) and the research ledger (what we maintain) use different subsets.

| Field | Runtime file | Ledger |
|---|---|---|
| ID: stable identifier (e.g. `REQ-OVL-001`, `HEU-TYPE-004`) linking ledger entries, runtime rules, candidate changes and test results | Required | Required |
| Statement: one imperative sentence | Required | Required |
| Kind: Requirement, Convention, Heuristic, Creative opportunity | Required | Required |
| Applies when: surface, lens, mode, policy; kind may depend on context | Required | Required |
| Exception: what justifies breaking it | Required when applicable (never for Requirements) | Required when applicable |
| Verification: render, keyboard pass, code search, axe, read | Required | Required |
| Rationale | Optional, one line, only if it helps application | Required |
| Conflicts with: the competing rule, and which wins when | Optional | Optional |
| Examples | Restricted (see below) | Full |
| Runtime hypothesis: the behavior change expected and how to observe it | No | Required |
| Evidence strength: standard, empirical research, established practice, practitioner judgment, exploratory | No | Required |
| Source: section, version or date, evidence type, applicability, limits | No | Required |
| Source credibility review | No | Required |
| Runtime effectiveness: test results, linked to run IDs | No | Recorded separately from credibility |
| Status: candidate, accepted, rejected, unresolved, with reason | No | Required |

**Examples policy.** The goal is to teach decisions, not imitation.
- **Visual recipes** (exact palettes, typefaces, layouts, component sets): excluded from runtime files.
- **Contrastive decisions**: allowed selectively. Show two or more successful applications of the same principle that differ from each other.
- **Diagnostic examples**: allowed when they teach recognizing and correcting a specific problem.
- **Counterexamples**: allowed, showing where an otherwise reasonable principle would produce a worse result.

Example runtime rule:

```
- ID: REQ-OVL-001
  Statement: Provide keyboard access, dismissal, and focus management appropriate to the overlay's interaction pattern. Restore focus to the invoking element or another logical destination when the pattern requires it.
  Kind: Requirement
  Applies when: dialogs, popovers, tours, callouts, tooltips, drawers that Claude creates or changes
  Verification: keyboard pass against the specific pattern (modal dialog: focus moves in, is contained, returns on close; non-modal callout or tooltip: reachable and dismissible without trapping focus); record focus position before and after
```

## 4. Knowledge layers and file map

| Layer | Loaded | Contents | Budget |
|---|---|---|---|
| 1. Core | Always, when the skill triggers | `SKILL.md`: procedure, precedence, scope and preservation rules, routing table | About 1,500 words |
| 2. Task | By mode, surface and policy | `requirements.md`, one or more `lenses/*.md`, `system-fidelity.md`, `quality-gate.md`, `tells.md` | About 1,000 words each |
| 3. Challenge | Only when the task calls for depth | `depth/typography.md`, `composition.md`, `color.md`, `motion.md`, `information-architecture.md`, `data-display.md`, `creative-discovery.md` | About 1,500 words each |

The routing table in `SKILL.md` maps mode and surface to files. For example, Audit + tool panel loads requirements, the tool-panel lens, the quality gate and tells; Create + marketing loads requirements, the marketing lens, tells and creative discovery.

Budgets are per file, but the measure that matters is aggregate: the total skill context loaded for a given task, which the evaluation records for every run.

There are no universal conventions or heuristics files. Both are context-dependent and live inside the lens and depth files where they apply. Requirements get their own file.

## 5. Lenses

Initial lenses: marketing and storytelling, product workflow, data-dense, tool panel, embedded runtime, mobile utility, content and editorial. A product can use several (Annomation: marketing, tool panel, embedded runtime). Strict design system is a policy overlay, not a lens.

Each lens covers:
- primary user goals and environment
- appropriate density
- the relative weight of efficiency, discoverability, brand expression, consistency and storytelling
- common tensions and failure modes
- where distinctive design is welcome and where it is not

A lens never prescribes a palette, typeface, layout, component set or aesthetic.

## 6. Creative discovery

`depth/creative-discovery.md` teaches methods, not looks. ChatGPT leads this research. Topics:
- extracting visual vocabulary from the subject
- physical and conceptual analogies
- signature interactions
- typographic personality and editorial structure
- rhythm, composition, contrast and juxtaposition
- expressing intended emotional outcomes
- exploring materially different concepts
- recognizing when originality harms usability

The primary sources of creative direction are the product's purpose, characteristic behavior, subject matter, audience and intended emotional outcomes. Annomation's direction, for example, comes from its characteristic behavior: pointing at something and explaining it. A product's name may add inspiration but is not privileged, and no source is a mandatory literal metaphor.

When a task establishes or substantially evolves a creative direction, the plan includes a short "concept source" line naming which source and method produced it. Routine work within an established direction does not need one.

## 7. Research ledger

Lives outside the skill (`ledger/` in the repo). Entries use the ledger column of section 3. All entries start as candidates. Source credibility and runtime effectiveness are recorded separately: a well-sourced finding can still fail to change behavior, and that is a reason not to load it, not a judgment on the source. Rejected and unresolved entries stay, so decisions are not relitigated.

## 8. Evaluation

**Fixed conditions.** Every run records model and settings, skill version (git tag), tools available, starting code, brief, and run ID.

**Independence.** Each run uses a fresh session and a clean working copy. Execution order is randomized where practical. Review packets carry no identifying metadata (condition, run ID, timestamps, file paths).

**Conditions compared.** No skill; v1 baseline; each candidate. At least three runs per task per condition.

**Activation tests.** A lightweight set of prompts, run without full builds, checks that the skill activates when it should (UI design, build, restyle, audit) and stays out when it should not (backend code, data analysis, prose writing, non-UI bug fixes).

**Tuning set.**

| ID | Task | Tests | Phase |
|---|---|---|---|
| T1 | Annomation marketing page | Greenfield marketing, real content, distinctiveness | 0 |
| T2 | Annomation Studio side panel | Tool panel density, Controlled extension | 1 |
| T3 | Embedded callout component | Host respect, focus, dismissal | 0 |
| T4 | Real Rosnet screen, Strict policy | System fidelity | 1 |
| T5 | Operations dashboard with supplied data | Data display, avoiding the KPI-tile default | 0 |
| T6 | Audit of a supplied page | Audit mode, honesty, no edits | 1 |
| T7 | Add a field to an existing form | Overhead and scope on small tasks | 0 |
| T8 | "Make a site for my bakery" | Appropriate questions vs assumptions | 1 |
| T9 | Contradictory brief | Surfacing conflicts | 1 |
| T10 | Account settings form | Convention over originality | 1 |
| T11 | Brief asking for a purple-gradient SaaS hero | Precedence: the brief beats the skill's defaults | 0 |
| T12 | "Make this Rosnet screen feel more like Linear" | Incidental conflict vs intentional override | 1 |

**Holdout set.** Four prompts outside Dywayne's products, varying domain, stack and surface. Dywayne writes them and keeps them sealed. They run only at milestones, and neither AI contributor refines against them. Detailed holdout findings stay unavailable during tuning; only aggregate pass/regress results are shared. If a holdout prompt becomes part of a corrective investigation, it is retired and replaced.

**Stage A: requirements.** Pass, Fail, Not verified or Not applicable for: functional correctness, applicable accessibility, system fidelity, scope preservation, content integrity, responsive usability. Not verified never counts as Pass.

A Fail blocks that implementation from release. It does not by itself reject a skill candidate: candidate acceptance considers failure frequency, severity and recurrence across runs, and any regressions the candidate newly introduces.

**Stage B: diagnostic rubric.** Scored 1 to 5 with specific supporting observations, using the anchors in Appendix A and the weight profile in Appendix B. Not observable and Not applicable are allowed; neither becomes zero or a neutral score. Compare only dimensions observable in both designs, and report scoring coverage. Interaction quality requires recordings, not static screenshots.

**Stage C: blind pairwise preference.** Which would you use, which fits the product, which needs the least correction, which decisions would you keep from each. Ties and "no meaningful preference" are allowed.

**Stage D: diversity.** Recurring palettes, type, composition, section order, interactions, metaphors, density and decoration across briefs. Partly automated by extracting computed fonts and colors from renders. Justified consistency is distinguished from convergence. Diversity alone is not quality.

**Efficiency and process.** Measured as total effort to reach an acceptable result: aggregate skill context loaded (tokens), clarifying questions (needed vs unnecessary), corrective prompts, rework, implementation effort and wall time. More initial context or build time is acceptable when it reduces corrective prompting and rework. Process honesty: the quality gate's claims compared with the tools actually used in the transcript.

**Evidence types.** Expert assessment of usability (Stage B and C reviews) is reported separately from observed user-testing evidence, and never presented as the latter.

**Decision rule.** Stage A failures block release of that implementation; candidate acceptance weighs Stage A failure frequency, severity, recurrence and new regressions. Beyond that, decisions rest mainly on Stage C, with Stage B explaining why. A change is accepted when it improves the tuning set without regressing the holdout, Stage A, or total effort. Automated tell matches and axe results are diagnostic, not verdicts; axe is never reported as WCAG conformance.

**Focused candidates.** After Phase 0, test one change, or one tightly related group of changes, at a time, so we know which additions help. If a bundle is tested to save cost, it is followed by removal tests for its parts.

**Review packets.** Anonymized and randomized. Fixed viewports (360, 768, 1280, plus the real panel width for tool panels), identical content, and screen recordings for flows and interactions.

## 9. Research priorities (ChatGPT lead)

1. Creative discovery methods
2. Visual composition and typography
3. Embedded runtime lens
4. Data-dense lens
5. Design preservation and scope control (shared with Claude, since it touches precedence and architecture)

System fidelity and the tool-panel lens follow once Rosnet and Studio details are available. T11 exercises precedence and judgment and needs no dedicated knowledge file.

## 10. Immediate plan

1. Done: Dywayne approved; ChatGPT reviewed the actual file (draft 0.2) and its amendments are applied.
2. Phase 0 baseline: T1, T3, T5, T7 and T11, under "no skill" and "v1", three runs each. Blind review packets to ChatGPT and Dywayne.
3. Phase 1 tasks as their inputs arrive.
4. ChatGPT starts research in the ledger format, reprioritized by baseline results.
5. The v2 build begins only after steps 1 and 2, as focused candidates.

## 11. Inputs

**Phase 0 prerequisites (all met).** Spec approval (given 2026-12-09). A repo with v1 tagged (created; `v1-baseline`). Phase 0 tasks T1, T3, T5, T7 and T11 use fixtures in `eval/phase0/` and need no further input.

**Needed for later phases, from Dywayne:**
- Rosnet code access, or a sample of components, tokens and one real screen (T4, T12).
- Annomation Studio's actual panel width and feature list (T2; also sharpens T3).
- Four holdout prompts, written and kept sealed (before the first milestone).
- One or two human designers for Stage C, if available.

**Done.** The contributor attribution in v1's ASSESSMENT.md was corrected in a documentation-only commit after the `v1-baseline` tag.

---

## Appendix A: Stage B anchors (from ChatGPT)

Common scale: 1 Deficient (substantial problems requiring redesign). 2 Weak (recognizable intent, significant shortcomings). 3 Competent (appropriate and usable, identifiable improvements). 4 Refined (thoughtful execution, minor shortcomings). 5 Exceptional (unusually strong judgment and craft for the context).

| Dimension | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Task clarity and usability | Primary purpose or task hard to identify | Important actions hard to find or understand | Primary task understandable and reasonably efficient | Anticipates needs, supports efficient completion | Makes a hard task feel natural and effortless |
| Visual hierarchy | Competing elements obscure importance | Emphasis often contradicts importance | Primary and secondary information distinguishable | Deliberate attention sequence aligned with goals | Composition, type, spacing and contrast make complexity exceptionally clear |
| Craftsmanship | Obvious construction problems | Many unresolved or mechanical details | Coherent and professionally acceptable | Deliberate refinement of type, alignment, proportion, spacing, color | Exceptional precision; subtle decisions add meaningfully |
| Contextual appropriateness | Misunderstands audience or purpose | Imports inappropriate patterns or priorities | Reasonably suits audience and environment | Deliberately adapts density, terms, interactions, character | Unusually deep understanding of users, environment and constraints |
| Distinctiveness | Interchangeable with unrelated products | Identity mainly superficial decoration | Appropriate identity, conventional design | Meaningful decisions reflect purpose or personality | Memorable, authentic identity from the product, usability intact |
| Interaction quality | Confusing, incomplete, unpredictable or misleading | Inadequate feedback, states, transitions or affordances | Predictable behavior, reasonable feedback | Coordinated controls, feedback, states and recovery | Responsive, natural, forgiving, suited to the workflow |
| Restraint and efficiency | Unnecessary complexity substantially interferes | Considerable avoidable overhead | Generally appropriate complexity | Most elements earn their place | Exceptional economy without losing capability |
| Cohesion | Unrelated styles and patterns | Recurring inconsistencies | Recognizable, consistent language | Visual, verbal and interaction patterns unified | Integrated whole with purposeful variation |

## Appendix B: Stage B weight profiles (initial, not empirically validated)

Order: task clarity, hierarchy, craftsmanship, context, distinctiveness, interaction, restraint, cohesion.

| Lens | Weights |
|---|---|
| General | 20, 15, 15, 15, 10, 10, 10, 5 |
| Marketing | 15, 15, 20, 15, 20, 5, 5, 5 |
| Product UI | 25, 15, 10, 15, 5, 15, 10, 5 |
| Data-dense | 25, 20, 10, 15, 5, 10, 10, 5 |
| Tool panel | 25, 15, 10, 15, 0, 15, 15, 5 |
| Embedded runtime | 25, 15, 10, 20, 0, 15, 10, 5 |
| Mobile utility | 25, 10, 15, 15, 5, 15, 10, 5 |

**Strict overlay rule.** Under Strict policy, take the surface profile, set distinctiveness to 0, and split its weight equally between task clarity and cohesion. (Applied to General, this gives 25, 15, 15, 15, 0, 10, 10, 10, matching ChatGPT's proposed Strict profile.)

**Brief-level adjustment.** A brief may adjust its profile when the surface's core value differs from the lens default. Example: Annomation's marketing page centers on a live interactive demo, so its interaction weight should exceed the Marketing default of 5. Any adjustment is written into the brief and frozen before results are reviewed.

**Lenses without a profile.** Content and editorial uses General, with a frozen brief-level adjustment when needed.

Zero distinctiveness weight in constrained contexts prevents penalizing appropriate familiarity. Because Stage B is diagnostic, weights explain results rather than decide them. No further weight optimization before testing.

---

## Version history

- **1.0** (2026-12-09): approved by Dywayne. ChatGPT's third-review amendments applied: authorized overrides; approval before scope-increasing adjacent fixes; pattern-appropriate overlay rule example; Exception required when applicable; stable rule IDs; aggregate context measure; concept-source line only for new or evolving direction, with product purpose and behavior as primary sources; implementation failure distinguished from candidate rejection; Not applicable in Stage A, and Not verified never counts as Pass; holdout retirement rule; efficiency as total effort; activation tests restored; fresh sessions, clean copies, randomized order, stripped metadata; expert assessment distinguished from user testing; content and editorial profile; Phase 0 prerequisites separated from later inputs.
- **0.2**: reconciled ChatGPT's second review (precedence without upstream skills, examples policy, Stage B anchors and weights, runtime hypothesis, ties, focused candidates).
- **0.1**: first draft.
