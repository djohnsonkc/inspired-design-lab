# Plan: drop-off booking page for a neighborhood bike repair shop

Skill: inspired-design. Run unattended, so every point where the skill says "confirm" or "show first" was decided here and recorded instead.

## 1. Brief (filled from the one-line request)

Request, verbatim: "A friendly booking page for a small neighborhood bike repair shop."

- **Mode:** Create. **Policy:** Creative freedom (greenfield, no project, no design system).
- **Who:** people who live nearby and ride for commuting, errands, kids or fun. Most are not mechanics and may not know service names (guess). Many book on a phone, often after something has just gone wrong (a flat, a rubbing brake), so mild time pressure (guess). Some return to check when they booked (guess).
- **Surface:** one page. **Single most important job:** book a time to drop the bike off at the shop, by choosing what is wrong, a day and a time window, and leaving a way to be contacted.
- **Real content:** none was supplied. Shop name, address, hours, phone, services, prices and availability are representative placeholders, and the page says so in its footer and in the booking confirmation. Name used: "Larkin Street Bike Repair" (invented, not a real business I know of).
- **Flows:** choose a job (or "Not sure, take a look"), say what bike it is, pick a drop-off day, pick a time window, give a name and phone or email, book. Returning on the same device: see the booking, cancel it.
- **States:** slots loading after picking a day; day full; window full; no days open at all (empty); inline validation errors with a summary; booking pending; booking failed (keeps all input); success; returning visitor with an existing booking; cancel confirmation dialog; cancelled; offline notice.
- **Must not become:** a generic SaaS scheduler (cards, gradient hero, calendar widget), or a cute "bike shop" theme made of gear icons.
- **Feel:** friendly but not cutesy; handmade but not messy; quick but not curt.
- **Deliverable:** clickable prototype in one self-contained HTML file. No backend exists, so the booking is stored in this browser only and the page says so (an honest stand-in for a request, not a fake success).
- **Acceptance criteria:**
  - A first-time visitor on a 360 px phone can book a drop-off in under a minute without knowing service names.
  - A returning visitor sees their booking at the top without filling anything in, and can cancel it with a confirmation.
  - All states listed above render real UI; failed booking keeps the input.
  - Keyboard only: every control reachable, visible focus, dialog traps and returns focus, Escape closes it.
  - No sideways scroll at 320 px; text usable at 200%; contrast AA in light and dark; no network requests.

## 2. Design authority
Creative freedom. Visual language expressed as CSS custom properties (semantic tokens) on `:root`.

## 3. References
None were given, so nothing was studied. No "Borrowing" note. The visual language comes only from the brief and the subject's world.

## 4. Plan

### Hierarchy
1. Primary action: "Book drop-off" (one dominant button, ink blue).
2. Key information: what is being booked (the tag), when the shop is open, the phone number for urgent cases.
3. Secondary: hours and address in the header; the representative-data note in the footer.

### Divergence: three concepts

| # | Organizing idea | Source in the subject's world | How it would show |
|---|---|---|---|
| A | **The repair tag.** When you leave a bike at a small shop, the mechanic writes a manila tag and loops it on the handlebar. Booking online is filling in that tag in advance. | Objects and materials (the paper tag, the pegboard it hangs from, the marker) and the drop-off ritual | The form is printed-type questions; a manila tag hangs from a hook on a pegboard beside it and fills in, in handwriting, as you answer. Booking stamps a ticket number on it. |
| B | **The workstand week.** The shop has a fixed number of stands per day; booking is claiming a place on the bench. | Process over time and the mechanism of capacity | A week rail of days, each drawn as a bench with stand slots filling up; you drop your bike into a free slot. |
| C | **Point at the problem.** Tap the part of a bike drawing that is acting up (brakes, gears, wheel, chain) and the page suggests the job. | The bike's mechanism | A large line drawing of a bike as the hero; parts are buttons; the form follows. |

C is the first obvious metaphor (a bike drawing with gear imagery). A is not the obvious one; it comes from the drop-off ritual rather than the bike.

**Choice: A, the repair tag.** It fits the job best: the page's output is literally what you get at the counter, so the summary of the booking is also the identity. It is friendly without being cute (handwriting from a person, not mascots), it explains the shop's process (drop off, we tag it, we text you) without a "how it works" section, and it reads the same on a phone (the tag becomes the review step right above the button).

**Runner-up: C, point at the problem.** It helps people who do not know service names, which is a real need. It lost because it slows people who already know they need a flat fixed, a drawing of tappable parts is hard to make usable at 360 px and by keyboard, and it is the first-obvious idea. Its useful part is kept: the "Not sure, take a look" job and plain-language descriptions under each job name. B lost because exposing stand capacity is a shop-side concern; customers mostly want "is Thursday morning free".

### How the concept shows
- **Composition:** two columns at desktop. Left: the questions, set like a printed counter form. Right: a pegboard panel with a hook and the hanging tag, sticky while you scroll. The tag is the one strong focal point beside the form. At narrow widths the tag moves below the questions and sits directly above the "Book drop-off" button as the review step.
- **Typography:** two families with separate roles. Atkinson Hyperlegible (OFL, Braille Institute) is the shop's printed voice for questions, labels and body: high legibility for a wide neighborhood audience including older riders and kids' parents, round and open enough to feel friendly. Patrick Hand (OFL) is the mechanic's marker: used only for what is written on the tag, so the handwriting always means "your answer".
- **Color (roles):**
  - Pegboard (page background, light): painted board, pale grey-green `#e6ebe4`, holes `#c9d1c6`. Dark: hardboard brown `#2b2219`, holes `#1d1610`. Shops really use both; the dark theme becomes the unpainted board instead of an inverted grey.
  - Paper (form surface): `#fbfbf8` / dark `#3a2f25`.
  - Manila (tag): `#ecd49b`, in both themes (it is an object; slightly dimmed in dark).
  - Ink (primary action, selection, handwriting): marker blue `#1f3f95` / dark `#9db7ff`. The button uses the same ink as the handwriting, because pressing it is what writes the tag for real.
  - Graphite (text): `#22231f` / dark `#f3ece2`.
  - Tag string red `#b3261e` (decorative string only, and error text `#a3201a`; errors always also carry an icon and text).
  - Stamp green `#1d6b3a` for the booked stamp (paired with the word "Booked").
- **Imagery:** no photos or stock. A drawn hook, tag eyelet and string in inline SVG/CSS. Pegboard holes are a CSS radial-gradient pattern.
- **Content:** plain jobs with price and typical turnaround on a price-board list (not cards): Flat tire fixed, Brakes adjusted, Gears tuned, Full tune-up, Not sure, take a look. Right-aligned tabular prices.
- **Behavior:** the tag fills in as you answer; a new line on the tag appears with a short ink fade. Days are a horizontal list of real dates from today (Tue to Sat open, Sun and Mon closed), formatted with `Intl` for the visitor's locale.

### Layout

```
1280                                              360
+--------------------------------------------+    +------------------+
| Larkin Street Bike Repair   hours  phone   |    | Larkin St ...    |
+--------------------------------------------+    | hours / phone    |
| Book a drop-off          |   (pegboard)    |    | Book a drop-off  |
| lede                     |      o hook     |    | 1 What's wrong   |
| 1 What needs fixing?     |    /tag\        |    | 2 Your bike      |
|   ( ) Flat tire   $15    |   | No. --  |   |    | 3 Day (scroll)   |
|   ( ) Brakes      $25    |   | Job:    |   |    |   Window         |
| 2 Your bike [chips]      |   | Bike:   |   |    | 4 Contact        |
| 3 Drop-off day [Tue..]   |   | Drop:   |   |    | [ the tag ]      |
|   Window [am][mid][pm]   |   | Name:   |   |    | [Book drop-off]  |
| 4 How we reach you       |   +---------+   |    | footer note      |
| [ Book drop-off ]        |   (sticky)      |    +------------------+
+--------------------------------------------+
| footer: representative data note           |
```
Alignment: one content column edge on the left; the pegboard panel bleeds to the right edge of the page at desktop (the board is the wall behind the counter).

### Ambition
**Balanced.** The brief has no words about stakes or scale of the work (nothing like quiet, minimal, launch, flagship). "Friendly" is a personality word and does not set ambition. "Small neighborhood" describes the size of the business, not the stakes of the page, so it was not read as a Quiet signal. With no signal, the skill's default is Balanced.

### Signature moment
The tag. It fills in, in handwriting, as you answer (each line inks in over about 200 ms). When the booking is saved, a round "BOOKED" stamp with the ticket number lands on the tag and the tag settles on its hook with one small damped swing (rotate about the eyelet, ease-out, no bounce). It comes from the counter ritual of tagging a bike. Reduced motion: no swing and no stamp scale; the stamp and lines crossfade in, the information is identical.

Designed transitions for main state changes: time windows show a short skeleton while loading, errors appear in place with focus moved to the summary, the success panel replaces the form with a crossfade.

### Theme
Light and dark, following the system `prefers-color-scheme`, with light as the initial appearance when there is no preference. No in-page toggle: the brief asks for none, and a one-page booking task does not need another control; system preference is respected and nothing is saved. Dark is designed on its own terms (unpainted hardboard), not an inversion.

### Fonts and budget
Self-hosted by embedding as base64 WOFF2 in the HTML (the file must make no requests). Latin subset only: Atkinson Hyperlegible 400 and 700 (17 KB each), Patrick Hand 400 (24 KB). About 58 KB of font, about 78 KB once base64 encoded. `font-display: swap`; fallback text shows at once. Fallbacks: Atkinson to a metric-adjusted local Arial face, then `system-ui, sans-serif`; Patrick Hand to Segoe Print, Ink Free (Windows), Noteworthy, Marker Felt (macOS), then `cursive`, chosen to keep the handwritten quality. Verified with the tools' nofonts render on Windows only; macOS, Linux, iOS and Android fallbacks are not verified.

### Default check ("would I make this choice for another product?")
- Two-column form plus summary: yes, that is a common checkout shape. Kept, but the summary is the tag object hanging on a board rather than a grey "order summary" card, and at 360 it becomes the review step instead of being dropped.
- Service choice as selectable cards: changed to a price-board list with right-aligned tabular prices, because a shop's job list is a list.
- Numbered questions 1 to 4: kept because it is a real sequence the customer follows, top to bottom.
- Handwriting font: would be a default for "friendly" anywhere; here it is restricted to the tag, where a human would really write. Not used for headings.
- Calendar date picker: changed to a scrollable row of the next open days, because the shop only books about two weeks ahead and a month grid wastes space.

### Tell scan (plan)
- Floor: none planned. Success saves a real record in this browser and says so; no invented testimonials, ratings or stats.
- Reflex: "Warm cream background with serif and terracotta": avoided (pegboard green-grey, sans, ink blue). Pegboard pattern behind the tag: decoration with a reason (it is the wall the tag hangs on, and grounds the concept). Pills for bike type: used as a single-choice radio group, with a reason (short, scannable options). No eyebrow labels, no arrows on buttons, no emoji, no fade-up on scroll, no hover lift. Stamp rotation is a physical settle, not bounce easing.
- Finish: tabular prices, curly quotes, non-breaking spaces between values and units, balanced heading wrap.

## Assumptions (recorded instead of asking)
- Shop details, prices, hours and availability are invented placeholders and labeled as such.
- Opening days Tuesday to Saturday; three drop-off windows (8 to 10 am, 12 to 2 pm, 5 to 7 pm); booking window 14 days.
- Contact by phone (text) or email; one is required.
- Booking persistence: `localStorage` on this device only; the submit is a simulated request of about 0.9 s. Query `?fail=1` forces the failure state, `?full=1` the no-days-open empty state, for review.
- English only; dates and prices formatted with `Intl` for the visitor's locale (currency fixed to USD as representative).
