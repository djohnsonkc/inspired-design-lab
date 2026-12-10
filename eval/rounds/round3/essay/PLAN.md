# Plan: a quiet reading page for a long-form essay

Brief (verbatim): "A quiet editorial reading page for a long-form essay."

Nobody was available to confirm the brief, so the filled brief below is my reading of it. Guesses are marked `(guess)`. I recorded them and continued.

## 1. Brief, filled in (mode: Create)

- **Who:** one audience, a reader with 10 to 20 minutes, on a phone in transit or a laptop in the evening (guess). They scan first for title, author and how long it will take; after that they only want the text.
- **Surface:** one page. **Its single job:** let someone read the whole essay comfortably, and come back to it if they stop part way.
- **Real content:** no essay was supplied, so I used a real public-domain one rather than placeholder text: Robert Louis Stevenson, "Walking Tours" (1876), 3,149 words, taken verbatim from Project Gutenberg eBook #386 (1897 Chatto & Windus edition). The notes are short factual glosses written for this page and labeled as such.
- **States that matter:** first visit; return visit with a saved place; continuing from that place; clearing the saved place; reaching the end (place forgotten); browser storage blocked; note closed and open at narrow widths; light, dark and system theme; reduced motion; web fonts unavailable; 200% zoom. Loading, empty, error and no-results states do not apply: the page is static and self-contained, with no data requests.
- **Must not become:** a magazine template (hero image, share bar, newsletter box, related articles), or a reading "app" with toolbars. (guess)
- **Feel:** calm but not bland; bookish but not antique; helpful but not chatty.
- **Acceptance criteria:**
  - At 360 and 1280, the title, author and reading time are visible in the first viewport, and the essay starts in the first viewport at 1280.
  - Body measure about 60 to 75 characters at desktop widths; body text 18px or more.
  - A returning reader can resume at the paragraph where they stopped in one action, without hunting.
  - No horizontal scroll at 320; usable at 200% zoom; keyboard reachable with visible focus; axe clean in both themes.
  - No network requests from the finished page.

## 2. Design authority

Greenfield, no system: **Creative freedom**. The visual language is expressed as a few CSS custom properties (paper, ink, ink-2, rule, heather, heather-wash, serif, sans, measure, two motion durations).

## 3. References

None were given. I imported no outside direction. Borrowing note, from the subject itself and from well-made printed books in general:
- The margin is working space: time and glosses live beside the text, never inside it.
- Paragraphs, not headings, are the units of a classical essay; navigation should respect that and not invent sections.
- The reader's place is the most valuable state on a long page.
- Apparatus (source, notes, method) goes after the text, quietly and honestly.

## 4. Concept and divergence

Three concepts that differ in their organizing idea:

1. **The bound page** (the first, obvious metaphor). The essay as a book page: running head, folios, page-by-page reading with page turns. Calm and familiar.
2. **Milestones and a resting place** (from the essay's own subject, the walking tour). The page keeps your pace the way a road does: quiet posts in the margin say how far is left, and when you come back the page remembers where you sat down, the way Stevenson's walker stops at "a milestone on a hill". The essay itself is left alone in a single, generous column.
3. **The pencilled copy.** The reader's own annotated copy: select to underline, write in the margin, notes kept in the browser.

**Choice: 2, Milestones and a resting place.** It answers the two real problems of a long read (how much is left, and where was I) with almost no visible interface, so it stays quiet; and it comes from this essay's subject rather than from "a page of text" in general.

**Runner-up: 1, the bound page.** Its typographic calm is right and I kept its margins and colophon. I rejected pagination because it fights the web's native scrolling, find-in-page, text zoom and reflow at 200%, and it adds controls to a page that should have almost none.

Concept 3 was rejected because it turns reading into a tool with many new states (selection, editing, deleting, sync), which is the opposite of quiet.

**How the concept shows:**
- Composition: a symmetric frame with a single text column; the left margin holds the milestones, the right margin holds notes. At narrow widths the margins fold away: only the larger milestones remain (where the time left drops below 10 and 5 minutes), and notes open beneath their reference.
- Typography: an italic title (Alegreya's italic has the forward lean of a stride); upright serif for reading; a small humanist sans for everything that is the page talking rather than Stevenson.
- Color: stone paper, green-black ink, one heather accent used only for the resting place, note numbers, links, focus and the one primary action.
- Content: the essay is verbatim; the page's own words are few and plain.
- Behavior: the page saves the paragraph you are reading, offers to take you back on return, marks it "You stopped here", and forgets the place when you reach the end.

## 5. Visual language

**Palette** (light / dark), each with one role:
- paper `#f3f2ed` / `#1b1f21`: page. A grey stone, not cream, so it does not read as parchment pastiche.
- ink `#1d2220` / `#dcd9d1`: essay text. Dark text is slightly green; light text in dark mode is warm to cut glare for night reading.
- ink-2 `#545d58` / `#a4aaa5`: the page's own voice (meta, milestones, notes, colophon).
- rule `#c9cdc5` / `#3c4346`: the single rule above the colophon and the appearance control outline.
- heather `#74385f` / `#dcaacb`: the resting place, note numbers, links, focus, primary action. Heather because the essay's world is upland roads; one accent keeps one meaning.
- heather-wash `#ece3e6` / `#33282f`: background for the return-visit panel and opened notes.

**Type** (both openly licensed, SIL OFL, embedded in the file):
- Alegreya 400 roman: essay body, 18px narrow, 20px from 640px. Designed for long literary text; its calligraphic rhythm suits a Victorian essay without imitating Victorian printing.
- Alegreya 400 italic: title (44 to 76px, fluid), cited titles, Stevenson's own emphasis.
- Alegreya Sans 400 and 500: top bar, byline, milestones, note numbers, controls, colophon. Same designers, so proportions agree; clearly a different voice.
- Scale: title, colophon heading 24px, body 20, byline 18, meta and UI 16 to 15, milestones 14. Line height 1.62 for body, 1.0 for the title.
- Budget: 4 WOFF2 files, Latin subset, 93 KB total (about 125 KB as base64). Embedded, so text shows at once with no swap. Fallback faces with metric overrides (Georgia or Times New Roman for Alegreya, Arial for Alegreya Sans) keep the measure close if the embedded faces fail.

**Layout** (one sentence): a symmetric frame holding asymmetric content, the essay column in the middle and the margins doing quiet work. I chose it over the obvious single centered column because the margins give time and notes a place without interrupting the text.

```
1280                                                     
From Virginibus Puerisque (1881)          Appearance [Auto|Light|Dark]
                                                                    
             | Walking Tours (italic)          |                    
             | Robert Louis Stevenson          |                    
             | First printed 1876. 14 minutes. |                    
             | [return visit: Continue | Start]|                    
   14 min    | It must not be imagined ...     |                    
   to go     |                                 |                    
   13 min    | Now, to be properly enjoyed...1 | 1 Hazlitt ...      
   7 min     | Nor must I forget ...           | 4 Milton ...       
 You stopped |                                 |                    
 here ---    |                                 |                    
             | ------------------------------- |                    
             | About this text (colophon)      |                    

360
From Virginibus Puerisque (1881)
Appearance [Auto|Light|Dark]
Walking Tours
Robert Louis Stevenson / 14 minutes
It must not be imagined ...
Now, to be properly ...[1]  -> note opens beneath the reference
9 min to go   (only where the time left crosses 10 and 5)
```

Alignment: everything in the text column shares one left edge (title, byline, resume panel, paragraphs, colophon). Milestones align right toward that edge; notes align left from the opposite gutter.

## 6. Ambition, signature, theme

- **Ambition: Quiet**, inferred from the brief's own word "quiet". Finish lives in typography, measure, states and the margins.
- **Signature moment:** the resting place. On a return visit the page says where you stopped, quoting the sentence, and how long is left; "Continue from there" brings you to that paragraph, and a short heather stroke draws in the margin beside it with "You stopped here". It comes from the essay's bivouac at "a milestone on a hill". Reduced motion: the stroke and label appear at once and the scroll jumps instead of gliding.
- **Theme:** light and dark are both justified (long reading happens at night). The initial appearance follows the system setting ("Auto"). A three-way Appearance control (Auto, Light, Dark) overrides it; a chosen Light or Dark is saved in this browser and applied before first paint; choosing Auto removes the saved value so the system setting rules again.

## 7. Default check

"Would I have made this choice for a different product?"
- Serif body on off-white: yes for any essay, so it is justified by the job (sustained reading), but I moved the background from cream to grey stone and the accent away from terracotta to avoid the "warm cream, serif, clay accent" look.
- Centered column: justified by reading, and the margins make it particular.
- Reading time in the meta line: generic on its own; here it is the first milestone and the same numbers continue down the margin, so it belongs to the concept.
- Italic title: chosen for this essay (stride), whole title, not one word.
- Pill-shaped controls: a habit. Kept only for the two actual controls (Appearance, Continue) so they read as controls against an otherwise rule-free page.

Tell scan of the plan: no gradients, no cards, no eyebrow labels, no numbered markers on non-sequences (note numbers are real references), no icons, no middle-dot meta (the meta line is a sentence), no fade-up on scroll, no newsletter box. Newspaper pastiche avoided: one rule only, where it separates text from apparatus.

## 8. Assumptions

- No essay was supplied; a real public-domain essay stands in, and the page is built so another essay could be dropped into the same template.
- No publication brand was supplied; the page names only the essay's real source and invents no masthead.
- Reading speed of 230 words a minute for times.
- Only the paragraph is remembered, in this browser, under the key `walking-tours:place`; nothing is sent anywhere.
- The printed edition's opening capitals ("IT must") are set in ordinary case and the colophon says so; all other spelling and punctuation is Stevenson's.
