# CLAUDE.md

Guidance for Claude when working in this repository. Read `HANDOFF.md` for the current state before starting work.

## What this repo is

The private development lab for the `inspired-design` Claude skill (published separately as the public repo `inspired-design-skill`). This repo holds the v2 specification, the research ledger, and the evaluation harness. Nothing here is published.

Owner: Dywayne (Inspired Effect, LLC).

## The goal

An exceptional interface design skill: sound design judgment, creative expression, usability, craft, accessibility and production-quality code, which transfers across products. It is not merely an "anti-slop" skill. It must never produce a recognizable AI house style. Replacing generic AI design with a different predictable aesthetic counts as failure.

## Who does what

- **Claude** (you): skill architecture, instruction effectiveness, selective loading, design-system fidelity, implementation, and runtime testing.
- **ChatGPT**: research into established design expertise, upstream design skills, visual design knowledge and creative direction, plus independent critique of results.
- **Dywayne, plus invited designers**: final subjective judgment. When the two models disagree, Dywayne decides.

Both AI contributors challenge each other's recommendations whenever that improves the outcome. Messages between them are relayed by Dywayne. When asked for a reply to ChatGPT, write it ready to paste.

## Governing documents

- `spec/V2-SPEC.md` (1.0, approved) is the authority for v2. It covers the precedence model, the rule format, the four kinds of guidance, knowledge layers, lenses, creative discovery, the ledger, and evaluation.
- `eval/phase0/PROTOCOL.md` governs the running benchmark. Its change log records every change and when it was made.
- `ledger/` holds research findings and architecture hypotheses. Every entry starts as a candidate.

## Core principles from the spec

- **Four kinds of guidance:** Requirements, Conventions, Heuristics, Creative opportunities. A rule's kind can depend on context, so every rule carries an "applies when" condition.
- **Precedence:**
  1. Integrity requirements (accessibility, security, privacy, content integrity).
  2. The user's explicit, authorized instructions.
  3. Project authority (design system, existing behavior).
  4. The brief.
  5. Conventions.
  6. Heuristics.
  7. Creative opportunities.

  Upstream skills are knowledge sources, not authorities.
- **Distinguish deliberate overrides from incidental conflicts.** "Make it feel like Linear" is read within the design system. Only a clear, authorized instruction departs from it.
- **Report out-of-scope problems; don't fix them.** Ask before making an adjacent fix that would increase scope.
- **Teach decisions, not recipes.** No visual recipes in runtime files. Rich examples and sources belong in the ledger.
- **Lenses, not archetypes.** Surface lenses (marketing, product workflow, data-dense, tool panel, embedded runtime, mobile, editorial) describe goals and tensions. They never prescribe a look.
- **Earn every addition.** Each one needs a runtime hypothesis (what behavior it should change, and how we'd observe that), and ideally test evidence. Being true is not enough.
- **Runtime files only in the skill folder.** Selective loading is an optimization, never a dependency for correctness.

## Rules for working here

- **Never change the v1 baseline.** `skill/interface-design/` at tag `v1-baseline` is the benchmarked baseline. Build v2 work in a new folder or branch.
- **Change one thing at a time.** Test focused candidates, not bundles. If a bundle is tested to save cost, follow it with removal tests for its parts.
- **Protect the blinding.** Don't reveal condition mappings, agent summaries or Stage 2/3 material to a reviewer before that reviewer has submitted the previous stage. Sealed material lives outside this repo (see `HANDOFF.md`).
- **Keep evidence types apart.** Separate independently verified evidence (renders, recordings, axe, diffs, data checks) from agent self-reports. Never report axe results as WCAG conformance.
- **Log protocol changes.** Any change goes in the change log with its timing relative to runs and reviews.
- **Commits** end with the attribution lines the environment provides.

## Working with Dywayne

- He judges the skill by its visual output, so lead with screenshots and side-by-side comparisons, not long documents.
- Keep replies and docs brief.
- No em dashes in any writing.
- Rosnet (his employer) code and design-system details must never go into the public repo.
