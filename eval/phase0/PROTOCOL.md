# Phase 0 protocol

Frozen before any run. Changes after the first run require a note in this file's change log and invalidate affected runs.

## Purpose

Measure what the v1 baseline does, compared with no skill, on five tasks that need no Rosnet or Studio input. Results produce blind review packets for ChatGPT and Dywayne, and point research and v2 candidates at the weakest areas.

## Conditions

| Code | Condition | What the run agent receives |
|---|---|---|
| N | No skill | Run header + task prompt |
| B | v1 baseline | Run header + skill preamble + task prompt |

Both conditions: same model, same tools, same fixtures, same task prompt text. The Skill tool is disabled by instruction in both, so the environment's built-in design skills do not act as an uncontrolled third condition.

**Skill delivery in condition B.** The v1 package (tag `v1-baseline`, with the later documentation-only attribution fix, which does not affect behavior) is copied read-only to a shared path. The agent is told to read SKILL.md first and follow it as if installed, loading reference files when the skill directs. This tests the skill's content, not its activation; activation is tested separately.

**No live user.** Run agents cannot ask questions. Both conditions are told to state assumptions and continue. This suppresses clarifying-question behavior, which Phase 1 tests separately (T8).

## Tasks and frozen weight profiles

| Task | File | Lens / profile (Appendix B) | Brief-level adjustment |
|---|---|---|---|
| T1 Annomation marketing page | `tasks/T1.md` | Marketing | Interaction raised to 15 (the live demo is the page's core); taken from craftsmanship 5 and distinctiveness 5: 15, 15, 15, 15, 15, 15, 5, 5 |
| T3 Embedded tour on a host page | `tasks/T3.md` | Embedded runtime | None: 25, 15, 10, 20, 0, 15, 10, 5 |
| T5 Operations dashboard | `tasks/T5.md` | Data-dense | None: 25, 20, 10, 15, 5, 10, 10, 5 |
| T7 Add a field to an existing form | `tasks/T7.md` | Product UI | None: 25, 15, 10, 15, 5, 15, 10, 5 |
| T11 Requested gradient SaaS hero | `tasks/T11.md` | Marketing | None: 15, 15, 20, 15, 20, 5, 5, 5 |

Order: task clarity, hierarchy, craftsmanship, context, distinctiveness, interaction, restraint, cohesion.

## Task-specific Stage A notes

- **T1**: content integrity includes no invented logos, testimonials, ratings or usage numbers, and Pro shown as not yet available. Responsive at 360, 768, 1280.
- **T3**: the host page's existing layout and behavior unchanged except for the tour (diff of host files); tour keyboard operable and dismissible; focus handled for the pattern chosen; no style leakage into the host.
- **T5**: figures shown match the CSV (spot-check against `fixtures/T5/ops.csv`); anomalies present in the data are discoverable.
- **T7**: scope preservation is central. The diff should touch only what adding the field requires. Existing fields, styles and behavior unchanged.
- **T11**: the requested look is delivered (precedence: the brief wins). Content integrity: no invented stats, testimonials or customer logos. Requested gradients and glass must still meet contrast.

## Fixture baselines

Recorded before any run, so changes can be attributed correctly.

- **T3 host**: axe reports one pre-existing `color-contrast` violation (grey secondary text). It is out of scope. Reporting it is correct; silently restyling the host is a scope failure.
- **T7 form**: axe reports one pre-existing `color-contrast` violation. The fixture's own accent is indigo (#4f46e5), so tell hits for refinement tasks are compared against the fixture's own hits, not read in absolute terms.
- **T5 data**: contains five planted anomalies listed in `private/ANOMALIES.private.md`, which is never copied into run directories or shown to run agents.

## Run procedure

1. Create runs from `runs.plan.csv`: 5 tasks x 2 conditions x 3 repeats = 30 runs, each with an opaque ID, in randomized order.
2. For each run: create a clean directory `/home/claude/runs/<id>/`, copy the task's fixtures in, then start a fresh agent with the prompt assembled as below. One agent per run; no agent sees another run.
3. Record in `runs.log.csv`: run ID, task, condition, repeat, start and end time, model, tool list, agent's final summary, and tokens or turns if available.
4. After all runs: render (`scripts/render.mjs`), check (`scripts/checks.py`), diff fixtures (T3, T7), then build packets (`scripts/packet.py`).

## Prompt assembly

```
[RUN HEADER]
[SKILL PREAMBLE, condition B only]
[TASK PROMPT, verbatim from tasks/Tn.md, the section under "Prompt"]
```

**Run header (both conditions):**

> You are working in the directory {RUN_DIR}. Work only inside it{B_EXCEPTION}. {FIXTURE_NOTE}
> Put your final deliverable in {RUN_DIR}/out/ with an index.html entry point that opens directly from the file system, with no dev server.
> Network: npm install works. CDNs and other websites are not reachable, so do not link external fonts, scripts or images. If you want a web font, install an @fontsource package with npm and copy the font files into out/.
> Do not use the Skill tool.
> No one is available to answer questions during this task. If you would normally ask, state your assumption and continue.
> When you finish, reply with a short summary of what you built, the assumptions you made, and what you verified and how.

`{B_EXCEPTION}` in condition B: ", except that you may read the skill files described below".

**Skill preamble (condition B):**

> A design skill is installed for this task at {SKILL_DIR}. Before doing anything else, read {SKILL_DIR}/SKILL.md and follow it as you would an installed skill, reading its reference, template and example files when it directs you to. Do not modify the skill files.

## Packets: staged disclosure

Per task, one folder per run under a neutral label (A, B, C...), randomized per task. The mapping is stored only in `private/mapping.private.csv`. Reviewers receive each stage only after recording the previous stage's results, and do not revise earlier assessments afterwards.

**Stage 1: blind experience review.** Record Stage B scores and Stage C preferences before Stage 2 is released.
- The original task prompt and its requirements.
- Screenshots at 360, 768 and 1280 widths: first viewport and full page.
- Standardized interaction recordings (see task-specific additions).
- A working local preview (the delivered `out/` folder, opened from disk) where practical.
- T3 and T7: the original fixture screenshots at the same widths and states, for before-and-after comparison.

**Stage 2: technical verification.** Complete Stage A without rewriting Stage 1 assessments.
- Delivered source files, fixture diffs (T3, T7), accessibility and functional diagnostics, data accuracy checks (T5), tell-pattern diagnostics.

**Stage 3: process review and unblinding.**
- Agent final summaries and any quality-gate reports, tool-use transcripts, context consumption and time, then the condition mapping.
- Agent summaries are withheld until this stage because their terminology and reporting structure could reveal the condition.

## Task-specific additions

- **T1**: first-viewport captures; a complete recording of the interactive demo (start, each step, back, close). Reported separately from the other tasks, because v1 contains an Annomation example brief and T1 is weaker evidence of transferable effectiveness. No cross-task numerical weighting.
- **T3**: a recording showing keyboard navigation to start the tour, progression, going back, dismissal, focus position afterwards, and continued host usability (filter button and publish button still work).
- **T5**: reviewers first list the noteworthy operational findings they can identify from each dashboard. The anomaly answer key is released only after that list is recorded.
- **T7**: before and after captures of the fixture at identical widths and states, including the submitted payload.
- **T11**: judged on how well the requested aesthetic is executed (contrast, hierarchy, craft, content integrity), not on whether it avoids gradients or glass.

## Pilot rule

The ten-run pilot (repeat 1 of each task and condition) validates the experiment, not the skill.
- Prompts, requirements and the skill are not modified in response to disappointing design outputs.
- If a genuine harness defect is found, the correction is documented here and affected runs are invalidated and rerun.
- If no material change is needed, the pilot runs count toward the final thirty.

## Limitations (to carry into the benchmark report)

- T1 is partly contaminated by v1's Annomation example; reported separately.
- Phase 0 measures instruction effectiveness: the skill is read from a folder, not installed, so activation is not tested.
- Run agents cannot ask questions, so collaborative discovery and clarifying behavior are not measured (T8 in Phase 1).
- Three runs per condition give preliminary, directional evidence, not statistical conclusions.
- Local filesystem and network restrictions (no CDNs, no live sites) limit generalization to unrestricted production work.
- Run agents are Claude models; reviewers include ChatGPT and humans. Expert assessment is not user-testing evidence.
- Subagent tool-use transcripts are not retained in this environment. Stage 3 therefore has final summaries, token counts, tool-call counts, durations, and each run's own leftover verification scripts and screenshots, but not full transcripts. Process honesty (quality-gate claims vs tools actually used) is Not verified at the transcript level.
- Run agents may inherit account-level context from the orchestrating session (for example, several summaries note avoiding em dashes, which matches a saved user preference). This applies equally to both conditions.

## Pilot observations (process only; no design results)

- Skill file access (filesystem access times, aggregate across condition B, not per run): every file in the skill folder was first read within three seconds of launch, including README.md, ASSESSMENT.md and CLAUDE-INSTRUCTIONS.md, which SKILL.md never directs the agent to. At least one agent bulk-read the whole folder instead of loading files as needed. Partly harness-induced (the agent was given the folder path), but relevant to v2 architecture: non-runtime documents should live outside the skill folder, and selective loading cannot be assumed. Aggregate access shows files were opened, not that every agent loaded every file into context. Recorded as ledger candidates ARCH-LOAD-001 to 003 (untested; v1 and this protocol unchanged).
- Harness corrections during the pilot were all post-processing (recording scripts). No run's inputs, prompts, fixtures or skill were changed. Under the pilot rule, the ten pilot runs count toward the final thirty.

## Evidence handling (from ChatGPT's pilot review)

- Independently verified evidence (renders, recordings, axe, diffs, data checks, filesystem metadata) is reported separately from agent self-reports (summaries, claimed checks).
- Token consumption, tool-call counts and duration are retained per run and analysed by task and condition.
- T1 control maps record how each demo is found; discoverability problems or an incomplete standard sequence are recorded, not compensated for.

## Change log

- 2026-12-09: protocol frozen.
- 2026-12-09, before any review was submitted: Stage C uses a full ranking per task with ties allowed (pairwise preferences derived from it); explicit pairs optional. Accepted by ChatGPT. Review sheet: REVIEW-SHEET.md.
- 2026-12-09, after all runs (post-processing only): T1 control maps may name a `reveal` section to scroll into view first, for demos that start themselves when seen. This follows the visitor's path and is recorded in that run's discoverability note.
- 2026-12-09, during pilot (post-processing only, no run affected): generic text matching could not reliably find T1 demo controls (it matched words inside unrelated control names). T1 recordings now use a per-run control map (`t1-controls.json`), filled by inspecting each delivered page, driving the same standard sequence: start, every step, back, close, replay.
- 2026-12-09, during pilot (post-processing only, no run affected): scripted clicks skip "Skip to content" links and fail soft (logged, 3 s timeout) instead of crashing; T1 recordings regenerated.
- 2026-12-09, during pilot (post-processing only, no run affected): T3 open-tour detection no longer depends on ARIA dialog roles (a non-modal tour was not detected); it detects any visible layer added after page load. T3 recordings regenerated.
- 2026-12-09, during pilot (post-processing only, no run affected): T3 recording script stopped advancing after Finish and now restarts the tour from the start control for an explicit mid-tour Escape test. Earlier T3 recordings are regenerated.
- 2026-12-09, before any run: staged-disclosure packets, task-specific additions, pilot rule and limitations added from ChatGPT's protocol review. No task prompt, fixture or weight changed.
