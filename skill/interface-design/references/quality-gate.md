# Quality gate

Mark each relevant dimension **Pass**, **Needs work** or **Not verified**, with evidence (what you rendered, ran or read). Do not invent numerical scores. Do not claim WCAG conformance from automated checks alone.

| Dimension | Pass means |
|---|---|
| Purpose | The primary task and action are apparent on each surface; content supports the decision being made. |
| Hierarchy | Type, spacing, contrast, alignment and density communicate importance; the squint test works. |
| Composition | Layout fits the content; every container and decoration earns its place. |
| Distinctiveness | No unjustified Reflex tells (`tells.md`); the signature idea from the brief is visible. |
| System fidelity | Approved components, semantic tokens and conventions are reused; gaps are reported, not papered over. |
| Affordance | Interactive and informational elements are distinguishable; nothing informational looks clickable. |
| Workflow | Navigation, actions, feedback, recovery and all relevant states work. |
| Accessibility | Keyboard, focus visibility and order, names and labels, contrast, zoom and reflow, reduced motion; WCAG 2.2 AA unless the project says otherwise. |
| Responsiveness | Relevant widths, overflow, touch targets and supported themes inspected. |
| Content | Real or clearly labeled content; no invented claims; current vs future features distinguished; consistent terms. |
| Craft | Consistent alignment, iconography, copy and motion; Finish tells addressed where cheap. |
| Engineering | Existing behavior preserved; relevant build and tests run; no unnecessary dependencies. |

Priority when fixing: blockers (broken task or accessibility), then major usability, then polish. In Audit mode, report rather than edit. In other modes, fix within scope, then recheck.

## Detailed checks

Use these when a dimension needs a closer look, or for an audit. Condensed from Vercel's Web Interface Guidelines and common accessibility practice.

**Accessibility and semantics**
- Buttons for actions, links for navigation.
- Every input and icon-only button has an accessible name; labels are clickable.
- Headings in order; skip link on full pages; anchored headings not hidden under sticky headers.
- Meaningful images have alt text; decorative images and icons are hidden from assistive tech.
- Async updates (toasts, validation) announced politely.

**Focus**
- Visible focus on everything interactive, using `:focus-visible`.
- Sticky headers, footers and overlays never cover the focused element.
- Focus moves into opened dialogs or guidance and returns to its origin on close.

**Forms**
- Correct `type`, `inputmode`, `autocomplete` and `name`.
- Pasting never blocked.
- Errors inline, first error focused on submit, each error says how to fix it.
- Warn before leaving with unsaved changes.

**Content robustness**
- Long text truncates, clamps or wraps on purpose.
- Empty, loading and error states render real UI.
- Works with short, average and very long content.

**Motion**
- Reduced motion respected; only `transform` and `opacity` animated; no `transition: all`; animations interruptible.

**Navigation and state**
- Filters, tabs, pagination and open panels reflected in the URL where practical.
- Real anchors so modifier-click and middle-click work.
- Destructive actions confirmed or undoable.

**Performance**
- Images sized; below-the-fold images lazy-load.
- Lists over about 50 items virtualized.
- Critical fonts preloaded with `font-display: swap`.

## Report format

```
Quality gate
- Purpose: Pass. Primary action visible above the fold at 360, 768, 1280 (screenshots).
- Accessibility: Needs work. Dismiss button lacks a name (Callout.tsx:42). Keyboard pass done; screen reader not tested.
- Responsiveness: Not verified. No browser tool available in this session.
...
Verified: [what was actually rendered, run or tested]
Not verified: [what was not, and why]
Assumptions: [list]
System gaps: [list, if any]
```
