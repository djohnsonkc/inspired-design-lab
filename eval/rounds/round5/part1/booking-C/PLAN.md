# PLAN: Booking page for a neighborhood bike repair shop

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no project, no design system).
Worked unattended: the brief below was filled from the one-line request; guesses are marked `(guess)` and were not confirmed with anyone.

## Brief (filled)

- **Who**
  - Neighbors with a bike that needs work: commuters, parents, weekend riders. They scan first for "can you fix my thing, roughly what does it cost, when can I drop it off". (guess)
  - Mostly on a phone, often standing next to the broken bike; some at a desk. Low time pressure, mild stress (the bike is their transport). (guess)
  - They expect booking to mean a fixed appointment time. Overturn that: at a small shop you book a **drop-off day**, the bike sits in the queue, and you get a call when it is ready. (guess)
- **What**
  - Surface: one page, booking. **Single most important job: request a drop-off slot for a named repair in under two minutes.**
  - Real content: none supplied. Shop name, address, hours, services and prices are **representative sample content**, labelled as such on the page and here. Shop: "Halfmoon Cycle Repair" (invented placeholder).
  - Flow: pick repair (or "not sure, take a look") -> tell us about the bike -> pick drop-off day + window -> contact -> send request -> confirmation tag.
  - States: unselected / selected, full slot (disabled with text), closed days, inline validation errors with first error focused, sending (pending), success, failure (offline / send error with retry), very long name and notes, returning visitor (last request remembered on this device), reduced motion, dark appearance.
- **Why**: today people phone during busy shop hours or just turn up. The page should cut calls and set honest expectations (it is a request, the shop confirms).
- **Must not become**: a SaaS-style scheduler with a calendar grid and time pickers by the minute; a slick e-commerce checkout. It should feel like talking to the person at the counter.
- **Feel**: friendly but not cute; handmade but not shabby; clear but not clinical.
- **Ambition**: blank in the brief; no stakes or scale words ("friendly" and "small" are personality, not ambition) -> **Balanced**.
- **Deliverable**: single self-contained `index.html` prototype. No backend exists, so submission is simulated and the page says so plainly.

### Acceptance criteria
- A first-time visitor on a 360px phone can send a complete request in under two minutes without horizontal scrolling.
- Price range and turnaround for each repair are visible before choosing it.
- Full and closed slots are distinguishable without color.
- Every control is keyboard-operable with visible focus; errors are inline, the first is focused on submit.
- The confirmation states it is a request, what happens next, and (honestly) that this prototype stored it only in this browser.
- Reduced motion keeps all feedback with no movement.

## Design authority
None found (empty output folder, no project). Creative freedom; visual language expressed as CSS custom properties (semantic tokens).

## References
None given. Borrowing note: n/a, nothing to borrow. Direction comes only from the brief and the subject (a bike shop's counter and its paperwork).

## Divergence: three concepts

1. **The repair tag** (subject's objects). Every bike in a small shop wears a manila hang tag on the handlebar: name, phone, job, "in" date. The page *is* the tag being filled in at the counter: your choices write onto a tag beside the form; sending it punches a ticket number and stamps the drop-off day.
2. **The workstand queue** (process over time). Booking as joining the week's bench: a horizontal line of the coming days showing how many bikes are already in the stand, and you slot yours in. Honest about capacity; data-led.
3. **Ask the mechanic** (people and ritual). A conversational, chat-like sequence: "What's going on with it?" -> quick answers -> the shop suggests a repair and a day. Avoids the first obvious metaphor (gears/chains) entirely.

**Chosen: 1, the repair tag.** It turns the form summary (which every booking page needs) into the identity, and it tells the truth about how a small shop works: a tag, a queue, a call when it is done. **Runner-up: 3**, warmest tone, but chat sequences are slower to scan and correct on a phone and hide prices until late. 2 is useful data but the shop has no real capacity data to show; inventing "3 bikes in stand" numbers would be fake.

## Concept in each channel
- Composition: form column on the left (the counter conversation), the tag hangs on the right from a string, sticky while you scroll. On phones the tag recomposes into a compact strip that opens into the full tag just above the send button.
- Typography: one variable family, Bricolage Grotesque (OFL): its slightly inky, irregular display cuts at large optical size read like hand-lettered shop signage; at small optical size it is a plain, sturdy text face. Hand-filled tag fields use the same family at a heavier weight, no fake handwriting font.
- Color: cool shop-wall grey-green page, near-black ink, a deep "frame enamel" green for actions, manila for the tag, stamp red only for the stamp.
- Content: plain counter talk ("What needs fixing?", "When can you drop it off?"), prices as ranges, turnaround in days.
- Behavior: the tag fills live as you choose; on send, a ticket number is punched and the stamp lands.

## Palette (light; dark re-derived, not inverted)
| Token | Light | Role / why |
|---|---|---|
| `--wall` | #EEF1EC | page background: painted workshop wall, cool so the manila tag stands out |
| `--panel` | #FFFFFF | inputs, choice surfaces |
| `--ink` | #1C2420 | text |
| `--ink-2` | #4A5650 | secondary text (>=4.5:1 on wall and manila) |
| `--line` | #7E8A84 | control borders (>=3:1) |
| `--enamel` | #1D6B47 | primary action, selected states: a bike-frame enamel green |
| `--manila` | #EDD9A3 | the tag |
| `--stamp` | #A8261C | stamp on confirmation, error text |
Dark: wall #151A17, panel #1E2521, ink #E9EEEA, enamel #6BCB97 (text on it is dark), manila darkened to #CDB77F with dark ink (a tag is paper; it stays paper under a dim light).

## Type
Bricolage Grotesque variable (wght 400-800, opsz 12-96), latin subset only, one woff2 embedded as data URI, ~78 KB, `font-display: swap`. Fallback: Arial / Helvetica via `local()` faces with size-adjust and ascent/descent overrides measured against the real font.
Scale: display 56/40 (phone) opsz 96 w760; h2 26 w700; body 17 w400; labels 15 w600; small 14.

## Layout
```
+--------------------------------------------------------------+
| Halfmoon Cycle Repair     hours / address / phone            |
|                                                              |
| Book a repair.                         o (string)            |
| Drop your bike off, we'll call.       +------------+         |
|                                        | REPAIR TAG |         |
| 1 What needs fixing?  [choice list]    | name ____  |         |
| 2 Your bike           [type][notes]    | job  ____  |  sticky |
| 3 Drop-off day        [day chips]      | in   ____  |         |
|                       [am / pm]        | No. ----   |         |
| 4 How we reach you    [name][phone]    +------------+         |
|   [ Send booking request ]                                   |
| footer: how it works, sample-content note                    |
+--------------------------------------------------------------+
```
Numbers 1-4 are used because this is a real sequence. Alignment: one content edge on the left, tag column fixed 340px.

## Theme
Light and dark, following `prefers-color-scheme` (no toggle). Reason: a one-page booking visit is short; system preference is enough and a toggle would be an extra control competing with the task.

## Signature moment
The tag. It fills in as you choose (small fade of each written value). On send, the tag punches a ticket number, a red "IN: Thu 17 Dec" stamp lands with a short press (scale 1.15 -> 1, no bounce), and the tag swings once on its string. Reduced motion: no swing or press; values and stamp appear instantly, all text identical.

## Default check
- Manila + serif + terracotta? No: cool green-grey wall, grotesque face, green action; red only on the stamp.
- Cards everywhere? The choice options are radio rows in one bordered list, not separate cards. The tag is the only "object".
- Numbered steps: justified, a real sequence.
- Tracked caps eyebrow: only on the tag's printed labels ("JOB", "IN"), where it mimics printed form fields; nowhere else.
- Button copy: "Send booking request" not "Submit".
