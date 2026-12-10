# PLAN: Brask & Holm, architects (fictional studio portfolio)

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no existing system). Ambition: **Showpiece** (stated in the brief).
Run unattended, so the brief below is filled from the request and the supplied assets; guesses are marked `(guess)`. The three directions were chosen without a confirmation round.

## 1. Brief (filled)

**Who**
- Prospective private clients (guess): want to see finished spaces first, then how the studio thinks, then how to get in touch.
- Peers, press, possible collaborators (guess): scan for the quality of the photography, the material sensibility and who the people are.
- Device: phone in spare moments and desktop at home; no time pressure. Accessibility: WCAG 2.2 AA.

**What**
- Surface: one-page portfolio site (single surface). Job: **let a visitor walk through the studio's house and then write to the studio.**
- Real content: 15 photographs of one contemporary private house (timber, stone, concrete, beside water), one photographer, one day of light (see `supplied/LICENSES.md`). The studio, its people, its email and the house's name are fictional and the page says so. No metrics, awards, clients or testimonials are invented. No measurements or dates are claimed for the house.
- States: first visit (entrance plays once), reduced motion, no JavaScript (all photos still open as links, all content visible), dark/light theme, lightbox open/closed, image loading (sized boxes, no shift), narrow phone (390 and 320).

**Why / must not become**
- Must not become a template grid of thumbnails with a hero slogan. Photography, type and spatial composition must carry it; UI chrome stays out of the way.

**Feel**: calm but not empty; precise but not technical; warm material but not rustic.

**Acceptance criteria**
- At 1280 and 390, the first screen shows the house and the studio name; within one scroll a visitor knows this is one house presented as a route.
- A visitor can follow the route and always know where in the house they are (plan dot on desktop, station bar on phones).
- Every photograph can be opened larger; the viewer closes with Escape, returns focus, and has keyboard prev/next.
- Contact (mailto) reachable from the nav and the end of the page.
- No network requests at runtime; font and images local. No horizontal scroll at 320.

## 2. Design authority
None exists. Tokens defined once on `:root` (color, type, space, motion) and reused.

## 3. References
None supplied. Borrowing note: drawn only from the subject itself (architectural drawing conventions: plans, north points, the route a visitor walks).

## 4. Concept

**Divergence (three organizing ideas)**
1. **The route (chosen).** Source: the visitor's ritual of arriving. The page is a walk from the road to the water: approach, hall, stair, kitchen, living room, terrace door, water's edge. A schematic ground plan stays beside the photographs and a marker walks the route as you scroll. This is how architects actually present a house (the promenade), and it turns the scroll into the spatial composition the brief asks for.
2. **Material index (runner-up).** Source: the objects and materials. Sections for timber, stone, concrete, ceramic; each a pairing of a wide view and a close detail. Strong, but it fragments the house; it survives as a smaller "Materials" section.
3. **One day of light.** Source: process over time. Photos ordered by sun angle, background tone shifting from morning to dusk. Not the obvious metaphor, but all 15 photos were taken on one sunny day so the light barely changes; the idea would be dishonest to the material.

Why the route wins: it fits the job (walk through, then write), uses the photographs in the order a person would experience them, and its mechanism (a plan with a moving position) comes straight from architectural drawing.

**How the concept shows**
- Composition: one long sequence with a sticky plan; pacing goes entrance (peak) > intro (pause) > route (steady, long) > full-bleed garden (pause) > materials (dense, asymmetric) > contact sheet (even field for browsing) > practice and contact (quiet).
- Typography: Archivo variable, using its **width axis** as the spatial idea: the studio name opens from condensed to expanded as the entrance aperture opens, like a door. Condensed widths for captions and plan labels, expanded for display.
- Color: taken from the materials: concrete (paper), graphite (ink), oak (the route only).
- Imagery: full photographs, never tinted or overlaid with text; crops only where they reinforce the subject.
- Behavior: scroll moves you through the plan; clicking any photo opens it large.

**Palette** (neutral greys so the photographs' color is not shifted; oak has one meaning: "where you are on the route")
| Token | Light | Dark | Role | Contrast on paper |
|---|---|---|---|---|
| --paper | #e8e8e5 | #131415 | page, concrete | |
| --ink | #17181a | #e8e7e3 | text, plan walls | 14.5 / 14.9 |
| --ink-2 | #4d4f52 | #a3a5a8 | captions, secondary | 6.7 / 7.5 |
| --line | #808286 | #6b6d71 | rules, plan hatch, UI borders | 3.1 / 3.6 |
| --oak | #8c4d22 | #d6955e | route line, position marker, active station | 5.4 / 7.3 |

**Type**: Archivo (OFL), one variable woff2 (wght 100-900, wdth 62-125), latin subset, 90 KB, self-hosted, `font-display: swap`, preloaded. Fallback: Arial/Helvetica/Liberation Sans/system-ui sans with size-adjust metric override. Roles: display (wdth 125, wght 300, clamp 3.2-11rem), section heads (wdth 100, wght 500), body (wdth 100, wght 400, 1.0625rem, 1.6), captions and plan labels (wdth 75, wght 500). Reason: a grotesque with a drawing-office plainness; the width axis does the brief's "spatial" work in type.

**Layout** (12-col, 1280 max content, 24px gutters at desktop, 16px at phone)
```
[Brask & Holm]            Route  Materials  Photographs  Practice  Contact  [Dark]
+-----------------------------------------------------------------------------+
|               hero photo (opens from a slit to full width)                  |
+-----------------------------------------------------------------------------+
 BRASK & HOLM  (wdth 62 -> 125)
 House at Long Water: statement (cols 1-7)       facts dl (cols 9-12)
 ROUTE
 | plan (sticky, cols 1-4)  | 01 Approach  [photo cols 5-12] caption           |
 |  oak dot walks the route | 02 Hall ...  (photos alternate wide / inset)     |
 [ full-bleed garden photograph, caption below ]
 MATERIALS  asymmetric pairs: wide view + close detail per material
 PHOTOGRAPHS  even contact sheet, all 15, opens viewer
 PRACTICE  two-column text   |  CONTACT  large mailto
 footer: fictional-studio note + photo credits and license
```
Phone (390): header wraps; entrance same; route stacks, plan replaced by a sticky station bar (number, name, 7-tick progress); materials stack; contact sheet 2 columns.

**Signature moment**: the route. A schematic ground plan (road, path, door, hall, stair, column, kitchen, living, terrace, water) with an oak line that draws itself along the route as you scroll and a marker that walks between stations; the active station name lights in oak; station names in the plan's list are links. Entrance: the hero photograph opens from a door-width slit to the full frame while the studio name widens from condensed to expanded (about 1.4 s, once).
Reduced motion: no entrance animation (photo and name shown at rest); the marker snaps to the current station instead of tracking scroll; the viewer opens without fade.

**Theme**: light and dark. Dark is justified for viewing photographs on a dark ground at night. Initial = system preference; the toggle saves an explicit choice in localStorage (wrapped in try/catch) and is applied before first paint.

**Default check** ("would I choose this for another product?")
- Grotesque sans for everything: would be a default; kept because the width axis carries the concept (entrance + condensed labels). Changed from a sans/serif pair.
- Oak accent: tied to the house's timber; restricted to one meaning.
- Numbered markers 01-07: allowed; the route is a real sequence.
- No tracked-out eyebrow labels above every heading; section heads are plain.
- Full-bleed hero photo: the photography is the work; justified by the brief.

**Tell scan of the plan**: no gradients, glass, cards, stat heroes, icon tiles, pills, fade-up-on-scroll, hover-scale cards, bounce. Warm-cream + serif + terracotta avoided (neutral concrete paper, grotesque, oak used only for position).
