# Plan: booking page for a neighborhood bike repair shop

Brief (verbatim): "A friendly booking page for a small neighborhood bike repair shop."

Run unattended. Where the skill says to confirm with the person, I made the call myself and recorded it here. Guesses are marked (guess).

## 1. Brief, filled in

**Mode:** Create. **Policy:** Creative freedom (greenfield, no project files, no design system).

**Who**
- Neighbors with a bike problem: commuters, parents with kids' bikes, weekend riders, older riders (guess). They need first: "can I bring it in, when, and roughly what will it cost?"
- Mostly on a phone, often the evening before or the morning of, sometimes standing next to the broken bike (guess). Low time pressure, some anxiety about cost and about not knowing the right words for the problem.
- Wrong expectation to overturn: that you must diagnose the problem yourself or pick an exact time. A neighborhood shop works by drop-off windows and a look-over, so the page should accept "not sure" and offer morning or afternoon windows, not 15-minute slots.

**What**
- Surface: one booking page (single surface). Job: **book a drop-off window for a repair.**
- Real content: no real shop was given, so the shop, address, phone, prices and availability are representative and labeled as sample data on the page (the shop name "Larkin Street Bikes", the address and the 555 phone number are fictional).
- Flow: what needs doing, which bike, drop-off day and window, your details, book. Then: confirmation with a claim number, add to calendar, change, cancel.
- States: validation errors, submitting, failure (server or offline), success, returning visitor with a booking, cancel confirmation dialog, full days, no availability at all, very long notes, e-bike caveat, reduced motion, dark theme.

**Why**
- Today people phone during work hours or just turn up and wait. The page lets them book in a minute, at any hour, and arrive at a time the shop has a stand free.
- Must not become: a SaaS scheduler (calendars of 15-minute slots, accounts, upsells), or a slick brand site. It should feel like the counter of a shop where people know your name.

**Feel**
- Friendly but not cute. Handmade but not messy. Plain-spoken but not curt.
- Ambition: blank in the brief; see section 4.

**Acceptance criteria**
- A first-time visitor at 360 px can book a drop-off without horizontal scrolling and without knowing the name of the problem ("Not sure" is a choice).
- Every form error says what to fix and focus goes to the first one.
- Submitting shows progress; failure keeps all input and says nothing was booked; success shows the day, window and claim number.
- A returning visitor sees their booking first and can add it to a calendar, change it, or cancel it (with confirmation).
- Keyboard only: every control reachable with visible focus; the cancel dialog traps focus, closes with Escape and returns focus.
- No network requests; fonts embedded; fallback render checked.

## 2. Design authority
Creative freedom. Visual language expressed as CSS custom properties (semantic tokens) on `:root`, redefined for dark.

## 3. References
None given in the brief, and I was told to read nothing outside my folders, so no reference sites were studied. The "Borrowing" note is therefore from the subject itself, not from sites:
- A repair shop's intake runs on a paper tag tied to the bike: the tag is the record, so the summary should look and behave like one.
- Shops book by stand capacity and drop-off windows, not by minute slots.
- The counter conversation starts with "what's it doing?", so the free-text symptom matters more than a technical service menu.

## 4. Plan

### Primary action and hierarchy
1. Book a drop-off (one dominant button, "Book drop-off", attached to the tag).
2. Choose what needs doing and when (the four form groups, in order).
3. Shop facts: phone, address, hours, how drop-off works (secondary, in header and footer).

### Flows and states
- Book: fill, validate inline on submit (first error focused, error summary announced), submit (button shows "Booking", busy for about a second), then success or failure.
- Failure (simulated with `?fail=1`, or real when the browser is offline): an alert above the button, input kept, "nothing was booked", retry and phone number.
- Success: the tag is stamped with a claim number, the claim stub tears off, and the confirmation view shows the day, window, address, add to calendar (.ics download), change, cancel.
- Return visit: booking saved in this browser (localStorage; prototype, labeled) is shown first.
- Cancel: modal dialog with confirmation; on confirm the booking is removed and the empty form returns with a polite status message.
- Availability: some windows full (disabled with "Full"), `?full=1` shows the no-availability state with the phone number.
- Unsaved changes: leaving with a half-filled form asks the browser's confirm.

### Divergence: three concepts
1. **The repair tag** (source: the subject's objects and materials). A shop's manila repair tag hangs beside the form, tied to a pegboard hook. Each answer is written onto the tag in a ballpoint hand as you choose it. Booking stamps a claim number and tears off the stub, which is your half.
2. **The counter conversation** (source: its people and rituals). The page is the chat at the counter: the mechanic asks one question at a time ("What's it doing?"), you answer, and the next question appears, ending with "See you Thursday morning."
3. **The stand wall** (source: its mechanism, shop capacity; the non-obvious one). The page is organized around the shop's repair stands over the week: a wall of hooks per day, where empty hooks are free drop-off spots and hanging bikes are taken ones. You hang your bike on a hook, then fill in what it needs.

**Choice: 1, the repair tag.** It fits the job best: the tag is literally the record of a booking at a bike shop, so the summary, the confirmation and the claim number all come from one object neighbors already know. It works as a plain single-page form (fast, accessible), with the tag as the live review.
**Runner-up: 3, the stand wall.** It makes capacity honest and visual, but it puts the calendar first, while the brief's people usually start from "my brakes squeal", not from a date, and it leans hard on availability data that is invented here.
Concept 2 was dropped because a one-question-at-a-time chat slows the people who already know what they want and hides the whole form at a glance.

### How the concept shows
- Composition: form column on the left, tag hanging on the right on a pegboard wall (sticky at wide widths). At narrow widths the tag moves below the form, directly above the button, so it reads as the review step.
- Typography: the shop's printed type for the page, a handwritten ballpoint face only for what is written on the tag.
- Color: pegboard grey wall, manila tag, ballpoint blue for both the action and the writing on the tag (your choices are "written in the same ink"), violet rubber-stamp ink used only for the claim number.
- Imagery: no stock photos. The tag, its reinforced hole, string and hook are drawn in CSS and inline SVG.
- Content: plain shop voice, sample prices labeled as sample, "Not sure? We'll look for free" as a first-class choice.
- Behavior: live writing on the tag; stamp and stub tear on success.

### Palette (light)
| Token | Value | Role and reason |
|---|---|---|
| `--wall` | #E3E8E5 with #CBD3CF holes | Page background, a painted pegboard wall where tools hang |
| `--paper` | #FBFCFA | Form surface, so working text sits on a calm plain sheet |
| `--ink` | #18222C | Text |
| `--muted` | #4C5964 | Secondary text (above 4.5:1 on paper and wall) |
| `--pen` | #2340A8 | Ballpoint blue: primary action, selected choices, tag writing |
| `--tag` | #E9D59C | Manila repair tag |
| `--stamp` | #6A2A8A | Rubber-stamp violet, only the claim number |
| `--error` | #A3201B | Errors, always with an icon and text |
| `--ok` | #1D6A3A | Success, always with text |
Not the cream plus serif plus terracotta reflex: the background is a cool grey wall, the warm color is confined to one object (the tag), and the accent is a ballpoint blue picked because the tag is written in pen.

### Type
- **Bricolage Grotesque 700** (OFL): headings and the shop name. Its slightly irregular, workshop-signage grotesque feels friendly without being rounded or cute.
- **Atkinson Hyperlegible 400 and 700** (OFL, Braille Institute): all working text, labels, buttons. Chosen for older and low-vision neighbors and for distinct numerals in prices, dates and phone numbers.
- **Shantell Sans 500** (OFL): handwriting on the tag only. Marker-like but very legible, so the handwritten summary stays readable.
- Scale: 15 / 17 (body) / 20 / 26 / clamp(32 to 48) for h1. Tabular figures for prices, dates and the hours table.
- Loading: all four files embedded as base64 woff2 in the page (no requests), about 104 KB of font data. `font-display: swap`. Fallback faces with metric overrides (`size-adjust`, `ascent-override`, `descent-override`) on local Arial, Arial Bold and Comic Sans MS, computed from measured advance widths so swap shifts are small. The tag's fallback is Comic Sans MS then the system sans, to keep the handwritten quality where possible.

### Layout
Concept in a sentence: a counter-side form with the shop's repair tag hanging next to it, filling in as you go.
Why not the obvious structure (hero image, service cards, a calendar widget, contact form): it splits one job into four sections and hides the cost and the next step.
```
1280
+----------------------------------------------------------+
| Larkin Street Bikes   Open today 9 to 6    (555) ...  [Dark] |
+----------------------------------------------------------+
| h1 Book a repair drop-off       |        o hook          |
| one line on how it works        |        |  string       |
| [1 What needs doing  (radios)]  |   +-----------+        |
| [2 Your bike (chips, notes)]    |   | REPAIR TAG|        |
| [3 Drop-off day (day grid)]     |   | job, bike |        |
| [4 Your details]                |   | in: day   |        |
|                                 |   |- - - - - -| stub   |
|                                 |   [Book drop-off]      |
+----------------------------------------------------------+
| How drop-off works (1 2 3)  | Hours | Address   sample note |
+----------------------------------------------------------+
360: header, h1, groups 1 to 4, tag, button, footer (single column)
```
Alignment: one content edge on the left for header, h1, groups and footer; the tag column shares the top edge of the form.

### Ambition
**Balanced.** The ambition field is blank. The only scale word is "small", and it describes the shop's size, not the stakes of the page (no "launch", "flagship", "showcase", nor "quiet" or "minimal"). "Friendly" is a personality word, which sets personality, not ambition. With no stakes signal, Balanced.

### Signature moment
The repair tag. Where it comes from: the manila tag every repair shop ties to a bike at intake. Response to use: each answer is inked onto the tag in handwriting as you choose it (a short left-to-right reveal); on booking, a violet claim number is stamped on and the stub tears away along the perforation as "your half". Reduced motion: answers appear immediately, the stamp fades in, the stub is shown already separated. Designed transitions for the main state changes: submit to success (stamp, stub, then the confirmation view crossfades in), error alert appears in place.

### Theme
Light and dark. Initial appearance follows the system preference; a header button switches it and the choice is saved in this browser (wrapped in try/catch; works without storage). Reason: neighbors often book in the evening on a phone with dark mode on, and nothing in the brief requires a single theme. Dark is designed on its own terms: the wall becomes a dim slate blue-grey shop at night (#1D252B, not near-black), paper becomes #252F37, the pen becomes a lighter blue for contrast, and the tag stays manila but slightly dimmed so it still reads as paper.

### Default check ("would I make this choice for another product?")
- Pegboard background: specific to a workshop. Kept.
- Ballpoint blue action: specific (same ink as the tag). Kept.
- Single-page form instead of a wizard: generic, but justified because people should see the whole job and the tag summary at once on a short form. Kept.
- Day grid for dates: generic. Changed from a month calendar to a short list of the next open days with morning and afternoon windows, because the shop books by window and capacity.
- Numbered groups 1 to 4: a real sequence of questions, so numbering carries information. Kept, as plain numerals, not "01".
- "How drop-off works" in three steps: a real sequence (drop off, we text a quote, pick up). Written as a short ordered list, not three icon cards.

### Tell scan of the plan
- Floor: none planned. Sample data is labeled; success is backed by a saved booking; every action has feedback.
- Reflex: pills for bike type (justified: they are real single-choice radios, short labels); the cream plus serif look avoided; no eyebrows, no gradient, no stats hero, no arrows on buttons, no middle-dot meta.
- Finish: curly quotes and ellipses, tabular numerals, balanced heading wrap, non-breaking spaces in times and prices.

## Assumptions
- Prototype only: no booking backend. Bookings are saved in this browser, and the page says so in the footer and on the confirmation.
- Shop identity, prices, hours, address, phone and availability are representative sample data.
- Shop is closed Mondays (guess); drop-off windows are morning 9 to 12 and afternoon 2 to 6 (guess).
- Locale formatting comes from the browser (`Intl.DateTimeFormat`), not hardcoded.
