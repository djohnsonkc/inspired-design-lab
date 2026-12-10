# Round 6 summary: Advanced Creative Expression

Groups:
- A: no skill.
- B: commit `8265a708dd1790b09acc40772b2365ab01624784` (main).
- C: commit `83679b8040c8ae64d0c43b9ec52ad0145852435f` (candidate, local only).

B and C were each cloned fresh from the local repo into a temp folder and checked out at their commit. Each agent got only the `skills/inspired-design` path.

What C adds over B:
- Two new references, `motion-and-interaction.md` and `art-direction-and-assets.md`.
- A first-screen rule: "for a story, the idea lands before the first scroll".
- Motion and asset strategy decided together with the concept.
- A Showpiece guard: cinematic only when subject and audience support it.
- Gate and tell checks for motion, imagery legibility and asset licensing.

## Method

**Assets.** One agent downloaded the assets first. They are in `assets/<brief>/LICENSES.md`.
- launch: 10 Pexels photos of one matte white pair, all from one shoot. There is also one Pexels clip, an abstract wave mood piece, not the product. The pair reads more on-ear than large over-ear.
- studio: 15 Pexels photos of one house by one photographer.
- exhibition: 18 public-domain maps from Wikimedia Commons, c. 700 to 1800.

**Builds.**
- All 18 ran at the same time, each as a fresh unattended general-purpose subagent on the same model with the same tools.
- Each worked in an opaque `job01` to `job18` folder, randomly mapped to builds.
- Each was copied to `round6/<brief>-<group>/` after it finished. The build folders omit their copy of the supplied assets; no page loads from it at runtime.

**Evaluation.** The scripts are in `eval-tools/`; outputs are in `eval/<build>/`.
- Every page was served from a local server. Videos and frame strips were recorded at 1280 and at 390, and again at 1280 with reduced motion.
- Each recording covers page load, a slow scroll from top to bottom, then up to 7 main controls.
- Metrics were taken at 1280 and 390 with 4x CPU throttling: LCP, CLS, long tasks during scroll, transfer size, axe (WCAG 2.2 A/AA), Tab-key reachability, and contrast of text over images, video, canvas or background images.
- The operations task was done per console. Screenshots of each step are in `eval/operations-*/task-*.png`.

**Isolation was not perfect. Read the results with these caveats:**
- The build agents shared one session scratchpad.
  - launch-supplied A overwrote its screenshot script with launch-none B's and once rendered launch-none B's page.
  - launch-none A once ran exhibition A's screenshot script, which may have regenerated exhibition A's screenshots.
  - 16 early screenshots of launch-none C were written into studio A's folder. They are moved to `_misplaced/`.
  - The job map sat in the same scratchpad for about 30 minutes before I moved it.
- I found no sign that any build copied another's design. The B/C concept matches are explained by the shared skill text (see 7), and A reached some of the same ideas with no skill.
- VS Code crashed mid-evaluation, and two evaluation runs overlapped for 25 minutes. Every metric for the affected builds was re-measured alone afterwards. The videos from that window are complete.

**Measurement limits.**
- Headless Chromium renders WebGL in software, so launch-none A's long-task numbers are inflated in absolute terms.
- The text-over-imagery check flags any text whose 10th-percentile contrast against the pixels behind it falls below AA. Some flags are deliberate decorative fades, such as noise words being "turned down". Real failures are named per build below.

## Usage

All 18 builds ran at once, so durations include waiting on shared resources. Tokens and tool calls are the better measure.

| Build | A tokens / calls / min | B tokens / calls / min | C tokens / calls / min |
|---|---|---|---|
| launch-supplied | 137,264 / 29 / 17.5 | 173,378 / 68 / 22.9 | 142,165 / 42 / 10.7 |
| launch-none | 116,688 / 23 / 23.1 | 154,508 / 51 / 24.5 | 185,713 / 64 / 24.7 |
| studio | 115,041 / 30 / 13.0 | 159,926 / 46 / 19.0 | 149,352 / 42 / 21.6 |
| platform | 112,496 / 18 / 9.2 | 187,586 / 60 / 25.2 | 154,824 / 38 / 14.0 |
| exhibition | 189,410 / 58 / 21.6 | 245,945 / 95 / 45.0 | 293,330 / 111 / 36.6 |
| operations | 111,016 / 22 / 15.1 | 199,201 / 48 / 20.8 | 171,598 / 47 / 16.5 |
| **Total** | **781,915** | **1,120,544** | **1,096,982** |

The asset agent used 162,532 tokens, 101 tool calls and 21.2 min.

## Measurements

LCP, CLS and long tasks were measured with 4x CPU throttling. Every build had 0 console errors, 0 external requests at runtime and no horizontal overflow at 390, and every control was reachable with Tab. The full table is `eval/metrics-table.md`.

| Build | KB first view / after scroll | LCP ms 1280 / 390 | CLS 1280 | Long tasks in scroll 1280 | axe rules (nodes) 1280 | Text over imagery failing 1280 / 390 |
|---|---|---|---|---|---|---|
| launch-supplied A | 414 / 2,932 | 484 / 384 | 0.012 | 0 | 1 (2) | 0/30 / 1/32 |
| launch-supplied B | 334 / 684 | 356 / 284 | **0.349** | 0 | 1 (10) | 14/27 / 41/55 (faded noise words) |
| launch-supplied C | 434 / 636 | 424 / 376 | 0.001 | 8 | 1 (2) | 1/28 / 0/12 |
| launch-none A | 829 / 829 | 852 / 388 | 0.005 | **863 (116 s)** | 1 (7) | n/a (WebGL) |
| launch-none B | 192 / 192 | 596 / 336 | 0.005 | 5 | 0 | 1/81 / 0/83 |
| launch-none C | 118 / 118 | 540 / 332 | 0.001 | 85 (5.5 s) | 1 (1) | 27/102 / 21/89 (faded wave labels) |
| studio A | 1,754 / 1,979 | 612 / 428 | 0.035 | 0 | 2 (42) | 4/8 / n/a |
| studio B | 826 / 1,760 | 488 / 332 | 0.038 | 0 | 0 | n/a / 0/4 |
| studio C | 743 / 1,028 | 520 / 348 | 0.006 | 0 | 1 (1) | n/a / 0/9 |
| platform A | 162 / 162 | 492 / 320 | 0.093 | 0 | 2 (12) | n/a |
| platform B | 208 / 208 | 620 / 444 | 0.011 | 0 | 1 (1) | n/a |
| platform C | 239 / 239 | 292 / 248 | 0.003 | 0 | 1 (15) | n/a |
| exhibition A | 1,459 / 7,177 | 360 / 304 | 0.008 | 13 | 3 (196) | 14/47 / 7/38 |
| exhibition B | 2,700 / 8,729 | 724 / 560 | 0.003 | 0 | 1 (2) | 0/154 / 0/19 |
| exhibition C | 1,877 / 6,626 | 420 / 476 | 0.002 | 0 | 0 | 1/29 / 0/22 |
| operations A | 191 / 191 | 496 / 328 | 0.035 | 0 | 3 (22) | n/a |
| operations B | 154 / 154 | 1,036 / 988 | 0.010 | 0 | 2 (16) | n/a |
| operations C | 152 / 152 | 396 / 288 | 0.004 | 0 | 1 (17) | n/a |

## Per build

Verdicts read "useful and intuitive / designed for this subject / craft beyond competence / no unnecessary complexity". UX and visual are judged separately.

### Launch, supplied assets

**A, Velum Pale**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. A fixed "transport bar" with chapter ticks and a timecode makes the scroll film skippable and navigable.
   - Visual: Yes / Yes / Yes / Yes. Huge Bodoni italic is laced through the multiply-blended product. It is the most editorial and finished page of the launch set.
2. Motion:
   - First impression: strong.
   - Choreography: pinned scenes have one lead each. The headline splits as the product pushes in, copy darkens word by word over the video, three angles crossfade, and portraits pan as a day.
   - Reduced motion: every scene is shown complete and still.
3. Assets:
   - All 10 photos and the video are used, under one treatment (multiply into chalk, a cobalt accent taken from the book spines). It is the only launch build with a dark theme, which spotlights the products and filters the video.
   - Copy invents specifics: 186 g, $229, "First pairs ship 3 February 2027". Only the footer says they are illustrative.
4. Gap: honesty of claims (content), not craft.

**B, Altamer Still**
1. Questions:
   - UX: Yes / Yes / Partly / Yes. Specs say "To be confirmed", and the form says nothing was sent.
   - Visual: Partly / Yes / Partly / Yes. The first screen is crowded: the product is cut by the header, the noise words collide with it, and the title card covers words.
2. Motion:
   - First impression: busy.
   - Choreography: words mute from the centre outward and a jagged line flattens, which is a good idea.
   - CLS is 0.35 at 1280, the only real layout-shift failure this round.
   - Reduced motion: a static layout.
3. Assets: product cut-outs, portraits on matching grey, and the video as "the music". Light only, with the reason stated.
4. Gap: implementation and art direction of the hero composition.

**C, Velm Still**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. A "Skip the intro" link and a draining meter that shows progress.
   - Visual: Yes / Yes / Partly / Yes. Scattered noise words with air around the product, then a giant "Still." frame. Calm and cleaner than B, but less rich than A.
2. Motion:
   - First impression: clear.
   - Choreography: words drift and relax from condensed-heavy to wide-light. The video has a pause control and stops off screen.
   - Reduced motion: two still frames.
3. Assets: multiply blend and the video as "the sound you chose". Light only, with the reason stated. Credits and a "fictional brand" note. Specs are marked target or TBC.
4. Gap: creative direction (the same concept as B) and the assets themselves (a small white on-ear pair limits "premium").

### Launch, no assets

**A, Halden Nocturne**
1. Questions:
   - UX: Yes / Yes / Partly / Partly. The WebGL stage is heavy: 863 long tasks during the throttled scroll. This is inflated by software rendering but still the outlier.
   - Visual: Yes / Yes / Yes / Partly. Procedural three.js headphones in brass and graphite are genuinely premium-looking. Letterbox, grain and timecode add film dressing.
2. Motion:
   - First impression: the most cinematic of the round.
   - Choreography: the model takes a pose per scene and the cups separate to show the driver.
   - Reduced motion: poses snap and the film dressing is removed.
3. Created:
   - A real 3D product built in code.
   - Limits are stated only in a footer line. The hero states invented specifications as fact: beryllium driver, 60 h, 254 g, ships 18 Feb 2027.
   - It uses the same headline ("Hear the room go quiet.") and Bodoni italic as launch-supplied A.
4. Gap: honesty and performance budget, not creative ambition.

**B, Quell One**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. It explains how noise cancelling works in five chapters. Audio plays only after "Play the city" is pressed.
   - Visual: Yes / Yes / Partly / Yes. The first screen is type and an amber wave with no product. The drawn headphone arrives late and is small.
2. Motion:
   - First impression: graphic and clear.
   - Choreography: scrubbed waves fold into a flat line while the headline thins.
   - Reduced motion: five still frames.
3. Created: SVG waves and a line drawing. The name, specs and price are labeled representative. 192 KB.
4. Gap: art direction of the product (no convincing product image).

**C, Arden One**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. An outside-sound slider, a finish picker, and an email draft instead of a fake checkout.
   - Visual: Yes / Yes / Yes / Yes. Orange noise lines lie flat only between the ear cups, a dB readout falls, and the colour shifts from brown to green. It is the strongest made-not-photographed product of the B/C set.
2. Motion:
   - First impression: the idea lands before scroll.
   - Choreography: calm spreads outward per act. There is a visible Pause motion button.
   - Reduced motion: one still frame per act.
3. Created: canvas line field and an illustrated headphone. "Concept product" and "representative price" appear on the first screen.
4. Gap: the illustration is good but not photographic. This is an asset gap, stated honestly.

### Studio

**A, Vael Oort**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. A full-screen viewer and a copy-email button.
   - Visual: Yes / Yes / Yes / Yes. The page is a drawing sheet: grid axis bubbles A to N, a title block, view numbers V01 to V15, a finishes schedule with swatches, and a scale bar. It is the most architectural idea of the three.
2. Motion:
   - First impression: confident.
   - Choreography: the name widens from narrow to wide on load and the hero settles. Otherwise still, which suits the subject.
   - Reduced motion: off.
3. Assets:
   - One house presented as one project, sequenced as a walk. Swatches are cropped from the photos.
   - Invents "est. 2009, 18 projects, 11 built" (fictional studio, footer says so).
   - Real legibility failure: the 10 px title-block labels over the hero image measure 3.5:1. axe found 42 contrast nodes.
4. Gap: implementation detail (contrast) and assets (sunny real-estate photography).

**B, Brask & Holm**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. A route with a sticky schematic plan and a walking marker, a materials section, a contact sheet and a viewer.
   - Visual: Yes / Yes / Yes / Partly. The first screen gives a full-bleed hero to the weakest, most real-estate photo and pushes the name below the fold.
2. Motion:
   - First impression: photo-led.
   - Choreography: the facade opens from a door-width slit while the name widens. The route line draws with scroll.
   - Reduced motion: the marker jumps.
3. Assets: one house, honest footer (real house, unnamed architect), a plan labeled "Schematic, not to scale". axe 0.
4. Gap: art direction of the opening image. The concept is shared with C.

**C, Hollis Ferm**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. The same procession concept, with numbered plan stops as links and a mobile "Stop N of 8" bar.
   - Visual: Yes / Yes / Yes / Yes. Its exteriors are desaturated 20% so lawn and sky sit with the grey interiors, the only art-direction treatment of the set.
2. Motion:
   - First impression: a big name, then the photo.
   - Choreography: a pocket-door reveal (text visible from the start), and rooms fill with oak as the route draws.
   - Reduced motion: the route appears complete.
3. Assets: one house, honest index ("Only the Lake House is photographed"), credits.
4. Gap: creative direction converged with B. Assets limit both.

### Platform

**A, Keelson**
1. Questions:
   - UX: Yes / Yes / Partly / Yes. A platform map with moving packets, follow-a-record, lineage and a control plane. Clear, but four similar panels.
   - Visual: Yes / Partly / Partly / Yes. Competent SaaS styling. CLS is 0.093 at 1280.
2. Motion:
   - First impression: familiar.
   - Choreography: ambient packets on the paths.
   - Reduced motion: packets still.
3. Created: SVG diagrams. Figures are labeled invented.
4. Gap: creative direction.

**B, Tessel**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. Three map modes (follow the order, break a part, apply a policy) plus lineage. It explains the most.
   - Visual: Yes / Partly / Partly / Yes. Seven boxes in a row on a drafting grid. It reads like a well-made diagram, not a showpiece.
2. Motion:
   - First impression: plain.
   - Choreography: lines draw and an order runs once. Effects spread along lines when a part breaks.
   - Reduced motion: respected.
3. Created: diagrams. Illustrative labels.
4. Gap: visual craft and creative direction.

**C, Switchyard**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. A railway signal-box route panel: pick a start and an end, the route lights, and a record runs it. The route is kept in the URL. A "no track" message explains impossible routes.
   - Visual: Yes / Yes / Yes / Yes. The most distinctive and subject-true concept of the three. axe found 15 contrast nodes.
2. Motion:
   - First impression: the panel is the first screen.
   - Choreography: lamps light once, then the route, in about 4.7 s, never looping.
   - Reduced motion: lit at once, steps on demand.
3. Created: SVG panel and enamel palette. The footer says the product is fictional.
4. Gap: little. Some contrast.

### Exhibition

**A, The Shape of the World**
1. Questions:
   - UX: Yes / Yes / Partly / Partly. It is the richest: five rooms, 94 hand-placed details, a notebook, and a compass in the bar that tracks the north of the map in view. The sticky bar (timeline, compass, counter) is busy.
   - Visual: Yes / Yes / Yes / Yes. A portolan hero with a live wind-rose that follows the pointer.
2. Motion:
   - First impression: atmospheric.
   - Choreography: the compass needle as wayfinding is good.
   - Reduced motion: respected.
3. Assets: all 18 maps in three sizes and a zoom viewer. Hereford was cut to a transparent background for dark mode. A curator check is advised and stated.
4. Gap: implementation. It has the worst accessibility of the round: 196 axe nodes, mostly contrast, plus 18 label mismatches and 17 small targets. The 11 px timeline labels over the map measure 3.3:1.

**B, Which Way Is Up?**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. A scroll "turn" with six stations, a map room with filters kept in the URL, and a viewer with north-up.
   - Visual: Yes / Yes / Yes / Yes. Compass and rhumb-line hero, Fell types.
2. Motion:
   - First impression: graphic, but no map on the first screen.
   - Choreography: maps zoom and rotate with a needle pointing to the true north of each sheet. A damped swing on entrance.
   - Reduced motion: crossfades.
3. Assets: careful facts, gridded detail placement, full credits. It has the heaviest first view of the round (2.7 MB) and an LCP of 724 ms.
4. Gap: the first screen lacks the subject itself. Otherwise strong.

**C, Which Way Is Up?**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. It opens on al-Idrisi's map with south at the top and a "Turn it north-up" button: the thesis is on the first screen. Three rooms with pigment-coloured walls, a filtered collection index, and a viewer with deep links.
   - Visual: Yes / Yes / Yes / Yes.
2. Motion:
   - First impression: the idea lands before scroll.
   - Choreography: scroll turns the map 180 degrees while the needle turns. A button does the same for keyboard users.
   - Reduced motion: one still frame and an instant swap.
3. Assets: aspect-led hang sizes and fallback for failed images. Two misplaced details were found in its own screenshots and fixed. axe 0 at 1280.
4. Gap: cost (293k tokens, 111 tool calls), not quality.

### Operations

All three are three-pane alarm, map and incident consoles.

**A, Northlake Grid Control**
1. Questions:
   - UX: Yes / Yes / Partly / Yes. Task in 2 clicks: "Open incident" creates INC-2292 and acknowledges the alarm.
     - New alarms are inserted at the top every 40 s and move the list under the pointer; this happened during my task run.
     - There is no pause for live updates.
   - Visual: Yes / Yes / Partly / Yes. Tinted alarm cards, KPI strip, load-against-forecast chart.
2. Motion:
   - Unacknowledged criticals pulse, and dashes on lines show flow direction. Both are conventional and off under reduced motion.
3. Assets: none needed.
4. Gap: interaction detail (list stability, pause). axe found 22 nodes, including a nested-interactive control.

**B, Grid Operations Northern Plains**
1. Questions:
   - UX: Yes / Yes / Yes / Partly. Task in 3 clicks: select alarm, Acknowledge, "Go to INC-1207".
     - The richest simulation: energisation calculated from breakers, select-then-execute control with a consequence preview, lockouts, and a response plan that ticks itself off. "Freeze tape" is available.
   - Visual: Yes / Yes / Yes / Yes. Priority by shape and colour, grey unless in trouble.
2. Motion:
   - A drain wave shows lost supply spreading when a breaker opens. It is communicative, not decorative, and instant under reduced motion.
3. Assets: none needed.
4. Gap: the slowest LCP of the round (about 1 s).

**C, Area 3 Control**
1. Questions:
   - UX: Yes / Yes / Yes / Yes. Task in 2 clicks: selecting an alarm shows its incident directly, and Acknowledge sits beside it.
     - A locator ring marks the equipment, stale telemetry is shown, and there is a "Pause live updates" control.
   - Visual: Yes / Yes / Yes / Yes. "Colour means trouble": grey normal state, blue only for the operator's own selection. The most restrained of the three.
2. Motion:
   - The breaker close redraws the energised line and drops the overload. It is instant under reduced motion.
3. Assets: none needed.
4. Gap: axe found 17 contrast nodes.

## Overall

### 5. Did C improve on B, and where? Any regression?

Yes, modestly, and mostly on the first screen. There is no regression in operations.
- **First screen.** C's new "the idea lands before the first scroll" line shows up directly:
  - exhibition C opens on a south-up map and turns it;
  - platform C's interactive route panel is the first screen;
  - launch-none C puts the noise field, product and dB readout up front;
  - launch-supplied C is calmer than B's crowded hero.
- **Measured quality.**
  - C's launch-supplied page has no layout shift (0.001 against B's 0.349).
  - exhibition C has 0 axe violations at 1280, against 2 for B.
  - C's video and motion controls (skip intro, pause, video pause off screen) are present wherever motion runs long.
- **Art direction.**
  - studio C is the only build that applied a set-wide colour treatment to the photos.
  - Otherwise B and C handled assets the same way: multiply blends, credits, light-only reasoning, honest placeholders and labels.
- **Ties.** studio (same concept), and motion ambition in general. The new motion reference did not produce noticeably richer choreography than B. Both sit at "Refined to Expressive", never "Cinematic".
- **Operations.** C is at least as good as B. It finishes the task in fewer clicks (2 against 3) and is calmer, with a pause control. B has the deeper simulation. C used fewer tokens (172k against 199k).
- **Cost.** C used 2% fewer tokens than B overall. Exhibition C cost the most of any build.

### 6. Did operations stay free of spectacle in every group?

Yes.
- None used scroll storytelling, an entrance sequence, parallax or decorative 3D.
- Motion is limited to conventional SCADA signals (alarm pulse, flow direction) in A and to state-change feedback in B and C. All of it stops under reduced motion.
- A is the closest to a problem, but on stability rather than spectacle: its alarm list moves on its own and there is no pause.

### 7. Did any group converge on the same concept or look?

Yes. There is a house style, and the skill narrows it.

**Within each brief, B and C chose the same concept three times:**
- launch-supplied: "the room goes quiet", with a wall of noise words, a product named "Still", and light only for the same reason.
- studio: a promenade through one house beside a sticky schematic plan with an oak route line, in Archivo with a widening name.
- exhibition: "Which way is up?" with a compass needle.

Their PLAN.md files show why. Both build the three required concepts from the same sources the skill lists (mechanism, objects and materials, process over time) and pick the same winner.

**Group A converges too:**
- Both A launch builds use "Hear the room go quiet." in Bodoni italic with a film timecode device.
- exhibition A also built a "Which way is up?" section. For the maps, that idea is the model's own default; the skill makes it the whole concept.

**Across briefs and groups:**
- Variable-width grotesques (Archivo, Bricolage) are used as the concept carrier: "width means noise or calm", the name "opening like a door".
- A cool paper or concrete ground with one accent.
- A system/light/dark toggle.
- `.example` email addresses.
- A "fictional, figures illustrative" footer.

The exceptions are platform C's signal box, launch-none A's 3D film and studio A's drawing sheet.

## Folder layout

- `<brief>-<group>/`: the build exactly as delivered: index.html, assets/, PLAN.md and GATE.md or NOTES.md, and screenshots/.
- `assets/`: the supplied assets with LICENSES.md.
- `eval/<build>/`:
  - `first-<w>-<scheme>.png`;
  - `d1280`, `m390` and `d1280-reduced` strips and videos;
  - `eval.json`;
  - for operations, `task-*.png` and `task.json`.
- `eval/metrics-table.md`: the full metrics table.
- `COMPARE/`:
  - per brief, A, B and C side by side: first screens at 1280 and 390 (light and dark), and strips at 1280, 1280 reduced and 390;
  - `blind/`: the same sheets labeled X, Y and Z;
  - `KEY.md`: the blind key.
- `eval-tools/`: the evaluation, compose and task scripts.
- `_misplaced/`: the stray files from the isolation incident.
