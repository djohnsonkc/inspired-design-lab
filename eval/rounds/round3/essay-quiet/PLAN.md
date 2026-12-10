# Plan: a quiet reading page for a long-form essay

Skill: inspired-design. Job size: new page, so every step. Mode: **Create**. Policy: **Creative freedom** (no project, no design system, nothing to inspect beyond the brief).

Nobody was available to confirm the brief, so the filled brief below is the confirmation step. Every `(guess)` is an assumption I made and kept.

## 1. Brief (filled from one line)

Verbatim: "A quiet editorial reading page for a long-form essay. Ambition: Quiet"

**Who**
- Readers who chose to read one long essay, start to finish, often in more than one sitting (guess). They need, first: the title and author, a comfortable text column, and no interruptions.
- Device: phone in the evening and laptop at a desk, both (guess). Time pressure: none; this is leisure reading.
- They may meet names and allusions a modern reader no longer knows (guess, true of any older essay).

**What**
- Surface: one reading page. **Single most important job: read the essay comfortably to the end.** Secondary: understand an allusion without leaving the page; keep passages worth returning to; pick up where you left off.
- **Real content:** the brief names no essay, so I used a real, public-domain one rather than lorem ipsum: Robert Louis Stevenson, "An Apology for Idlers" (first printed in The Cornhill Magazine, 1877; collected in Virginibus Puerisque, 1881). Text taken whole from Project Gutenberg eBook #386 (the 1897 Chatto & Windus edition), 3,691 words (as counted on the page), unabridged. (guess: any long essay will do; I chose one whose subject, unhurried attention, suits a quiet reading page.)
- Editorial notes in the margin are written for this page, are factual glosses only, and are labelled as this edition's, not Stevenson's.
- States that matter: first visit; return visit (resume); passage marked and unmarked; no marks yet (empty); marks cannot be saved (storage blocked or private mode); copy succeeded; copy blocked; marks erased with undo; note open and closed at narrow width; light and dark; reduced motion; web fonts unavailable.

**Why**
- Most reading pages for long text either hurry the reader (progress bars, minutes-left countdowns, share bars, newsletter boxes) or strip everything away and leave obscure references unexplained.
- Must NOT become: a blog template, a "content" page with a hero and sidebar widgets, a sepia antique pastiche, or anything that counts down at the reader.

**Feel**
- Unhurried but not empty. Scholarly but not stuffy. Bookish but not antique. Quiet but not anonymous.
- Ambition: **Quiet** (stated in the brief).

**Acceptance criteria**
- A first-time reader sees title, author and the first line of text without scrolling at 360 and at 1280.
- Body text lines run about 55 to 70 characters at desktop and no fewer than about 35 at 360.
- Every margin note can be reached by keyboard and touch at 360; at 1280 the notes sit beside their paragraph with nothing to click.
- A reader can mark a passage, see it marked, find it in "Your marks", go back to it, unmark it, copy all marks, erase all marks and undo.
- A returning reader is offered their place, by the words it starts with.
- Every state above renders real UI; storage and clipboard failures say what happened and what to do.
- WCAG 2.2 AA contrast in both themes, visible focus, 320 px reflow, reduced motion honored.
- No network requests; fonts embedded; fallback metric-matched and rendered with web fonts blocked.

## 2. Design authority

Greenfield, so Creative freedom. All values live as semantic custom properties (`--paper`, `--ink`, `--ink-quiet`, `--pencil`, `--link`, `--rule`, `--focus`) with one dark redefinition.

## 3. References

None given. Nothing was fetched or studied, so there is no "Borrowing" note. The only outside material is the essay text itself and the fonts.

## 4. Plan

### How it works first

- Hierarchy: essay text dominates everything. Title and author come next. Notes and marks are a margin layer that never competes with the column.
- Flows: read; open a note (narrow only); mark a passage; review marks at the end; copy or erase marks; resume on return; switch theme.

### Concept: "The reader's margin"

A printed essay where the margin belongs to the reader. The column carries Stevenson, untouched. The right margin carries the glosses a good annotated edition would give you; the left margin carries your own pencil. Nothing on the page measures you: no minutes left, no progress bar, because the essay is an argument against exactly that hurry.

- Composition: an asymmetric three-part block (pencil gutter, text column, notes margin) centred as a whole, with the text column as the heavy mass and both margins light.
- Typography: one humanist book face for everything, with its small-caps companion for the few labels; old-style figures in running text.
- Color: ink and paper, plus graphite for the reader's marks. Color carries almost nothing; that is the point.
- Imagery: none, except the pencil strokes the reader makes.
- Content: Stevenson's text unabridged, his italics and his punctuation kept (including his own em dashes, which are the only ones on the page); the Johnson and Bunyan-style dialogues set as dialogue.
- Behavior: marks draw like a pencil line; notes open in place at narrow widths; resume offers the opening words of where you were.

### Divergence: three concepts

1. **The reader's margin** (chosen, above). Familiar from good printed editions, but rarely done on screen with the reader's own marks in it.
2. **Commonplace Lane** (runner-up, the non-obvious one). Take the essay's own image: the idler's by-road "called Commonplace Lane" that "leads to the Belvedere of Commonsense". The page is an unhurried walk: the margin shows an itinerary of what the essay passes (Diogenes, Johnson at Oxford, the burn under the lilacs, the Belvedere), and "rest here" points replace bookmarks.
3. **The Cornhill page.** Re-set the essay as the 1877 magazine page: two columns, running heads, folios, printer's ornaments.

**Choice: The reader's margin.** It serves the actual job: the most likely friction in this essay is allusion (Macaulay, Emphyteusis, the Circumlocution Office) and the most likely wish is to keep a line. The margin answers both without adding chrome to the column.

**Runner-up: Commonplace Lane.** It is the most original and is drawn straight from the text, but the itinerary is mostly decoration: it tells the reader what they are about to read rather than helping them read it, and it adds a second visual system next to the column. I kept its best idea: the page never counts down at the reader.

**Rejected: The Cornhill page.** Period pastiche (a named Reflex tell), two columns fight screen scrolling, and it cannot reflow at 320 px without becoming a different design.

### Palette (light, the default)

| Token | Value | Role and reason |
|---|---|---|
| `--paper` | `#F2F3EE` | Page. A faint grey-green cast, from the essay's lanes and meadows, chosen instead of the reflex warm cream. |
| `--ink` | `#1E2320` | Text. Green-black, softer than pure black for long reading. |
| `--ink-quiet` | `#535B55` | Notes, labels, byline. About 6.4:1 on paper. |
| `--pencil` | `#62676B` | The reader's marks and their controls. Graphite, the only "accent", over 3:1 as a graphic. |
| `--link` | `#2C5A37` | Links and focus ring. A hedgerow green, used only where something is interactive. |
| `--rule` | `#C9CDC4` | Two short rules: under the header and above "Your marks". Decorative. |

Dark ("evening"): `--paper #1F2522`, `--ink #DCDED6`, `--ink-quiet #A6ADA6`, `--pencil #A9AEB2`, `--link #9FC9A8`, `--rule #3A423D`. This is a deliberate deep slate-green, not a tinted near-black: it keeps the light theme's green cast, stays low glare for reading in bed, and avoids pure white text, which smears on dark backgrounds at book sizes.

### Type

- **Alegreya** (Juan Pablo del Peral, Huerta Tipográfica, SIL OFL 1.1), variable roman and italic, latin subset. Designed for literature: a calligraphic rhythm that holds up over thousands of words, a real italic for Stevenson's emphasis and the epigraph, and old-style figures by default. Chosen for this essay, not as a house face. Body 18 px at 360 rising to 21 px at desktop, line height 1.6, because its x-height is small (0.452 em).
- **Alegreya SC** 500, latin, for the few labels (collection name, "mark", "Your marks", theme button) and the opening words "Just now". Light tracking only (0.04 em), and never as an eyebrow above every heading.
- Scale: title 2.5 rem at 360 to 3.75 rem at 1280 (weight 400, tracking -0.01 em); body 1; notes 0.86; labels 0.9. Few, widely spaced steps.
- Loading: three files (roman and italic variable, SC 500) embedded as base64 woff2 in the HTML (about 119 KB of font data, about 160 KB as base64; the whole page is 243 KB), `font-display: swap`, so text shows at once in the fallback.
- Fallback: `Alegreya` then a metric-adjusted local Georgia (Windows, macOS), a metric-adjusted local Times New Roman, then a metric-adjusted Noto Serif (Android, many Linux), then `serif`. `size-adjust` and ascent/descent overrides are measured from real text (see GATE.md).

### Layout

One sentence: a book page whose margins are working space, with the text column as the only heavy thing. Why not the obvious structure (centred single column, notes as footnotes at the bottom): footnotes make you leave your place to learn who Northcote was; the margin lets you glance.

```
1280
            [skip link]                                        [Dark page]
     pencil   ┌──── text column, 34em ────┐    ┌── notes, 15em ──┐
     gutter   VIRGINIBUS PUERISQUE (sc)
              An Apology for Idlers
              Robert Louis Stevenson
              first printed ... 3,691 words
              [ welcome back: you left off at "Extreme busyness..." ]
              epigraph, italic
     mark  |  JUST NOW, when every one ...          1 lèse-respectability ...
           |  ...                                   2 Diogenes ...
     mark     But though this is one ...            3 sent to Coventry ...
              ...
              ─── Your marks ──────────
              list | empty | storage note;  Copy · Erase · Undo
              colophon: source, licence, fonts

360
  [skip]                         [Dark page]
  VIRGINIBUS PUERISQUE
  An Apology / for Idlers
  Stevenson ...
  | text, notes open inline under their numeral
  |                                  [mark]
```

Alignment: the header, column, "Your marks" and colophon share one left edge. The notes share one left edge. The mark controls share one edge in the gutter. Three edges in all.

### Ambition: Quiet (from the brief)

Finish lives in typography, states and detail. The signature moment is a small response to use, not a spectacle.

### Signature moment: the pencil

Press "mark" beside a passage and a graphite line draws itself down the margin beside it, slightly unsteady, as a pencil would, over about half a second, with a fine grain. It comes from the reader's world (marking a book you love) and from the essay's (an idler noting "what is commonly done"). It is stable: the same passage always gets the same stroke. Reduced motion: the line appears at once, no drawing.

### Theme

Light and dark are both justified: this is long reading, and evening reading on a phone is likely. Initial appearance follows the system setting. The "Dark page" button overrides it and the choice is saved in this browser; choosing the same as the system clears the override so the page follows the system again.

### Default check ("would I make this choice for a different product?")

- Serif body on light paper: yes, I would for most essays, so I justified it: long reading, and a face picked for literature. Changed the reflex cream to a grey-green from the text, and gave the accent role to graphite, not terracotta.
- Margin notes: a known pattern; justified by the essay's density of allusion.
- Reading-time badge and progress bar: I would add these anywhere, which is why they are gone. The essay argues against them.
- Small caps labels: kept to five places, not every heading.
- Centred everything: no; the block is centred, its contents are left-aligned on one edge.

### Tell scan of the plan

- Floor: none planned. Overlays: none modal; notes are disclosures. Storage and clipboard failures have real messages.
- Reflex: serif plus off-white (reason above); hairline rules (two only, each separating a different kind of content); small caps labels (rationed). No cards, pills, gradients, stats, arrows on links, middle-dot meta, numbered markers on non-sequences (the note numerals are a real sequence of references).
- Finish: curly quotes kept from the source; real ellipsis; balanced heading wrap; non-breaking spaces in "3,691 words".
