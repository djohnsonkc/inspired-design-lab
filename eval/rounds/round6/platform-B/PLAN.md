# PLAN — Tessel homepage

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield; empty working folder, no system). Ran unattended, so the brief below is filled by me; guesses are marked `(guess)`.

## 1. Brief (filled from the one-line request)

- **Request:** "A homepage for a complex data platform that explains how its parts connect through interactive visuals. Ambition: Showpiece."
- **Product:** a fictional platform, named here **Tessel** (guess). Seven parts: Connect (ingest), Log (ordered event stream), Lake (raw storage), Transform (models), Query (SQL engine), Serve (dashboards, API, features), and Catalog (metadata, lineage and policy, which every other part reports to).
- **Audiences** (guess):
  - Data and platform engineers evaluating it. They look first for the mechanism: what reads from what, where state lives, what happens when a part fails.
  - Data leads and heads of analytics. They look first for trust: where a number came from, and whether a policy set once holds everywhere.
- **Surface:** one marketing homepage. **Its one job:** let a visitor *see* how the parts connect, by using the diagram, in under a minute, then contact the team.
- **Real content:** none supplied. All copy is written for this page; all record values, offsets, paths and timings are **representative examples, labelled as such on the page**. No customer logos, testimonials, usage numbers or ratings.
- **States that matter:** reduced motion, keyboard-only, narrow phones (390 and 320), dark theme, no JavaScript (the parts index and copy still read), first visit (entrance runs once).
- **Must not become:** a feature grid with icons; an abstract "AI data cloud" with glowing blobs; a diagram that only animates and explains nothing.
- **Ambition:** Showpiece (stated in the brief).
- **Acceptance criteria:**
  - A first-time visitor can name the path a record takes and what it looks like at each stage, using only the diagram.
  - A visitor can take any part offline in the diagram and read what keeps working and what goes stale.
  - A visitor can turn on one policy and see where it applies without touching each part.
  - A visitor can pick a dashboard number and trace it back to source columns, and pick a source column and see what it would break.
  - Everything operable by keyboard with visible focus; no horizontal scroll at 320 px; reduced motion gives the same information without movement; dark and light both pass contrast.

## 2. Divergence — three organizing ideas

1. **Follow one record (chosen).** Source: the mechanism and data. The page is the journey of one real-shaped order event through every part; the visitor sees what the record *becomes* at each stage, then breaks parts and applies policy to the same record. Every connection is shown by its effect on something concrete.
2. **Transit map (runner-up).** Source: the obvious metaphor. Parts as stations, pipelines as lines. Familiar and scannable, but it shows topology only: you see that lines meet, not what travels on them or what happens when a station closes.
3. **Patch bay.** Source: the subject's objects (an engineer's patch panel). Visitor plugs parts together and sees which capabilities light up. Distinctive, but it implies the visitor assembles the platform, which misrepresents a product whose point is that the wiring is already done.

Chosen: **1**, because the brief's job is "explain how the parts connect", and connection is most legible as consequence — a value changing shape, a failure propagating, a policy following lineage. Runner-up: 2, kept as a nod in the map's clean orthogonal wiring.

## 3. Concept

**"One record, three kinds of wire."** Tessel's parts connect in three ways, and the page shows each as a different line on the same map:
- **Data** (solid line) — the record moving left to right.
- **Metadata** (dotted line) — every part reports schema, freshness and lineage down to the Catalog rail.
- **Policy** (thin double line) — rules set once in the Catalog travel back up to every part through lineage.

- Composition: an engineering *plate* — the map is the dominant mass, framed by a narrow column of text; sections below change density (a dense parts index, then a column-lineage explorer).
- Typography: Archivo's width axis — expanded, heavy headings like the title block of a technical drawing; normal width for reading; IBM Plex Mono only where the content *is* code (records, paths, SQL, column names).
- Color: each color is a role on the map, nothing decorative.
- Behaviour: the visitor drives the record; motion is the record travelling and failures/policies propagating along wires.

## 4. Palette (roles)

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#EEF1EE` cool grey-green | `#0E1B24` blueprint slate | page |
| `--plate` | `#FFFFFF` | `#132532` | map plate, panels |
| `--ink` | `#13212A` | `#E4ECEF` | text, data wires |
| `--muted` | `#4B5A63` | `#9DB0BA` | secondary text |
| `--rule` | `#B9C3C2` | `#2F4756` | grid, dividers |
| `--record` | `#1F4FD1` cobalt | `#7EA2FF` | the traveling record, current stage, primary action |
| `--policy` | `#1C6B4B` | `#5FD3A2` | policy wires and masked values |
| `--stale` | `#9A4A00` | `#F2B35C` | degraded / serving last good data |
| `--down` | `#B42318` | `#FF8A80` | offline part |

Why: a cool, slightly green grey reads as drafting film rather than a SaaS white; the four signal colors are the four states a visitor needs to tell apart on the map. Each is always paired with text or a line style, never color alone. Dark theme is justified for an engineering audience who often read docs at night; it is a "blueprint" slate, chosen as its own palette, not an inversion.

## 5. Type

- **Archivo** variable (wght 100–900, wdth 62–125), self-hosted latin subset, 90 KB. Display: wdth 125, wght 800, tight tracking. Body: wdth 100, wght 400/600, 17px.
- **IBM Plex Mono** 400/500, self-hosted, 30 KB total. Record contents, paths, SQL, column names only.
- Fallbacks: `"Archivo Fallback"` = local Arial with size-adjust; mono falls back to ui-monospace/Consolas. Budget: 3 files, ~120 KB, `font-display: swap`.
- Scale: 64 / 40 / 24 / 17 / 14 at desktop; display drops to 38 at 390.

## 6. Layout

```
┌ header: Tessel ─ How it connects · Parts · Lineage ─ [theme] [Talk to an engineer] ┐
│ H1 (expanded, 2 lines)                       │  lede + 2 actions                  │
├──────────────────────────────────────────────────────────────────────────────────┤
│ MAP PLATE  [Follow a record | Break a part | Apply a policy]                       │
│   ═══════════ policy band ══════════════════════════════════════════              │
│   Sources → Connect → Log → Lake → Transform → Query → Serve                      │
│   ┄┄┄┄┄┄┄┄┄┄┄┄ Catalog rail ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄                     │
│   ┌ stage readout (text) ─────────┐ ┌ the record at this stage (mono) ┐           │
├──────────────────────────────────────────────────────────────────────────────────┤
│ Three kinds of wire — legend as prose, line samples as markers                    │
│ Parts index — dense spec table: reads from / writes to / when it's down           │
│ Lineage explorer — metrics ← model columns ← source columns, click either end     │
│ Closing: bring one pipeline (mailto)  ·  footer note on representative data      │
└──────────────────────────────────────────────────────────────────────────────────┘
```
(Revised during build: at 761–1000 px the map is already a vertical spine with the readout sticky beside it.) At ≤760 px the map recomposes to a vertical spine (record moves top to bottom, catalog rail on the left), the readout follows the map, the parts table becomes stacked definition lists.

## 7. Signature moment (Showpiece)

The **live map**. On first load: the plate grid fades in, wires draw left to right, parts settle, then the record (a cobalt pulse) runs the whole spine once leaving a trail, and stops at stage 1 (under 4 s total, so no pause control needed; a "Replay" button exists). Then the visitor drives:
- **Follow a record:** step with buttons, arrow keys or by clicking a part; the record panel shows the order at that stage with the changed fields marked.
- **Break a part:** take any part offline; the failure travels along the wires and each downstream part states what it does (buffers, pauses, serves last good data with a freshness flag).
- **Apply a policy:** turn on "Mask customer email"; a green pulse runs along lineage from the Catalog to every part holding that column, and the record panel shows the masked value where it applies.
- **Reduced motion:** no travel, draw or pulse; states change instantly, every state is still reachable and described in text.

## 8. Theme

Light and dark. Initial: saved choice if any, else the system preference. Toggle in header stores the choice (try/catch around storage).

## 9. Default check ("would I make this for another product?")

- Big expanded headline: would recur elsewhere → tied it to the drawing title-block idea and kept it to the hero and section heads only.
- Dark mode slate: risk of "tinted near-black" tell → defined as a blueprint palette with its own signal colors, checked separately.
- Three-item "kinds of wire" section: risk of three-equal-features tell → it is a legend for a real three-way distinction, rendered as a list with the actual line styles, no icons, no cards.
- Mono: used only for genuine code/data, never for decorative labels.
- CTA "Talk to an engineer": specific verb, mailto to a placeholder `.example` address (no fake form).
- No stats hero, no logos, no testimonials.
