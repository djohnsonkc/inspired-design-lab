# Plan: booking page for a neighbourhood bike repair shop

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no design system). Worked unattended, so the brief below is filled by me; guesses are marked `(guess)`.

## Brief (filled from a one-line request)

- **Who**: neighbours with a broken or neglected bike. Mostly on a phone `(guess)`, often not knowing the name of the fault ("it clicks", "it's flat"). Some are regulars who just want a slot fast.
- **Surface**: one page, the booking page. **Single job: request a drop-off slot for a repair.**
- **Real content**: none was supplied. The shop (Lantern Lane Cycles), address, hours, services, prices and availability are **representative**, and the page says so. Submissions are simulated in the browser; the page says that too, so it never pretends to book anything.
- **Flows**: pick what needs fixing → pick a drop-off day and window → leave name and contact → request booking → confirmation (with a real .ics calendar download) or recoverable error.
- **States**: nothing selected yet (tag shows what to do), closed days, full windows, past days, validation errors per step (first error focused), pending, success, slot-just-taken conflict, offline, long names/notes, reduced motion, dark system theme.
- **Feel**: friendly but not cutesy; handmade but not messy; clear but not clinical.
- **Ambition**: no stakes or scale words in the brief, so **Balanced** (inferred). "Friendly" is personality, not ambition.
- **Acceptance**: a first-time visitor on a 360px phone can request a booking without knowing repair vocabulary, in under a minute; every step's errors say how to fix them; works with keyboard only; no horizontal scroll at 320px; contrast AA in light and dark.

## Concept divergence

1. **"Show us where it hurts"** (mechanism of the bike): a line drawing of a bike; you point at the part that's wrong and the matching repair is selected. The ticket fills in as you go.
2. **The repair tag** (the shop's objects): the whole page is a paper tag that gets tied to your bike; you fill in its fields like a mechanic would.
3. **The bench day** (process over time): a timeline of the shop's day with bikes on the stand; you slot yours into the queue.

**Chosen: 1**, with a small dose of 2 (the summary is styled as the tag that goes on the bike). It fixes the real problem in the brief's world: people don't know what to call the fault, but they can point at it. **Runner-up: 2**; it's charming but makes a form look like a form-within-a-form and does nothing for the vocabulary problem. 3 is the least obvious but optimises the shop's view, not the customer's.

## Hierarchy and flow

- Primary action: **Request booking** (one button, lives on the ticket). Everything else is selection.
- Order: shop identity + today's hours (tiny) → H1 and one line of what happens → Step 1 diagram + repair list → Step 2 two-week calendar + drop-off windows → Step 3 details → ticket with estimate and the button.

```
1280                                                   360
+------------------------------------------------+     +----------------+
| Lantern Lane Cycles   Open today 9–5:30  phone |     | LLC   Open ... |
|------------------------------------------------|     | Book your bike |
| Book your bike in                              |     | [ bike drawing]|
| short line                                     |     | [repair list ] |
| +----------------------------+  +-----------+  |     | [calendar 7col]|
| | 1 What needs fixing?       |  |  TICKET   |  |     | [windows     ] |
| |  [ bike drawing w/ pins  ] |  |  repairs  |  |     | [details     ] |
| |  [repair list 2 col     ]  |  |  drop-off |  |     | [ TICKET     ] |
| | 2 When can you drop it off?|  |  estimate |  |     | [Request btn ] |
| |  [cal 7 col] [windows]     |  |  [Request]|  |     | footer         |
| | 3 Your details             |  +-----------+  |     +----------------+
| +----------------------------+   sticky        |
+------------------------------------------------+
```
Alignment: one 1120px container; left column 7/11, ticket 4/11, both top-aligned to Step 1. Narrow: single column; the ticket becomes the review at the end, with the button inside it.

## Visual language

- **Palette** (from a workshop, not a café): cool workbench white `#F2F4F1` page; ink `#17242B` (chain-grease blue-black); **frame-enamel green `#0B6E4F`** for the one action and selection; **hi-vis yellow `#FFD43B`** only as the highlight on the drawing and the ticket hole/marker (never behind body text except dark ink); tag manila `#F7EBC8` for the ticket surface; error red `#B42318`. Dark theme: `#10181D` page, `#18232A` surfaces, `#E6EEF0` ink, green lifted to `#4CC38A`, yellow kept. Avoids the cream+serif+terracotta and purple-gradient defaults.
- **Type**: **Shantell Sans 700** (OFL; marker-on-a-tag handwriting, drawn from the shop's hand-written repair tags) for H1, step titles and the ticket's handwritten fields only. **Atkinson Hyperlegible 400/700** (OFL; designed for legibility) for everything else, since people read this on a phone in a hurry. Scale: 44/32 H1 (wide/narrow), 24 step titles, 17 body, 14 meta. Tabular numerals for prices and times.
- **Fonts budget**: 3 woff2 files, latin subset, ~82KB raw embedded as data URIs; `font-display: swap`; metric-adjusted local fallbacks (Arial for Atkinson, Trebuchet MS bold for Shantell).

## Signature moment

The bike drawing: pressing a part (or ticking it in the list) draws that part on the bike in hi-vis yellow with a quick stroke-draw, and its line appears on the ticket. Comes from how people describe faults at the counter (pointing). Reduced motion: the highlight appears instantly, same colour and label.

## Theme

Light by default; follows `prefers-color-scheme: dark` automatically. No toggle: a single-visit page, the system setting is the right signal.

## Default check (things I'd have done for any product)

- Two-column "form + sticky summary" is common. Kept, because the ticket is the shop's real object and keeps the estimate visible while choosing. Changed: the summary is a tag with handwriting, not a grey card.
- Numbered step circles: steps here *are* a sequence, so numbers are justified.
- Pins on the drawing are hidden under 640px (too cramped) where the list is the control; the drawing still highlights.
- No eyebrow labels, no hero stats, no testimonials, no gradients, no hover-lift.
