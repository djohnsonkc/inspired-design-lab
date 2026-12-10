# Plan: Swapling landing page, direction C "Swap Cards"

Mode: **Create**. Design authority: **Creative freedom** (greenfield, no project or design system was given). Scale: new page, so every step applies.

## Brief (filled from the one-line request; guesses marked)

- **Who:** adults on a phone or laptop who keep houseplants and live in walkable neighborhoods (guess). They first want to know what it is, whether people near them use it, and whether it costs anything. Some will wrongly expect a plant shop or a resale marketplace, so the page has to show that swaps are card-for-card or free.
- **Product:** Swapling (name is a guess), an app for swapping cuttings, pups and whole plants with neighbors.
- **Surface:** one marketing landing page. **Its one job:** get a visitor to check whether their block is swapping yet (enter a ZIP).
- **Real content:** none was supplied. All plants, people, streets and counts are **sample data, labeled on the page**. The plant care and pet-toxicity facts are real general knowledge (pothos, monstera, snake plant, aloe and string of pearls are toxic to pets; spider plant, calathea, Boston fern and pilea are pet-safe).
- **States:** ZIP check idle, validation error, loading, not-available-yet (empty), success, connection failure with retry; binder filters with a no-results state; card detail dialog; swap demo before and after; light and dark themes; reduced motion; narrow phones.
- **Must not become:** a plant shop, a rare-plant flipping market, or a generic app landing page with three feature tiles.
- **Feel:** playful but not childish; bright but not neon; neighborly but not twee; informative but not a manual.
- **Acceptance criteria:**
  - A first-time visitor understands "swap plants with neighbors, free or card-for-card" within the first screen at 360 and 1280.
  - The ZIP check is reachable from the first screen and shows every state.
  - The swap demo works with mouse, touch and keyboard, and under reduced motion.
  - Card details open in a modal dialog that takes focus, closes with Escape and returns focus.
  - No horizontal scroll at 320. No axe violations. The page makes no network requests.
- **Assumptions:** US ZIP codes; the app is live only in some neighborhoods; there are no app store links yet (so no download buttons that would go nowhere); the page is a concept prototype and says so in the footer.

## Divergence

Three concepts are in DIRECTIONS.md: A "Stoop Box", B "One Cutting, Five Windowsills", C "Swap Cards". **Chosen: C.** The card metaphor is the product's data model and core action, so the playful layer explains rather than decorates. **Runner-up: B**, which has the strongest story but buries the action, is heavy on mobile and depends on scroll motion. A is the first obvious metaphor and drifts toward the cream-and-terracotta default.

## Concept

**"Every plant is a swap card."** A Swapling listing is a trading card. Its stats are the things you would ask before swapping: how much light, how thirsty, how fussy, whether it is pet-safe, and what the owner wants in return.

- **Composition:** a trade table (hero), a binder page with nine pockets (the browse section), then the steps and the ZIP check. Cards appear only where a card is the real object; the rest is open type on the page.
- **Typography:** a chunky slanted retro display face for card names and headlines, the way card-game logos look; a plain friendly sans for reading.
- **Color:** printed card stock with thick ink outlines and hard offset shadows; each card's art window is colored by light need.
- **Imagery:** flat inline SVG plants drawn for this page, one per species, all in the same outline weight.
- **Content:** card copy written like a real neighbor's listing ("Free, it hates my apartment").
- **Behavior:** cards are dealt, offered and swapped; the binder is filtered like sorting a stack.

## Primary action and hierarchy

1. Headline and one-line explanation.
2. **Check your block** (ZIP input in its own section, linked from a header button and the hero). This is the page's dominant action.
3. Trade table demo, which is the signature moment and a secondary, playful action.
4. Binder of sample cards with filters, then the details dialog.
5. How a swap works (a real four-step sequence, so the numbers are earned).
6. House rules, then a footer with the prototype note.

## Palette (roles)

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | #EEF2E4 pale leaf-tinted paper | #0F1F18 deep night-garden green | page |
| `--ink` | #17251C | #EAF0E1 | text, card outlines |
| `--ink-2` | #45554B | #B5C3B4 | secondary text |
| `--card` | #FFFFFF | #F4F6EE (cards stay printed stock) | card face |
| `--action` | #1D5A33 fern, white text | #A4DD86, ink text | the one primary action color |
| `--sun` | #FFC93C | #FFC93C | the swap: stamp, swap button, match note |
| `--light-bright` / `--light-indirect` / `--light-shade` | #F7C548 / #9BD28A / #79B9AE | same | card art windows, always shown with a word label |
| `--danger` | #A3261B | #FF9B8C | errors and "toxic to pets" |

Why: card stock and ink outlines come from printed trading cards. Light-need colors give the binder a reason to be colorful. The page background has a slight green tint so it reads as a plant product without falling back to cream.

## Type

- **Shrikhand** (OFL, one weight): card names, headlines, step numerals, the stamp. It is slanted, chunky and retro like old card logos, and too loud for body text, so it is used only at 22px and up.
- **Figtree Variable** (OFL, 400 to 800): body text, labels, stats and buttons. It is round and friendly with a clear "a" and "g", and it reads well at 16px.
- Scale: 16 / 18 / 22 / 30 / 44 / 72 (fluid via `clamp`). Tabular numerals for counts.
- **Loading:** both fonts are subset to Latin, base64-embedded as woff2 in `@font-face` with `font-display: swap`, and use metric-sane fallbacks (`Georgia`/`Arial Black` for display, system UI sans for body). No network requests.

## Layout

The page is a playground table: the hero is the table where two cards meet, and the binder page is where the deck is kept.

```
[Swapling]  How it works  Binder  Rules   [moon] [Check your block]
-------------------------------------------------------------------
Trade a cutting,            |   YOUR CARD   <=>   PRIYA'S CARD
meet a neighbor.            |   [<] 1 of 3 [>]    wants: a hoya
Swapling turns spare        |   "Priya asked for a hoya. Match!"
cuttings into swap cards... |        [ Swap these ]
[Check your block]          |
-------------------------------------------------------------------
On Alder Street this week (sample)   [Easy][Pet-safe][Free][Low light]
[card][card][card]
[card][card][card]   <- 9-pocket binder sheet, 2 cols at 360
[card][card][card]
-------------------------------------------------------------------
1 Snap it   2 Flip through   3 Offer   4 Meet on a stoop   (row; stacked at 360)
-------------------------------------------------------------------
Is your block swapping yet?   [ ZIP _____ ] [Check my block]
   -> loading / error / not yet + copy invite link / sample results
-------------------------------------------------------------------
House rules (two-column list)       footer: prototype note
```

Alignment: one 1160px content column with a 20px gutter, and everything left-aligned to it. The hero splits 5/7. At 360 the hero stacks with the headline first, then the table, and the table cards shrink while staying side by side.

## Ambition: Showpiece

The field was blank, so I inferred it from the brief's own words. "Playful" plus "consumer landing page" points to a persuasion surface where character is the job. The signature moment is the centerpiece: an orchestrated deal-in entrance on the trade table, and the interactive swap. The rest of the page is calmer so the moment stands out.

## Signature moment

**The swap.** It comes from the playground card trade. You flip through your three cards (Hoya, Jade, Tradescantia). The table notes when the plant you offer is the one Priya asked for. "Swap these" sends both cards along crossing arcs into each other's places, a "Swapped" stamp lands, and a pickup slip appears ("Saturday morning, Priya's stoop on Alder St, sample"). "Put them back" resets the table. Live region text announces each step.

- On load, the three cards are dealt onto the table once (about 700ms). This does not repeat and does not delay reading the headline.
- **Reduced motion:** no deal-in, and the cards change places instantly. The stamp and slip appear with a short opacity fade, so the feedback stays.

## Theme

Light and dark are both offered. Night browsing on phones is common for a consumer app, and the card-stock idea works in both: in dark the table goes deep green and the cards stay printed stock. The initial appearance follows the system `prefers-color-scheme`. A header toggle overrides it, and the choice is saved in `localStorage` (wrapped in try/catch, so it falls back to the system setting if storage is blocked).

## Default check ("would I make this choice for a different product?")

- Green primary button: a default for a plant app. Kept, but tied to the brief: it is the one action color, and the playful color goes to `--sun` and the light-need windows instead. I changed my first idea of green everywhere to green only for the main action.
- Card grid: normally a Reflex tell. Justified here because trading cards are the product object. The steps, rules and checker are deliberately not cards.
- Numbered steps: a real sequence.
- Hard offset shadows: from printed card stock, and used only on cards, the trade table and the swap button. They are not a blanket style.
- Serif or cream look: avoided.
- I dropped a hover tilt on cards (the "hover lift on every card" tell). Hover changes the outline and shadow offset instead.
- No eyebrows, no emoji, no arrows on buttons, no middle-dot meta, no bounce easing.
- Button verbs: "Check my block", "Swap these", "Put them back", "Copy invite link", "Clear filters".

## Tell scan of the plan

- Floor: nothing planned that would fail. Contrast is to be measured on the tints; every button is a real button, and every link points at a real anchor.
- Reflex: card grid, green action and offset shadows are each justified above.
- Finish: curly quotes, balanced headings, tabular numerals, non-breaking spaces in units, to be checked in the build.
