# PLAN: Hollis Ferm Architects, portfolio site

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no existing system). Ambition: **Showpiece** (stated in the brief). Run unattended, so guesses are marked `(guess)` and decisions are recorded here rather than confirmed.

## 1. Brief (filled from the request)

**Who**
- Prospective private clients (guess): want to see built work first, then whether the studio's sensibility matches theirs, then how to get in touch. Mostly on phones when a link is shared, on a laptop when comparing studios.
- Peers, press and award juries (guess): scan for the idea behind a project, the materials and the drawings, not marketing copy.
- They expect an architecture portfolio to be a grid of thumbnails. The site should overturn that: one house experienced in order, the way you would walk it.

**What**
- Surface: one marketing/portfolio page (`index.html`). One surface, one job.
- **Single most important job:** let a visitor walk through the studio's built work in the order a person moves through the house, then contact the studio.
- **Real content:** 15 supplied photographs, all of one contemporary house by one photographer (Max Vakhtbovych, Pexels License), 2018. The studio is fictional, so the studio name, project name, texts and the project index are representative and labeled as such in the footer. No invented awards, clients, press quotes or statistics.
- Constraint from the assets: there is photography for only **one** project. Showing these photos as several different projects would be dishonest, so the page is built around one featured house in depth; other work appears as a text-only index marked "not photographed for this site".
- States: theme (light / dark, system or saved), reduced motion, no-JS (everything readable, the walk still works as a static sequence), image loading (sized boxes, no shift), photo viewer open/closed, narrow (390) and wide (1280+).

**Why**
- Outcome: a visitor understands the studio's way of building (few materials, long views, light) within the first screen and the first project, and knows how to write to them.
- Must NOT become: a thumbnail grid, a template "agency" site, a dark gallery with neon, or a page that hides the photos behind effects.

**Feel**
- Precise but not cold; quiet but not empty; drawn, not decorated.
- Unmistakable thing: the plan drawing that follows you through the house.

**Acceptance criteria**
- A first-time visitor sees the studio name, what it does and a photograph of built work in the first screen at 390 and 1280.
- At 1280 the schematic plan stays in view while scrolling the walk and marks the current room; at 390 a compact plan bar does the same.
- Every station can be reached from the plan by keyboard (real links); every photograph opens full size in a modal that traps focus, closes with Escape and returns focus.
- No horizontal scroll at 320 and 390; text at 200% does not lose content.
- Contrast AA in both themes; visible focus; reduced motion removes the door entrance and the route drawing but keeps the plan updates.
- No network requests at runtime.

## 2. Design authority
Creative freedom. Tokens defined once as CSS custom properties on `:root`, redefined for dark.

## 3. References
None supplied. No external references used. Borrowing note: not applicable; the direction comes from the subject (architectural drawing conventions and the photographs themselves).

## 4. Plan

### How it works first
- Hierarchy on first screen: studio name (largest) > one-line statement of practice > the house photograph, opening like a door > nav (Work, Practice, Index, Contact) and theme switch.
- Flow: arrive > read the statement > scroll into "Lake House" facts > walk 8 stations with the plan > material details > practice text > index of other work > contact (mailto link, phone, address).
- Photo viewer: every station photo is a button that opens a native `<dialog>` with the full image and its caption.

### Divergence (three organizing ideas)
1. **The procession** (source: the subject's process over time / how a person moves through a building). The page is a walk: approach, hall, stair, kitchen, living room, terrace door, garden, water. A schematic plan, drawn for this site, stays beside the photographs and marks where you are; the route line draws itself as you go.
2. **The material ledger** (source: the subject's objects and materials). Sections organized by oak, concrete, stone, glass and water, each with a sampled color field and close crops.
3. **Every room has one view** (source: the studio's idea, not the obvious "house" metaphor). Each image is revealed through a window-shaped aperture; the page is a sequence of framed views ending at the water.

**Chosen: 1, The procession.** It fits the job (experience built work in order), uses all the photographs in a meaningful sequence, and gives the page a mechanism (the plan) that only an architecture studio would have. Runner-up: 3, whose framing idea survives in the hero entrance (two panels slide apart like a pocket door) and in the closing line about views. 2 was rejected because the photos are not consistent enough as close-ups to carry a whole page by material.

### Palette (and why)
| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#ebeae6` cool concrete | `#141516` night graphite | page ground; cool, not cream, to sit with concrete and stone |
| `--ink` | `#1c1d1f` | `#e4e2dc` | text, plan linework |
| `--ink-2` | `#55575a` | `#a3a39f` | secondary text, captions |
| `--rule` | `#b9b8b3` | `#3a3b3d` | hairlines inside the drawing only (decorative) |
| `--oak` | `#8a4b1f` | `#d99a62` | the one accent: current room on the plan, route line, links on hover. Sampled from the thermo-oak cladding. |
| `--water` | `#5a7480` | `#7f9aa6` | water hatch in the plan only |
Neutrals are near-grey, not tinted, because photography color accuracy matters. Exterior photos are desaturated 20% (interiors 6%) so the acid lawn and sky read as one set with the grey interiors.

### Type (and why)
One family, **Archivo** variable (OFL, self-hosted, one 93 KB woff2, `font-display: swap`), used across its **width** axis as the expressive device: architecture is about proportion, so the type stretches and compresses.
- Display: width 125, weight 800, tight tracking: studio name and section titles.
- Body: width 100, weight 400, 17-18px, line height 1.55, max 60ch.
- Annotation: width 62-75, weight 600, caps, +0.06em tracking: plan labels, station numbers, captions' metadata, in the manner of hand-lettered drawing notes (a reason from the subject, not decoration).
Fallback: `"Arial Narrow"`/Arial/Helvetica with system sans; display fallback stays heavy and tight.

### Layout
Concept: a drawing sheet. A left margin carries the drawing, the right field carries the photographs, as in an architect's presentation board.

```
1280                                             390
+------------------------------------------+     +------------------+
| HF   Work Practice Index Contact   [Dark]|     | HF        [Dark] |
| HOLLIS FERM ARCHITECTS (wide, full)      |     | HOLLIS           |
| statement            | small facts       |     | FERM             |
| [ facade photo, doors slide open       ] |     | statement        |
+------------------------------------------+     | [ facade photo ] |
| LAKE HOUSE  title  | dl facts | photo     |     +------------------+
+-------------+----------------------------+     | [mini plan|03 Stair] sticky
| sticky PLAN | 01 Approach  [photo 8col]  |     | 01 Approach      |
| route +     | 02 Hall [photo]  caption   |     | [photo]          |
| rooms       | 03 Stair [photo]+[detail]  |     | caption          |
|             | ...  08 Water's edge       |     | ...              |
+-------------+----------------------------+     +------------------+
| Details: large crop + two smaller, notes |
| Practice: text column + one quiet photo  |
| Index: table of other work (text only)   |
| Contact: large email line                |
```
Alignment: 12-column grid, 4 edges reused (page margin, column 5 start, column 9 start, right margin).

### Theme
Light (concrete) and dark (night graphite) offered. Dark is justified for viewing photographs in a dim room. Initial: the system preference; a saved choice in localStorage overrides it; the toggle is a real button with `aria-pressed`.

### Signature moment (Showpiece)
**The plan that follows you.** A schematic ground-floor plan (drawn in SVG for this site, labeled "schematic, not to scale") stays in view through the walk. As each station enters view, its room fills with oak tint, its number is circled, and the dashed route line draws from the previous station to this one. Plan stations are links, so the plan is also the table of contents. Comes from the subject: architects explain houses with plans. At 390 it becomes a sticky bar with a miniature plan and the station name.
Supporting entrance: the hero photo is revealed by two paper-colored panels sliding apart like a pocket door (transform only, 1.1s, once). Text is never hidden.
Reduced motion: no door panels, no line drawing (route jumps to the current station), plan highlight changes instantly.

### Default check ("would I have made this for another product?")
- Single family Archivo: changed from "a serif + sans pair" to one width-variable family, because width is the architectural idea. Kept.
- Cream background: rejected (Reflex). Cool concrete grey instead, from the subject.
- Dark theme: kept with a reason (viewing photographs), not as a default toggle.
- Numbered markers 01-08: the walk is a real sequence and the numbers match the plan. Kept.
- Condensed caps labels above headings: limited to station numbers and drawing notes; not above every heading.
- Fade-up on every section: not used. Only the plan and the door move.

### Tell scan of the plan
Floor: none planned. Reflex: numbered markers (justified: sequence), caps labels (justified: drawing annotation, used sparingly), single accent on neutral (justified: photo accuracy). Finish: curly quotes, non-breaking spaces in units, balanced headings, tabular figures in the index table.
