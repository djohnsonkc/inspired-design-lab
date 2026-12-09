# Design brief

Use the interface-design skill.

Starred fields matter most. Leave optional sections blank and Claude will use reasonable defaults and state them. For the level of detail to aim for, see `examples/annomation-design-brief.md`.

## Who
- Readers or users (list each group, and what each one scans for or needs first):
- Expertise, environment, device, time pressure:
- What they already know and expect (including wrong expectations you need to overturn):
- Accessibility needs beyond WCAG 2.2 AA, if any:

## What
- Product or feature:
- Surfaces in scope (marketing site / app screens / side panel / embedded widget / email ...):
- * Single most important job, per surface (one sentence, name the action):
- * Real content and data (paste real copy, real rows, real error text, real numbers; no lorem ipsum):
- Primary tasks and flows:
- States that matter (empty, loading, error, success, partial, overflow, no permission, mobile, reduced motion):

## Why
- Problem being solved, and what people do today without this:
- Desired user and business outcomes:
- What it must NOT become (and why):

## Feel (optional)
- Personality as "X but not Y" pairs (three or four):
- The one thing that should make it unmistakably this product:
- Desired emotional response, per audience:
- Visual qualities to embrace or avoid:

## How (optional)
- Mode: Create / Extend / Refine / Audit
- Deliverable: critique / concept / clickable prototype / production implementation
- Options: one direction, or N options that differ in structure
- Technical constraints (stack, performance budget, browser support, breakpoints, panel size):
- Visual character and density, per surface:
- What must remain unchanged:

## Existing design system (optional; filling this in sets the policy)
- Policy: Strict / Controlled extension / Creative freedom
- Design system name:
- Built on (e.g. Tailwind CSS, shadcn/ui, Radix):
- Component library and import paths:
- Storybook or documentation URLs:
- Token and theme locations (Tailwind config, CSS variables file, components.json):
- Existing screens or patterns to match:
- Restrictions on dependencies and new components:
- Known gaps or deprecated components:

## Inspiration (optional)
For each reference:
- URL or screenshot:
  - * What to learn from it (a principle, in your words):
  - What not to imitate:
- Anti-reference (what this must not resemble) and why:

## Acceptance criteria (optional, strongly recommended)
Per surface, write criteria someone could check:
- "A first-time visitor can ___ within ___."
- "An author can ___ without ___."
- Required flows and states:
- Accessibility and responsive targets:
- Verification expectations (rendered screenshots, tests, keyboard pass, screen reader spot check):

---

Use reasonable defaults for blank optional fields. Inspect existing project context before asking questions. Explain material assumptions, follow the quality gate, and report what was actually verified.

## Short form, for small tasks

```
Use the interface-design skill.
Build [thing] for [who] so they can [job]. Real content: [paste].
Mode: [Create / Extend / Refine / Audit]. Design system: [name, path, policy] or "none".
Reference: [URL], learn [principle], ignore [what].
Done when: [checkable criterion].
```

## Design system block example: Rosnet Prototype Studio

Replace the bracketed parts with real paths.

```
## Existing design system
- Policy: Strict for product screens; Controlled extension for exploratory prototypes
- Design system name: Rosnet design system
- Built on: Tailwind CSS, shadcn/ui
- Component library and import paths: Rosnet UI library, [package name or path alias]
- Storybook or documentation URLs: [URL]
- Token and theme locations: [tailwind config path], [globals.css path], [components.json path]
- Existing screens or patterns to match: [screen name and file path]
- Restrictions: no new UI libraries; no raw palette classes; new components proposed, not added
- Known gaps or deprecated components: [list]
```
