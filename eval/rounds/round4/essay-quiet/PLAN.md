# Plan: a quiet reading page for a long-form essay

Run unattended. Where the skill says to confirm or show directions first, I chose, and recorded the choice here.

## Brief (filled from the one-line request; guesses marked)

- **Brief, verbatim:** "A quiet editorial reading page for a long-form essay. Ambition: Quiet"
- **Who:** readers who chose to read one long essay, often across more than one sitting, on a phone or a laptop (guess). They need the text first, and nothing else competing with it.
- **What:** one surface, a single reading page. **Its single job:** let someone read the essay comfortably from start to finish, and pick up where they stopped.
- **Real content:** no essay was supplied, so I used a real, public-domain long-form essay rather than placeholder text: William Hazlitt, "On Going a Journey", from *Table-Talk*, taken from the Project Gutenberg eBook 3020 with its two editor's notes (about 4,200 words). Nothing on the page is invented; the reading time is computed from the word count (230 words a minute, rounded to 5 minutes) and labelled "about".
- **States that matter:** first visit; returning reader with a saved place; returned to the place; started over (success); finished the essay on an earlier visit; storage blocked (error: place cannot be kept); an editor's note open; dark appearance; reduced motion; web fonts unavailable; 320 to 1280 px widths; 200% text. Loading, empty and no-results do not apply: the whole essay ships inside the page.
- **Must not become:** a magazine template with share bars, sign-up blocks, progress bars, related articles or a hero image (guess, from "quiet").
- **Mode:** Create. **Policy:** Creative freedom (no project, no design system).
- **References:** none given. I studied none, so there is no Borrowing note to make; the subject's own world (the printed book, the walk, the inn) is the only source.

## Acceptance criteria

- At 360 and 1280 the title, author and first lines of the essay are visible without hunting; the body measure stays near 60 to 70 characters at desktop.
- A returning reader sees where they stopped and can return there in one action, or start over in one action.
- No network requests; fonts embedded; a fallback that keeps the page length and texture close.
- WCAG 2.2 AA: contrast, focus, keyboard, reflow at 320 px, 200% text, target size; reduced motion honoured.

## Three concepts (different organizing ideas, different sources)

1. **The pocket volume** (source: the subject's objects and materials, the printed octavo book). Running head, generous margins, a narrow text block, notes kept near the text like a printed page. The first obvious metaphor for an editorial reading page.
2. **The milestone road** (source: process over time, the essay is itself a walk). Reading position shown as distance along a road, milestones in the margin, "miles to the inn" in place of minutes left. Not the obvious metaphor for a reading page, but it leans on the essay's subject and would turn every reading page into a walking theme.
3. **The ribbon** (source: people and rituals, the reader's habit of putting a book down and coming back to it). A long essay is rarely read in one sitting; the page keeps your place like a silk ribbon marker, hangs the ribbon in the margin at the paragraph where you stopped, and says, quietly, where that was and how long is left.

**Chosen: 3, the ribbon.** It serves the brief's job directly (long-form reading across sittings), it is the system doing work the reader would otherwise do (remembering a scroll position in a 15,000 px page), and it is still and small, which fits Quiet. It borrows the book's typographic discipline from concept 1 for everything else.

**Runner-up: 1, the pocket volume.** It is the most faithful to "editorial", but on its own it is only a look: it adds nothing the reader could not get from a well-set article, and it drifts toward book pastiche. Concept 2 was set aside because a milestone metaphor shouts the essay's subject back at the reader and would make the page louder than the brief allows.

## Ambition

**Quiet**, stated in the brief ("Ambition: Quiet"), and consistent with the word "quiet" in its description. Not inferred from personality words. So finish lives in typography, states and detail. The signature moment is still and small: the ribbon, plus the one-line note of where you stopped.

## Signature moment

- **What:** a single green silk ribbon with a swallowtail end, hung in the left margin at the paragraph where you stopped, and a short note under the title on return: "You stopped about 44 per cent of the way through, in the passage beginning 'and letting the fumes...' About 10 minutes left." with "Return to my place" and "Start from the beginning".
- **From the subject's world:** the ribbon marker sewn into a book, and the ritual of setting a book down.
- **How it responds:** the place is saved as you read (the paragraph crossing a reading line 28% down the viewport, debounced). On return, "Return to my place" scrolls there, moves focus to that paragraph, and the ribbon drops into place (420 ms scale from the top). An unanswered return note never overwrites the old place unless you read past it.
- **Reduced motion:** the scroll jumps and the ribbon simply appears; the note, focus move and ribbon all remain.

## Palette (each with a role)

| Token | Light | Dark | Role |
|---|---|---|---|
| paper | #f4f5f1 | #151917 | page; a cool, faintly green-grey off-white, deliberately not warm cream |
| ink | #1b1f1d | #d9ddd6 | text; dark not black, light not white, to cut glare in long reading |
| ink-2 | #4b534e | #a3aba4 | running head, meta, notes' source line |
| rule | #c6ccc5 | #39413c | the one rule under the running head and above the colophon |
| ribbon | #2e5a3e | #6fa982 | the ribbon marker only |
| link | #2a5338 | #93c6a3 | note references and colophon link; the same green family as the ribbon so "things about your reading" share one colour |
| note-bg | #eaece6 | #1d2320 | open editor's note |

Why: green is the colour of a book's silk ribbon and of the Dee valley that "glittered green" in the essay; it is used in only three places so it stays meaningful. Avoids the cream, serif and terracotta default.

## Type

- **Newsreader** (Production Type, SIL OFL), one family: 400 roman for text and title, 400 italic for the byline, citations and quoted openings, 500 for the note label. Chosen because it was drawn for sustained screen reading with optical sizes, and its slightly old-style texture suits a 19th-century essay without costume. Title 2.55 to 4.25 rem, weight 400, tight tracking; body 21 px desktop and 19 px phone at 1.6 line height; verse 19 px, hanging indents; first line of the essay in small caps (book convention for an opening).
- **Loading:** the three woff2 files (latin subset, 22 to 25 KB each, about 70 KB, about 94 KB as base64) are embedded in the page; `font-display: swap`. Budget: 3 files, under 100 KB encoded.
- **Fallback:** metric-matched faces built on local Georgia (size-adjust 95.5%, italic 87.5%) and Times New Roman or Liberation Serif (104.3%), measured by rendering the first four paragraphs in each face and matching their width to Newsreader.

## Layout

One idea: a single book-width text block, and the margin belongs to the ribbon.

The obvious alternative, an article column with a sticky toolbar and progress bar, puts chrome next to the text; here the only chrome is a running head that scrolls away. Symmetric frame because the page has one focal point; text is left-aligned inside it.

```
 William Hazlitt, Table-Talk            Appearance  Auto Light Dark
 ----------------------------------------------------------------

 On Going
 a Journey
 William Hazlitt
 An essay from Table-Talk. About 20 minutes to read.

 | You stopped about 44 per cent ... About 10 minutes left.
   [Return to my place]  Start from the beginning

 ONE OF THE PLEASANTEST THINGS ... (text block, ~33.5rem)
     verse, indented
 |
 |<- ribbon in the margin at your place
   ...
 -----------------------------------------------------------
 End of the essay.  Source, font licence, where your place is kept.
```

Alignment: every element shares the text block's left edge; verse is the one deliberate indent; the ribbon is the one element outside it.

## Theme

Light and dark are both justified: long essays are read at night, and dark reduces glare there. Initial appearance follows the system (`prefers-color-scheme`). A small Auto / Light / Dark choice in the running head overrides it and is saved in this browser; a script in the head applies the saved choice before first paint. Dark is its own palette, not an inversion: lower-contrast ink and a lighter, less saturated ribbon green.

## Other decisions

- Gutenberg's double hyphens are set as spaced en dashes (a British convention for parenthetical dashes), so no em dashes appear; straight quotes are set as curly quotes. Both stated in the colophon.
- Editor's notes are inline disclosures: the note number is a button that opens the note right after its paragraph, with a "Close note" button; Escape closes and returns focus.
- `?storage=off` simulates a browser that blocks storage, for testing the error state.

## Default check ("would I have made this choice for a different product?")

- Centered single column: yes, common; kept because a single reading task has a single focal point. Text is left-aligned.
- Serif body: common for essays; kept, but the face was chosen for screen reading and changed from my habitual picks.
- Warm cream page: changed to a cool green-grey paper to avoid the cream, serif, terracotta default.
- Reading progress bar: removed as a default; "minutes left" appears only when it helps, on return.
- Small-caps opening line: kept, a book convention that marks the start of the text, used once.
- Hairline rules: two only, each separating chrome from text (head, colophon); not newspaper pastiche.

## Tell scan of the plan

Floor: none planned. Reflex: centered column (justified above); one serif family (deliberate scale and roles); no eyebrows, no pills, no cards, no arrows, no fade-up sections, no middle-dot meta. The ribbon is a margin object with a swallowtail, not a coloured left-border callout. Finish: curly quotes, ellipsis character, balanced title wrap, non-breaking spaces in "20 minutes" and "44 per cent".
