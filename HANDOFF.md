# Handoff: state as of 2026-12-09

Moved from a Claude cloud session to local development in VS Code with Claude Code.

## Where things stand

- **v1 skill:** `skill/interface-design/` (tag `v1-baseline`). The public repo `inspired-design-skill` publishes the same instructions under the name `inspired-design`. Its skill folder leaves out README.md, ASSESSMENT.md and CLAUDE-INSTRUCTIONS.md, following ARCH-LOAD-001. So the public package is not byte-identical to the benchmarked one.
- **The public skill has diverged from v1.** On 2026-12-09 these changes were published to `inspired-design-skill` without lab testing. Phase 0 results describe v1, not the published skill.
  - `198ff23` Stack-agnostic design system guidance. The Tailwind CSS and shadcn/ui section of system-fidelity.md became "Working with the project's stack". The brief template and paste-in lost all framework names.
  - `d731711` Storybook mentions replaced with "component documentation".
  - `39e7bb1` and `a8a7218` The Annomation example brief was deleted, along with every reference to it. SKILL.md now says what a good brief contains, and says never to import a design direction from anywhere except the user's brief and the project. CLAUDE.md there now bans product-specific examples inside `skills/`.
  - `408f031` The "Embedded and secondary surfaces" section of SKILL.md (sections renumbered, so the quality gate is now step 6) and the "Embedded runtimes" section of system-fidelity.md were removed. "Embedded widget" and "side panel" were dropped from surface lists. Craft rules now allow 14px body text for "dense tools and data-heavy interfaces" instead of "tool panels". The "no clear exit" tell remains. The planned embedded runtime and tool panel lenses should restore this guidance in a general form, informed by T3. ChatGPT should know this before researching those lenses.
  - `53fcb43`, `96fed54`, `644a153`, `a158ae6` followed (current public is `a158ae6`). These include the removal of "embedded UI" from the no-exit tell, so that tell no longer stands as listed above. Details in `ledger/VERSIONS.md`.
  - The public repo has no GitHub release yet, so its README's "download from the latest release" instruction is broken.
- **Spec:** `spec/V2-SPEC.md` 1.0, approved by Dywayne and reviewed by ChatGPT.
- **Phase 0 benchmark:** all 30 runs are complete (5 tasks x 2 conditions x 3 repeats). The tasks are T1 Annomation page, T3 embedded tour, T5 dashboard, T7 form edit and T11 requested gradient look, under no skill vs v1.
  - The pilot validated the harness. Every harness fix was post-processing only, and all are logged in the protocol.
  - Stage 1 packets have been sent to ChatGPT and Dywayne.
  - Stage C uses a ranking with ties allowed (accepted by ChatGPT).
  - **Waiting on:** the Stage 1 review sheets from both reviewers.
- **Ledger:** ARCH-LOAD-001 to 003 are candidates covering the separation of non-runtime docs, explicit routing, and selective loading. AGN-001 to 004 are candidates for an agnostic v2: accurate WCAG scope, scoped and labelled numbers, contextual techniques instead of aesthetic defaults, and platform layering. They compare `v1-baseline`, `public-a158ae6` and `agnostic-v2-candidate` (`ledger/VERSIONS.md`). All are untested.

## Next steps, in order

1. **Collect both Stage 1 sheets.** Commit them to `eval/phase0/reviews/` exactly as submitted. Stage 1 zips go in `eval/phase0/packets/`, which git ignores.
2. **Release Stage 2** to both reviewers together. It covers source, diffs, axe, tell diagnostics, the T5 data reference and answer key, and the T1 control maps with discoverability notes. Reviewers complete Stage A without changing Stage 1.
3. **Release Stage 3:** agent summaries, cost by task and condition, process notes, then the condition mapping.
4. **Analyse.** Base the analysis on Stage A failures plus Stage C rankings, with Stage B used for diagnosis. Report T1 separately because of contamination. Run the Stage D diversity check across briefs.
5. **Prioritize v2 from the evidence.** Build focused candidates one at a time and test them against the tuning set.
6. **Phase 1 tasks** need inputs from Dywayne:
   - Rosnet code, or a sample, for T4 and T12. This stays local and private.
   - The Annomation Studio panel width and feature list (T2).
   - Four sealed holdout prompts.
   - Optional designer reviewers.

## Sealed material (not in this repo)

`inspired-design-lab-SEALED.zip` contains:
- the condition mapping and run logs
- agent summaries
- per-run renders, recordings and diagnostics
- the Stage 2 and 3 packets
- the T5 answer key
- the T1 control maps
- the full run folders

**Dywayne:** don't open it until your Stage 1 sheet is submitted. After that, unzip it next to this repo. Claude Code can then release the stages.

## Known issues to fix first

- **The harness scripts use hardcoded paths** from the cloud workspace. These are `/opt/npm-tools/node_modules/playwright`, `/home/claude/runs`, `/home/claude/runs-results` and `/opt/pw-browsers`. Make them configurable (environment variables or a config file) and add Playwright as a local dev dependency before running anything.
- **Run agents were cloud subagents.** For new runs, use fresh Claude Code sessions (for example `claude -p` in a clean folder per run) so each run stays independent. Record model, settings and tools for each run.
- **No subagent transcripts were kept** in Phase 0. If you can, keep transcripts for future runs so the quality-gate claims can be checked against the tools actually used.

## Phase 0 limitations to carry into the report

- T1 is contaminated by v1's Annomation example. A Stage 3 summary from one run confirms the agent drew on the example file.
- The skill was read from a folder, not installed, so activation wasn't tested.
- Run agents couldn't ask questions.
- Three runs per condition give directional evidence only.
- There was no network access (CDNs were blocked).
- Run agents may have inherited account-level preferences, such as avoiding em dashes.
- Expert review is not user testing.
