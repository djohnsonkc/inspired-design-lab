# Shipments desk: plan

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no project, no design system). No inspiration references were given, so step 3 (study references) has nothing to inspect; the "Borrowing" note below is drawn from the subject's own world, not from any site.

Nobody was available to confirm the brief, so the filled brief below is my reading of the one-line request. Guesses are marked `(guess)`. I continued without confirmation as instructed.

## 1. Brief, filled from the request

Request (verbatim): "A dense analyst tool: a table of 200 shipments with filters, status and a detail panel."

**Who**
- Logistics or operations analysts at a shipper or forwarder (guess). They scan first for what is late or about to be late, then for which carrier or lane is causing it.
- Expert, repeat daily use, desktop at 1280 to 1920 wide, often in long sessions; occasional phone check from the floor or on a call (guess).
- They already know shipment IDs, carriers, Incoterms-style vocabulary. They expect a table, sorting and keyboard speed. Wrong expectation to overturn: that "In transit" means "fine". A shipment can be in transit and already late against its promise.
- Accessibility: WCAG 2.2 AA. Long sessions make a dark theme worth offering (guess).

**What**
- One surface: an app screen (the shipments desk). Single most important job: **find the shipments that will miss their promised delivery date and open one to see why.**
- Real content: none was supplied, so the 200 rows are **representative data**, generated deterministically and labeled as such in the UI. Real port and city names, real carrier types (ocean, air, road, rail); customers and carriers are invented names, not real companies.
- Flows: filter (search, lifecycle status, promise status, mode, carrier, flagged), sort any column, open a shipment's detail, move between shipments from the keyboard, flag a shipment for follow-up and undo it, copy a tracking ID.
- States: loading (skeleton rows), feed error with retry, empty feed, no results for the current filters, success feedback (flag, copy), long strings (customer names, references), missing values (no ETA yet, no weight), narrow width, reduced motion, dark theme.

**Why**
- Today analysts export a carrier report to a spreadsheet and sort by ETA by hand; the promised date lives in another system (guess). The tool's value is putting promise and reality on the same row.
- Must NOT become a KPI dashboard with four tiles and a line chart. The analyst's unit of work is the shipment, not the aggregate.

**Feel**
- Dense but calm, not cramped. Exact but not cold. Fast but not flashy.
- Unmistakable: every row shows its promise date against today on one shared time axis.
- Ambition: blank in the brief. The brief's own words "dense analyst tool" signal **Quiet** (see Ambition below).

**Acceptance criteria**
- At 1280, an analyst can see at least 18 rows with ID, customer, lane, mode, status, promise drift and ETA without scrolling sideways.
- From load, an analyst can show only late shipments in one click and open the worst one in one more click or two keystrokes.
- The detail panel opens beside the table at 1280 (table stays usable) and full screen at 360; Escape closes it and returns focus to the row.
- Filters, sort and the open shipment are reflected in the URL.
- All states listed above render real UI. Keyboard only works end to end. axe shows no violations. No horizontal page scroll at 320.

## 2. Design authority

Creative freedom. Visual language defined as semantic CSS custom properties (surface, ink, line, accent, late, risk, ontime, focus), used everywhere; no raw values in components.

## 3. Borrowing (from the subject, no references supplied)

- A bill of lading puts identifiers in a fixed, unambiguous face; codes are read aloud on calls, so 0/O and 1/l/I must never be confused.
- Carrier exception reports sort by what needs a phone call, not by ID.
- A departures board keeps one row per thing and changes only the row that changed; the board itself never rearranges for decoration.
- Dispatchers reason in days against a promise, not in absolute dates.

## 4. Plan

### Primary action and hierarchy
1. The promise filter ("Late", "At risk") and the table sorted by drift: what needs attention first.
2. The row itself: ID, customer, lane, status, drift in days, ETA.
3. The detail panel: why (event history), what (cargo, references), and one action (Flag for follow-up).
Secondary: mode, carrier, search, theme toggle.

### Flows and states
- Load: skeleton rows shaped like the table (only when the wait is longer than 250 ms) then rows. `?state=loading` holds it for capture.
- Error: `?state=error` shows the feed error in the table area with what happened, when, and a Retry button that reloads the data.
- Empty feed: `?state=empty` says no shipments are booked for this account in the window, with the action "Show the last 90 days" (widens the window, reloads).
- No results: filters match nothing; message names the active filters and offers "Clear filters".
- Detail: opens from row button or click; Up/Down (or J/K) move the selection; Escape closes; focus returns to the row.
- Flag: toggles locally, persists in localStorage when available, toast "Flagged SHP-... Undo" announced politely.
- Copy tracking ID: clipboard write with "Copied" or a failure message.

### Concept candidates (divergence)

**A. The promise line (chosen).** Organizing idea: every shipment is a promise, and the tool measures the gap between promise and reality. A shared time axis runs down the whole table (three weeks back, three weeks ahead of today); each row draws pickup, the promised date and the current ETA on it, with the gap between promise and ETA shaded by severity. A single vertical "today" line runs down every row, so lateness reads as shape before anyone reads a number. Default sort is by drift, worst first. Composition: a dense ledger with one graphic column. Type: condensed sans for density, mono only for IDs and references. Color: neutral surface; color is reserved for promise status (late, at risk, on time) and the one accent for selection and actions. Behavior: selecting a row draws the same line large in the detail panel with every event plotted on it.

**B. The lane matrix (runner-up).** Organizing idea: problems cluster by lane (origin to destination) and carrier, not by shipment. The top of the screen is an origin by destination grid whose cells show late counts; clicking a cell filters the table. Strong for root-cause work, but it puts an aggregate between the analyst and the shipment, costs a third of the viewport on 1280, and collapses badly at 360. Runner-up because it answers "why" well but makes the daily "which ones" slower.

**C. The departures board (not the first obvious metaphor).** Organizing idea: shipments as arrivals at a terminal, grouped by expected arrival day ("Arriving today", "Tomorrow", "This week"), with rows changing state in place like a station board. Readable and memorable, but grouping by day hides shipments that are late against an earlier promise, and the board metaphor invites pastiche (split-flap type, black and amber) that would cost legibility.

**Choice:** A. It keeps the familiar table (the right tool for comparing 200 items), adds the one piece of information the job is about (promise against reality) in a form that scans across rows, and survives at 360 as a compact per-row bar. B's lane insight is partly kept as a sortable lane column and the carrier filter.

### Visual language (Creative freedom)

**Palette** (light / dark), each with one role:
- Surface `#F6F7F5` / `#15181B`, raised surface `#FFFFFF` / `#1D2125`: a slightly grey-green paper, chosen for long sessions (less glare than pure white). Dark is a considered blue-grey, not tinted black, with lighter raised surfaces for depth.
- Ink `#1A1D1F` / `#E6E8E6`, secondary ink `#555D63` / `#A3ABB1` (both above 4.5:1 on their surfaces).
- Lines `#D9DDDA` / `#2E3439` for row rules; stronger `#8A9399` / `#69737B` for control boundaries (3:1).
- Accent "manifest blue" `#1F55B8` / `#8DB1F5`: selection, primary action, focus. Blue for interaction because analysts already read blue as "actionable" in their other tools; it never means a status.
- Late `#B3261E` / `#FF8A80`, At risk `#8A5A00` / `#F2C14E`, On time `#2F6B4F` / `#7FCDA4`. Always paired with a word and a shape (filled square late, triangle at risk, circle on time), never color alone.
- Why: a tool where color is information must spend color only on information. Everything else stays neutral.

**Type**
- IBM Plex Sans Condensed 400 and 600 (OFL), for all UI text. Reason: condensed widths fit 9 columns at 1280 at 14px without truncating lanes; its figures are tabular by default (verified: all digits 540 units), so drift, dates and weights line up; its industrial origin suits freight without costume.
- IBM Plex Mono 400 (OFL), for shipment IDs, tracking numbers and references only. Reason: these are read aloud and typed into carrier portals; the mono face separates 0/O and 1/l/I. Not used for labels or decoration.
- Scale (compact, separated by weight and color): 12 (axis ticks, captions), 13 (table body at narrow), 14 (table body, controls), 16 (panel section titles, 600), 20 (panel shipment ID heading), 22 (page title, 600). No display sizes; this is a tool.
- Loading: embedded as base64 woff2 in index.html (no network), latin subset, 3 files, about 54 KB raw (about 72 KB as base64). `font-display: swap`. Fallback faces with size-adjust and ascent overrides on local Arial Narrow then Arial / Helvetica / Liberation Sans, then system sans.

**Layout.** Concept: a ledger with one graphic column, and a panel that shares the screen rather than covering it. Why not the obvious (table plus modal drawer over it): the analyst compares the open shipment with its neighbours, so the table must stay visible and navigable while the panel is open.

```
1280, panel open
+----------------------------------------------------------------------------------+
| Shipments desk     as of 9 Dec 14:00 UTC   representative data        [theme]    |
| [search.............]  Promise: [All 200][Late 23][At risk 31][On time]          |
| Status: [All][Booked][In transit][At customs][Out for delivery][Delivered][Exc.] |
| Mode [v] Carrier [v] [ ] Flagged only                           23 of 200 shown  |
+----------------------------------------------+-----------------------------------+
| ID  Customer  Lane      Status  Promise line |  SHP-24-0193          [Flag] [x]  |
| ... ...       ...       ...     --|--o==>  +6 |  Late by 6 days                  |
| ... (sticky header, rows 32px)               |  [big promise line with events]   |
|                                              |  Events / Cargo / References      |
+----------------------------------------------+-----------------------------------+
360: header, search, "Filters (n)" disclosure, list rows (2 lines each, mini line), panel full screen.
```
Alignment: one left edge for header, filters and table; numbers right-aligned; the promise line column shares one axis across every row and the panel.

### Ambition: Quiet
The brief says "dense analyst tool": repeated expert use, where motion and spectacle cost time. Finish lives in states, type, the keyboard path and the promise line.

### Signature moment
The promise line: one shared axis down 200 rows with a continuous "today" rule, so late shipments read as a shape (shaded bars reaching right of their promise tick) before any number is read. From the subject's world: the promise date is the contract. Response to use: sorting by drift stacks the long red bars at the top; selecting a row draws its line large in the panel, with each tracking event as a tick and the gap labeled "6 days past promise". Reduced motion: there is no essential motion; the panel's 180 ms slide becomes an instant change.

### Theme
Light and dark. Initial appearance follows the system preference; a toggle in the header saves an explicit choice in localStorage (wrapped in try/catch, so the page works without storage) and offers "System" to return to following the OS. Reason: long analyst sessions in mixed lighting; dark is designed on its own terms (lighter raised surfaces, desaturated status colors re-checked for contrast).

## 5. Default check ("would I have made this choice for another product?")
- Blue accent: yes, a default. Kept, with the reason above (convention aids an expert tool), restricted to interaction only.
- Status pills: a Reflex tell ("pills everywhere"). Changed: lifecycle status is plain text with a small shape; only promise status gets color, and only in the drift cell and the line.
- Count chips on filters: justified, they are the filters, not decoration, and replace any KPI tiles.
- Condensed face: chosen for density from the brief, not habit.
- Mono: only for identifiers with a functional reason.
- Side panel: kept but made non-modal at wide widths (changed from my first instinct of a modal drawer).
- Tell scan of the plan: no gradients, no cards, no KPI tiles, no eyebrows, no middle-dot meta (the header uses separate labeled items), no "Submit" verbs (buttons say "Flag for follow-up", "Clear filters", "Retry loading shipments").

## Assumptions
- Data snapshot time fixed at 9 Dec 2026 14:00 UTC so renders are reproducible.
- Flag is stored locally; in production it would call an API. The UI says "Flagged (saved on this device)".
- No permission or offline state is modeled beyond the feed error; an analyst tool behind sign-in would need them.
