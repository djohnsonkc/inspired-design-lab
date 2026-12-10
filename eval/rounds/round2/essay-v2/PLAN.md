# essay-v2 plan

Skill: inspired-design @ f196f553f03d66fae9e239b94a58239e0219ee4b
Brief (verbatim): "A quiet editorial reading page for a long-form essay."
Ambition: Balanced (the brief has no Ambition field, so the skill default applies). "Quiet" is read as the personality; Balanced sets how noticeable the one signature moment is.

## Brief, filled (guesses marked)
- Who: a reader who chose to read one long essay, on a phone in bed or a laptop at a desk (guess). Needs the text first, nothing competing with it.
- Single job: read the essay start to finish without friction.
- Real content: an original sample essay, "Other People's Margins" (about 1,400 words, five sections, six author's margin notes), written for this prototype and labeled as such. No invented quotes, statistics or bylines.
- States: margin notes shown or hidden (remembered), narrow-width notes as disclosures, light and dark, reduced motion, print.
- Must not become: a magazine homepage, a newsletter funnel, a page with share bars and pop-ups.
- Mode: Create. Policy: Creative freedom.

## Palette (from graphite on book paper)
| Role | Light | Dark | Why |
|---|---|---|---|
| Paper | #F3F3EF neutral grey-white | #17171A | Book paper, deliberately not cream |
| Ink | #1D1C1A | #DEDBD3 | Body text, high contrast for long reading |
| Graphite | #54524C | #A8A49B | Margin notes and the pencil underline; only "color" on the page |
| Rule | #C9C7BF | #3A3A3E | Section break marks only |
No accent hue. The essay is about pencil, so graphite is the identity.

## Type
- Sitka Text 20px / 1.62 for body (screen-tuned book face with optical sizes); Sitka Banner for the title; Sitka Subheading italic for the dek and section heads.
- Ink Free (fallback: cursive) for the margin notes only, because they are the author writing in their own margins in pencil. That is the subject, not decoration.
- Sitka Small for the few UI labels, so the page keeps one family plus the hand.

## Layout
Concept: a printed page with a working margin. The text column (about 64ch) sits left of center; a 15rem margin column to its right holds the pencil notes, each aligned to the passage it answers. Chosen over a centered single column because the essay is literally about margins.
```
 Other People's Margins
 dek, sample label, 9 min
 [Hide margin notes]
 ------------------------------   ------------
 body text .................      pencil note
 .... __underlined passage__ ..   (aligned)
 ------------------------------   ------------
```
Under 1100px the margin folds in: each annotated passage gets a small "note" button after it that opens the note below the paragraph.

## Signature moment
The pencil arrives. When an annotated passage first scrolls into view, a graphite underline draws under it, left to right (about 700ms), then the handwritten note fades in beside it. Hovering or focusing either one darkens the other, so the relationship stays visible. Source: the essay's own story of finding a pencil line on page 212. Reduced motion: underline and note are simply present; the hover link still works.

## Tell check
- Serif headline on a light page: justified (reading page), but no cream, no terracotta, no accent hue.
- Handwriting font: Reflex-adjacent; reason is the essay's subject. Limited to notes.
- No eyebrow labels, no middle-dot meta, no drop cap, no fade-up on every section, no sign-up block.
- Would I make this choice for another essay? The graphite margin, yes only for an essay about annotation; that is why it fits this one.
