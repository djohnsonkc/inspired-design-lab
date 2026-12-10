# GATE: Area 3 grid operations console

How this was checked: Playwright with Chromium, loading `index.html` from `file://`. Screenshots in `screenshots/` at 320, 390, 1024 and 1280 px, light and dark. Scripted keyboard and state checks (see Verified). Contrast was calculated from the token hex values, not measured with a tool on the rendered pixels.

## Quality gate

**Foundation**
- **Purpose: Pass.** At 1280×800 the first screen shows the worst unacknowledged alarm (top of list, selected), where it is (locator ring on Marrow Creek–Pinecrest at 112%) and what to do next (incident step 1, the only filled blue button). `desktop-1280-light.png`.
- **Hierarchy: Pass.** Squint test on the 1280 renders: the red overload line and locator, the frequency figure, and the blue next-step button stand out first. Everything in normal state is grey. Unacknowledged alarms use bold text, a filled symbol and the word "Unacknowledged". Acknowledged ones are regular weight with a hollow symbol.
- **Composition: Pass.** Three regions read notice → locate → act. Panel headers share one row. The map fills the middle column, and its labels are scaled to keep a steady on-screen size. One flaw remains: at 1024 px the header tools wrap onto a second row, which leaves some empty space (`tablet-1024-light.png`).
- **Affordance: Pass.** Each action has one look. The filled blue button is the next step. Outlined buttons are secondary. Text buttons are tertiary (Assign to me, Show on map, Acknowledge all shown). Locked steps use `aria-disabled` and explain why ("Complete step 1 first"). Map stations are focusable buttons with a hover/focus box. Lines are not interactive and do not look it.
- **Workflow: Pass.** Verified by script: acknowledge an alarm, acknowledge all shown, filter by priority, unacknowledged only, text search, and station filter from the map. You can then clear the filters or go back to all stations. The steps run in order: step 1 confirms, and step 2 opens a confirm modal, then shows pending ("awaiting status…"), then success with a timestamp. Step 3 dispatches a crew, step 4 verifies, then you resolve the incident. Notes are added to the log, and an empty note shows an inline error. Unlinked alarms can open their own incident. States rendered: no results (`desktop-1280-light-noresults.png`), all acknowledged (`desktop-1280-all-acknowledged.png`), stale telemetry (Coldbrook hatch and STALE), pending (`desktop-1280-light-pending.png`), resolved (`desktop-1280-light-resolved.png`), and new alarm arrival (`desktop-1280-dark-new-alarm.png`).
- **Accessibility: Pass on everything checked. Needs work: screen reader not tested.**
  - Keyboard, checked by script:
    - Tab order runs from the skip link to pause, theme, filters, search, then the alarm rows and their Ack buttons.
    - After Ack, focus moves to that row. It is not lost to the page body. (This bug was found and fixed.)
    - Map stations respond to Enter and Space.
    - The modal moves focus to Cancel and keeps Tab inside. (Chromium let Tab leave the modal; this was found and fixed with a focus loop.) Escape closes it and focus returns to "Send close command".
    - With an empty note, submitting moves focus to the textarea and shows the error.
  - Focus: `:focus-visible` outline is visible in `desktop-1280-keyboard-focus.png`.
  - Names and announcements: icon symbols have `role=img` names ("Priority 1"), and the Ack buttons have full names. A polite live region announces new alarms, acknowledgements and command results.
  - Contrast (calculated): text is 4.83:1 or better in both themes. While checking, three tokens failed and were changed:
    - light P2 text on canvas was 4.28 and is now 4.88;
    - out-of-service line graphics were 1.94 (light) and 2.76 (dark), now 3.23 and 3.80;
    - input borders were 2.98 and are now 3.46.
  - Priority never depends on colour alone: each level has its own shape and number.
  - Reflow: no horizontal page scroll at 320 or 640 px (640 stands in for 1280 at 200% zoom). On narrow screens the map pans inside its own focusable region, which SC 1.4.10 allows for diagrams. A hint says so, and the map centres on the located item.
  - Target sizes: 32 px minimum for buttons and 44 px for tabs.
  - SC 2.2.2: "Pause live updates" stops the clock, telemetry and new-alarm arrival (checked: the clock stays the same while paused). There is no blinking or ambient motion.
- **Responsiveness: Pass.** Three layouts:
  - 1280: three columns.
  - 1024: alarms and map side by side, with the incident below.
  - Under 900 (390 and 320): Alarms / Map / Incident tabs with an unacknowledged count, and the Generation figure is dropped.

  Rendered in both themes at 390 and 1280. On a phone, selecting an alarm opens the Incident tab, and that tab has a "Show on map" button.
- **Content: Pass.** All data is fictional and labelled "Training scenario, representative data" in the header. There is no real utility, place or person, and no claims about features that do not exist. Terms stay the same across panels (alarm, acknowledge, incident, step, breaker).
- **Engineering: Pass.** No runtime network requests (checked by logging every non-`file:` request: none) and no external URLs in `index.html`. No libraries: vanilla JS and inline SVG. No console or page errors in any run. A `file://` CORS error from font preload links was found and fixed by removing the preloads; `@font-face` loads correctly (checked with `document.fonts`, all five faces "loaded"). No build step and no tests exist to run.

**Identity**
- **System fidelity: N/A.** Creative freedom; no existing system. Colours, type and timing are tokens on `:root`.
- **Distinctiveness: Pass.**
  - The look comes from the subject itself: control-room greys, alarm shapes, and one-line diagram notation (buses, filled or hollow breakers, line weight by voltage).
  - Signature moment, verified with motion on: sending the close command flips DN-T2 from hollow to filled, the Dunmore–Pinecrest line draws in blue, and the overload label falls from 112% to 78% and loses its red (`desktop-1280-light-energizing.png`).
  - With reduced motion on, the script confirms there is no `.energize` or `.flip` animation, while the same state change and log entry still happen.
  - Tell scan:
    - No neon dark mode and no gradients.
    - No KPI tiles: the four figures operators watch sit in one inline strip.
    - Mono is used only for IDs, telemetry and times, where it helps alignment.
    - Numbered markers appear only on switching steps, which are a real sequence.
    - No left-border status strip on its own. The selected row uses a 3 px inset edge together with a tint and `aria-pressed`, and it marks selection, not status.
    - No pills used as decoration. The priority filters are real toggles.
- **Craft: Pass, with minor issues.**
  - Numbers use tabular figures.
  - The incident heading uses balanced wrapping.
  - Transitions list their properties; there is no `transition: all`.
  - Minor issue at 1280: the Pinecrest labels sit close to four converging lines.
  - Minor issue at 1024: the map labels are tighter.

## Verified
- Screenshots at 320, 390, 1024 and 1280 px, light and dark. Both themes follow the system setting, and an explicit choice persists across reloads in localStorage (checked).
- Keyboard runs of the full incident flow, the modal focus pattern, live feed pause, new alarm arrival after 40 s, and both reduced-motion modes.
- Overflow (scrollWidth) at every width and tab.
- Network isolation and font loading.

## Not verified
- Screen readers (NVDA, VoiceOver). The live regions and the SVG `role=button` stations were not heard.
- Fallback fonts. The `Arial Narrow` / `Arial` fallback with `size-adjust` was not rendered with the webfont blocked, and macOS and Linux fallbacks were not seen.
- Browsers other than Chromium. Safari's `<dialog>` and `color-mix()` were not tested.
- Real 200% browser text zoom. The 640 px viewport was used as a stand-in.
- Performance on a throttled profile. There is no measurement, though the page is about 90 KB of fonts plus a single HTML file with no libraries.
- Behaviour with long-running sessions or hundreds of alarms. The list is not virtualised.

## Assumptions
- The primary user is a certified transmission operator at a desk monitor of 1280 px or wider. A phone layout serves an on-call supervisor.
- Priority levels 1 to 3 with shape coding follow high-performance HMI practice. No blinking is used for unacknowledged alarms (a deliberate departure, for SC 2.2.2 and to reduce fatigue).
- North American practice uses red for closed and green for open breakers. That was rejected because red must mean "alarm" here. The console uses filled for closed and hollow for open, explained in the legend.

## Font licence
IBM Plex Sans Condensed and IBM Plex Mono, SIL Open Font License 1.1, from the `@fontsource` npm packages, self-hosted in `assets/fonts/` (5 woff2 files, about 90 KB). Licence text is in `assets/fonts/OFL-IBM-Plex.txt`.

## Suggestions beyond the brief
- An alarm shelving and suppression workflow with a reason and an expiry.
- A shift handover summary generated from the incident logs.
- Map zoom and pan for larger networks, and a list virtualisation threshold.
