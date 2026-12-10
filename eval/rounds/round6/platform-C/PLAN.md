# PLAN — Switchyard homepage

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield folder, no design system, no supplied assets). Run unattended, so the brief below is filled by me; guesses are marked `(guess)`.

## Brief (filled from the request)

- **Request:** "A homepage for a complex data platform that explains how its parts connect through interactive visuals. Ambition: Showpiece"
- **Product:** a fictional data platform, named here **Switchyard** (guess; no name was supplied). Parts: connectors and ingest (change capture, event stream, file loader), lakehouse tables, SQL models, feature builder, metrics layer, serving (dashboards, CRM sync, query API, feature store), plus data contracts and a catalog that records lineage.
- **Surface:** one marketing homepage. Single job: **a visitor sees how one record travels from a source to a destination, and which parts it touches on the way**, then asks for a walkthrough.
- **Audiences (guess):**
  - Data/platform engineers evaluating architecture: scan for what connects to what, where checks happen, batch vs streaming.
  - Analytics leads: scan for whether metrics are defined once and what happens when upstream breaks.
  - Technical buyers: scan for a clear picture to forward, and a way to talk to someone.
- **Wrong expectation to overturn:** "a data platform is a bag of logos joined by arrows." It is a set of routes with checks between them.
- **Real content:** none supplied. All copy written for this fictional product; sample records are labeled representative. No customer logos, testimonials, or performance numbers. Schedules in the timetable are labeled as example configuration, not measurements.
- **States:** route not yet set (prompt), entrance pressed but no exit yet, route impossible (no track between the two), each stage active, reduced motion, narrow width, dark and light themes, incident selected vs none.
- **Acceptance criteria:**
  - A first-time visitor at 1280 px sees the headline and the whole route diagram with a route already lit, without scrolling.
  - By keyboard alone, a visitor can set a preset route, set a custom route (entrance then exit), and step through its stages.
  - At 390 px the diagram is recomposed vertically, no sideways page scroll.
  - Text contrast at least 4.5:1, tracks/lamps at least 3:1, in both themes.
  - Reduced motion: route lights instantly, record jumps stage to stage; nothing waits on animation.
  - No network requests at runtime.

## Concept — three directions

1. **Signal box (chosen).** Source: the mechanism. In a railway signal box, an *entrance–exit* panel lets the signaller press an entrance button and an exit button; the interlocking finds and locks the route and lights it on a track diagram, and signals hold trains when a section is not safe. That is exactly how Switchyard works: pick where data comes from and where it must go, the platform sets the route through ingest, storage, models and metrics, and data contracts act as signals that hold bad data. The homepage *is* the panel.
2. **Timetable of a day (runner-up).** Source: process over time. A 24-hour scrubber showing which jobs run when, streams vs nightly batches. Strong for freshness, weak at showing *how parts connect*, which is the brief's job.
3. **Patch bay.** Source: objects. Visitors patch cables between sources and outputs. Playful, but drag-to-connect is pointer-heavy and hides the stages in between, which are the point.

Choice: Signal box, on fit: it shows connections, the stages between them, and failure handling in one consistent picture, and it gives a real interaction model (entrance then exit) instead of decoration. Runner-up's best idea is kept as the Timetable section.

**How the concept shows:**
- Composition: the hero is a full-width panel; tracks run left to right in stage columns (Sources, Ingest, Store, Model, Metrics, Serve). On phones the tracks run top to bottom.
- Type: condensed signage face for panel labels and headings, plain sans for reading, mono only for record payloads (functional, not decoration).
- Color: enamel panel surface; tracks in ink; the set route lit in lamp amber; signals red/green and always paired with a word and a shape.
- Behavior: press entrance, press exit, route locks and lights, a record lamp travels it. Signals section shows contracts holding data.
- Imagery: none bitmap. Everything is drawn SVG from the data model.

## Ambition and signature

- **Ambition: Showpiece** (stated in the brief).
- **Signature moment:** the entrance–exit route panel. On first arrival a short "lamp test" lights every lamp once (≈600 ms), then the preset route "A checkout becomes revenue" sets and its record lamp travels the route (≈4 s, plays once, never loops). The readout beside it shows the record changing shape at each stage. Visitors can press any source then any destination; the panel finds the path, or says plainly when there is no track.
- **Reduced motion:** no lamp test, route lit instantly, the record lamp jumps to each stage only when stepped; all content identical.
- **Second interaction:** Signals — choose an incident (renamed column, late partner file, null spike) and see which signal turns red, what is held, and what consumers see meanwhile.

## Palette (tokens, both themes)

| Role | Light | Dark | Why |
|---|---|---|---|
| panel (page bg) | #E4E8E3 enamel grey-green | #141B18 signal-box green-black | Panel enamel of real track diagrams; not cream, not neutral white |
| surface | #F2F4F1 | #1C2521 | Readout and cards on the panel |
| ink (text, idle track) | #17201C | #E3E9E5 | Track lines are ink on enamel |
| muted text | #46534D | #A3B0A9 | ≥4.5:1 on both surfaces |
| lamp (set route, primary action) | #9A5B00 text / #E29A1F lamp | #F0A83A | Route lamps are amber/white on real panels; one meaning: "route set / your action" |
| clear | #1F7A44 | #5BC88A | signal clear, with "Clear" label |
| hold | #B3261E | #FF7A6E | signal held, with "Held" label and square shape |

Dark tinted near-black is a Reflex tell: justified because the signal-box panel is a dark enamel object; it is the subject's own material, and light mode is equally designed.

## Type

- **Barlow Condensed** 500/600/700 (OFL): display and panel labels. DIN-like signage voice, condensed so stage labels fit on tracks.
- **Barlow** 400/500/600 (OFL): body and UI. Same skeleton as the display face, so the pair is harmonious and roles differ by width.
- **JetBrains Mono** 400/500 (OFL): record payloads and timetable paths only.
- Self-hosted woff2 in assets/fonts, ~176 KB total, font-display: swap; fallback stack Arial Narrow / system-ui with size-adjust.
- Scale: 64/40/28/20/17/14 px desktop; display shrinks most at 390.

## Layout

One sentence: the hero is the panel itself; everything after explains what the panel showed (signals, timetable, then contact).

```
1280                                                    390
[Switchyard]  Routes Signals Timetable  [◐][Ask]        [Switchyard][◐][≡ links]
H1 (cols 1-7)              | how to use (cols 8-12)     H1
+------------------------------------------------------+ how to use
| SOURCES  INGEST  STORE  MODEL  METRICS  SERVE         | presets (wrap)
|  ○──○──┐                                              | +--------------+
|  ○──○──┼──●──●──●──○   (lit route in amber)           | | SOURCES      |
|  ○──┘  ...                                            | |  ○ ○ ○ ○     |
+------------------------------------------------------+ | INGEST ...   |
| presets | stage list 1..n | stage detail + record     | | (vertical)   |
                                                        | +--------------+
Signals: one line with signal lamps + incident choices  | readout
Timetable: table of routes                              | signals (stacked)
Walkthrough CTA (mailto) + footer note                  | timetable (cards)
```
Alignment: one 12-column grid with a 1200 px max width; panel aligns to the same edges.

## Theme

Light and dark. Initial appearance follows `prefers-color-scheme`; the header toggle overrides it and is saved in localStorage (wrapped in try/catch). Both are first-class because engineers often browse in dark mode and the panel reads naturally either way.

## Default check ("would I make this for a different product?")

- Amber lamp accent: from the subject (route lamps), not habit. Kept.
- Condensed signage face: from rail signage. Kept.
- First draft had a three-up feature grid under the hero ("Ingest / Model / Serve"). That is a default; removed. The panel already explains the parts.
- First draft had an email sign-up. Removed; replaced with a mailto walkthrough request, the one action that fits.
- Numbered stages: the stages of a route are a real sequence, so numbering is justified there and nowhere else.
- Eyebrow labels: only the panel's stage column headers, which are real labels on the diagram.

Tell scan of the plan: no gradients, no glass, no card grid, no stats hero, no fade-up on every section, no testimonial/logos.
