# Plan: booking page for a neighborhood bike repair shop

Brief (verbatim): "A friendly booking page for a small neighborhood bike repair shop."

Run unattended. Where the skill says to confirm or show the three directions first, I chose and recorded the choice here instead.

## 1. Brief (filled from the request; guesses marked)

**Who**
- Neighbors who ride: commuters with a flat or squeaky brakes, weekend riders wanting a tune-up, parents with a kid's bike. They need first: "can I bring my bike in, when, and roughly what will it cost?" (guess)
- Mostly on a phone, often in the evening after the problem shows up; little time pressure but low patience for forms. (guess)
- Some are not bike-literate: they know the symptom ("it clicks when I pedal"), not the service name. (guess)
- Accessibility: WCAG 2.2 AA. Older riders in the neighborhood make large, legible type worth more than usual. (guess)

**What**
- Surface: one booking page (single surface). Its one job: **book a drop-off spot for your bike**.
- Real content: there is no real shop data in the brief. All shop details (name "Larkin Street Bike Repair", address, 555-01xx phone number, hours, prices, turnaround times, availability) are representative and labeled on the page as sample details. No reviews, ratings, customer counts or logos.
- Flow: choose work, describe bike, pick a drop-off day and window, leave contact details, book, then see confirmation with claim number, add-to-calendar, change or cancel.
- States: availability loading, availability error with retry, no openings this week (empty), validation errors, submitting, submit failure, success, returning visit with an existing booking, cancel confirmation dialog, long names and long bike descriptions, 320 px reflow, reduced motion, dark theme.

**Why**
- Today people phone during shop hours or just turn up and wait. The page lets them book in the evening and know what happens next. (guess)
- Must NOT become: a generic SaaS-style scheduler, a marketing landing page with a big hero, or a "cute bike" theme with gear icons everywhere.

**Feel**
- Friendly but not cutesy; handmade but not messy; plain-spoken but not curt.
- Ambition: see section 4.

**How**
- Mode: Create. Deliverable: one self-contained clickable prototype, `index.html`, no network requests.
- Honesty constraint: there is no backend. Bookings are saved in this browser (localStorage) and the page says so in plain words. Nothing claims the shop received it.

**Acceptance criteria**
- A first-time visitor on a 360 px phone can book a drop-off within about a minute without reading instructions.
- Price estimate and "ready by" date are visible before booking.
- A returning visitor sees their booking and can add it to a calendar, change it or cancel it.
- Every async step shows pending, failure with a way forward, and result.
- Keyboard-only booking works; axe shows no violations; no horizontal scroll at 320 px.

## 2. Design authority

Greenfield, no project or design system: **Creative freedom**, expressed as CSS custom-property tokens.

## 3. References

None given. Nothing studied, nothing borrowed. Borrowing note: not applicable.

## 4. Plan

**Primary action and hierarchy.** One dominant action: "Book drop-off". The order of importance: what the bike needs and the price, then when, then who you are. Shop facts (hours, phone, address) are secondary but always reachable, because some people will rather call.

**Flow and states.** Four numbered fieldsets (it is a real sequence): 1 What needs doing, 2 Your bike, 3 Drop-off, 4 How we reach you. Availability is fetched (simulated) when the page opens: skeleton, then days; error shows retry and phone number; a full week shows "Next week" and the phone number. Submit: inline errors, error summary, first error focused; then "Booking..." pending; failure says nothing was booked and offers retry; success stamps the tag. `?state=` query values force the error, full, submit-fail states for testing.

### Three concepts (different organizing ideas, different sources)

1. **The repair tag** (source: the subject's objects and materials). Every shop ties a paper tag to the handlebars of a bike in for work: name, bike, job, date, a claim stub you keep. The booking page is that tag being filled in. As you choose, the tag writes itself in the mechanic's marker; booking stamps it and tears off your stub with a claim number.
2. **Tell us what it's doing** (source: the people and the counter ritual). At the counter the mechanic asks "what's it doing?", not "which service package?". The page leads with symptoms in plain words (clicks when I pedal, brakes squeal, flat again) and translates them into the job and price, like a conversation.
3. **The bench week** (source: the process over time and the shop's real constraint). A small shop has a few work stands and a fixed week. The page is the shop's pegboard schedule: you hang your bike on a free hook in the week, seeing how full each day is and when it will be done.

Not the first obvious metaphor: the obvious one is gears, chains and a chainring progress bar; none of the three uses it. Concept 1 is the least expected and still fits the task directly.

**Choice: 1, the repair tag.** It gives the form a live summary that is also the confirmation and the claim receipt, so the identity and the task are the same object. It works at every width (the tag becomes the review before the book button on phones).

**Runner-up: 2, symptom-first.** Very friendly and helps non-experts, but leading with a conversation slows the many people who already know "I need a tune-up". I folded its best part into concept 1: each job is described by what you'd notice ("Brakes squeal or feel soft"), and there is a "Not sure, have a look" option with a free quote.

Concept 3 lost because a schedule board puts the shop's capacity before the rider's problem; its honest "spots left" counts are kept in the day picker.

**How the concept shows**
- Composition: form on the left, the tag hanging from a hook on the right at desktop, slightly turned; on phones it moves to the end as the review before booking.
- Typography: printed tag labels and all form text in Atkinson Hyperlegible; everything "written by hand" on the tag, plus the one headline, in Shantell Sans, a marker-like face.
- Color: manila tag paper, grease-black ink, workshop-enamel green for actions, rubber-stamp blue only for "booked".
- Imagery: no stock photos; the tag itself (CSS and inline SVG: eyelet, string, perforated stub) is the only picture.
- Content: plain shop voice, "We'll call before doing anything that costs more than the quote."
- Behavior: values write onto the tag as you choose; booking stamps it.

### Palette (light)
| Token | Value | Role |
|---|---|---|
| --bg | #F3F5F2 | page, a cool shop-wall off-white (deliberately not cream) |
| --surface | #FFFFFF | inputs and option rows |
| --ink | #1C2220 | text, the tag's marker ink |
| --muted | #535B57 | secondary text |
| --line | #8A938E | input and option borders (3:1 on surfaces) |
| --enamel | #1E6A4E | primary action, selected options, focus (frame-paint green) |
| --tag | #EAD9A3 | the tag paper only |
| --stamp | #2747A6 | "booked" stamp and claim number only |
| --danger | #A4231B | errors, always with an icon and text |

Why: the green and manila come from the shop (bench vise paint, repair tags), the blue from the rubber stamp. The tag is the one warm object on a cool page so it is the focal point.

Dark: a night-shop palette defined on its own terms (bg #121816, surface #1B2320, ink #E5EBE7, enamel #5FC496 with dark text on buttons). The tag stays paper (slightly dimmed manila) because it is a physical object.

### Type
- **Atkinson Hyperlegible** 400 and 700 (OFL): all UI and body text. Chosen for its distinct letterforms, which helps the older and less technical riders this shop serves; it reads friendly without being cute. Body 17 px.
- **Shantell Sans** 600 (OFL): the hand-written marker values on the tag, the headline and the stamp. A marker face with real text behavior, rationed to the tag and one headline.
- Scale: 15 / 17 / 20 / 26 / clamp(34-52) for the headline.
- Loading: three latin-subset woff2 files embedded as base64 in the page (about 81 KB raw), `font-display: swap`. Fallbacks: Atkinson falls back to Verdana/Arial-based face with size-adjust; Shantell falls back to "Segoe Print", "Comic Sans MS", then a casual system face, keeping the hand-written quality. Checked with the nofonts render.

### Layout
Concept: a counter where you fill in the tag. Asymmetric two columns because the form is long and the tag is a short, persistent object; the tag column sticks.

```
1280                                              360
+------------------------------------------+     +--------------+
| Larkin St Bike Repair  hours  phone  [D] |     | shop  [D]    |
+------------------------------------------+     | Headline     |
| Headline (marker)        |               |     | facts        |
| facts line               |   o  string   |     | 1 work       |
| 1 What needs doing       |  [REPAIR TAG] |     | 2 bike       |
| 2 Your bike              |  name / bike  |     | 3 drop-off   |
| 3 Drop-off  [days][win]  |  work / when  |     | 4 contact    |
| 4 How we reach you       |  est / ready  |     | [TAG review] |
| [Book drop-off]          |  - - stub - - |     | [Book]       |
+------------------------------------------+     +--------------+
```
Alignment: one left content edge for header, headline and form; the tag column shares the header's right edge.

### Ambition
Brief has no stakes or scale words about the page (no "quiet", "launch", "flagship"). "Friendly" is personality, and "small neighborhood" describes the business, not the page's stakes, so neither sets ambition. **Balanced.**

### Signature moment
The tag stamp. When the booking succeeds, a blue "BOOKED" rubber stamp presses onto the tag (scale down and settle, 260 ms), and the claim stub along the perforation drops slightly away showing your claim number. Before that, each value writes onto the tag with a short left-to-right reveal as you choose it. Source: the real repair tag. Reduced motion: stamp and stub appear in their final positions instantly with a crossfade; handwriting appears without the reveal.

### Theme
Light and dark both justified: people book in the evening on phones, often in dark mode. Initial appearance follows the system preference; a header toggle overrides it and the choice is saved in localStorage (wrapped in try/catch).

### Default check ("would I make this choice for another product?")
- Two-column form with summary sidebar: common for checkouts. Kept, because here the sidebar is the tag, the concept itself, not a generic summary card.
- Atkinson Hyperlegible: chosen for this audience's legibility needs, not habit.
- Option rows as bordered boxes: they are the selectable controls, not decorative cards.
- Warm cream + serif + terracotta reflex: avoided; page is cool, the only warm color is the tag object, and there is no serif.
- Numbered steps: justified, it is a real sequence.
- Tracked caps labels: only on the tag's printed fields, where real tags use them; nowhere else.

### Tell scan of the plan
No gradients, no glow, no stats hero, no three-icon feature grid, no testimonials, no emoji, no "Get started" buttons ("Book drop-off", "Add to calendar", "Cancel booking"), no scroll-triggered fade-ins, no bounce easing, no `transition: all`.

## Assumptions
- Shop details, prices, turnaround and availability are representative and labeled as sample data on the page.
- Drop-off is by window (morning 8 to 10, evening 4 to 6), not exact minute appointments, because small shops take bikes in on a bench queue.
- Open Tuesday to Saturday.
- No backend: bookings save in this browser only, stated on the page.

## Suggestions beyond the deliverable
- Real availability API and SMS confirmations.
- A symptom helper ("what's it doing?") as an optional path, from the runner-up.
