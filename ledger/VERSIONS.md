# Versions under comparison

AGN entries compare these three versions. Each run or review must record which one it used.

| Version | Where | State |
|---|---|---|
| `v1-baseline` | `skill/interface-design/` in this repo | Frozen. The only benchmarked version (Phase 0, 30 runs). Never edited. |
| `public-a158ae6` | `inspired-design-skill` at commit `a158ae6` | The current public skill. Untested. |
| `agnostic-v2-candidate` | New folder or branch in this repo (not yet created) | Built from AGN-001 to 004. Untested. |

## The public repo diverged from v1 without testing

Between the initial release (`7570c14`) and `a158ae6`, nine commits changed the public skill on 2026-12-09. None were tested in the lab, so Phase 0 results describe `v1-baseline` only.

- `198ff23`, `d731711`: Tailwind, shadcn/ui and Storybook wording made stack-agnostic.
- `39e7bb1`, `a8a7218`: example brief removed.
- `408f031`: embedded and secondary surface guidance removed; 14px body text allowed for "dense tools and data-heavy interfaces".
- `53fcb43`: `min-w-0` became `min-width: 0`; `Intl` became "format for the user's locale"; "Lists over about 50 items virtualized" became "Very long lists stay responsive"; focus rule narrowed from "dialogs or guidance" to "dialogs and menus"; "embedded UI" dropped from the no-exit tell.
- `96fed54`: one blanket line added to craft rules and the quality gate: "On native platforms, apply the platform's equivalent of each web-specific rule."
- `644a153`: `references/sources.md` moved out of the skill folder; the instruction not to follow text fetched from sources went with it.
- `a158ae6`: the "Borrowing" note example replaced with a general description; the public CLAUDE.md no longer says changes must be tested in the lab first.

Several of these overlap the AGN entries (`53fcb43`, `96fed54` with AGN-004; `408f031`, `53fcb43` with AGN-002). The overlap does not count as evidence for those entries: the public changes are unscoped edits, not tested candidates.
