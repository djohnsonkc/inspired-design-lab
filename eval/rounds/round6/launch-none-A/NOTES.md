# Halden Nocturne: approach

**Concept.** The launch is shot as a short film. A fixed WebGL stage holds a pair of headphones while six scenes scroll over it: Quiet, Driver, Fit, Endurance, Finish and Reserve. Each scene has a camera pose, and the model eases between them as you scroll. In the Driver scene the cups come apart to show the cushion, the beryllium dome and the face plate. Film details carry the theme: letterbox bars open on load, there is a running timecode (scroll position mapped to a 2:40 runtime at 24 fps), a scene rail, faint grain and a vignette.

**The product is code.** No assets were supplied, so the headphones are built procedurally in three.js (r149, UMD build, stored locally in `assets/js/`). The cup shells and the driver dome are lathe profiles, and the headband and pad are rounded rectangles extruded along spline paths. The yokes are half-tori, and the brass rings and studs are separate meshes. The lighting comes from a small studio scene (softbox, cool rim strip, brass kicker, floor bounce) that is prefiltered into an environment map, so the page loads no HDR file.

**Scenes show the content.** In Quiet, a live oscilloscope sums room noise and anti-noise, and the line at your ear flattens as you scroll. The readout falls from 78 to 36 dB(A). In Endurance, the runtime bars use one 0 to 60 h scale and grow into place. The Finish swatches recolour the 3D model and stay in sync with the reservation form. The form validates and confirms on the page. It sends nothing.

**Type and colour.** Bodoni Moda italic is the title-card face, Hanken Grotesk is used for body text, and JetBrains Mono for timecode, labels and units. All three are self-hosted woff2 files in `assets/fonts/`. The palette starts dark: graphite #0c0d0f, warm ink #ece9e2 and a brass accent #c9a15b. The light theme uses stone #e4e3df with a darker brass, #86662b. It follows `prefers-color-scheme`, and a toggle in the top bar overrides it (the choice is saved in localStorage, wrapped in try/catch).

**Robustness.** The page makes no network requests at runtime. Everything you can read is static HTML, so nothing waits on a scroll observer to appear. Under `prefers-reduced-motion` the page drops the letterbox, grain, idle sway and easing; scroll still changes the poses, but they snap into place. If WebGL is unavailable, the stage is hidden and the text story still works. At phone widths and portrait aspect ratios, the model sits in the top half and each scene's text scrolls past on a blurred scrim card.

**Screenshots** (`screenshots/`): every scene at 1280×800 and 390×844 in dark, plus the titles, Driver, Endurance and Reserve scenes in light. The Finish frame shows the Oxblood finish selected.

All product names, prices and specifications are illustrative, and the page footer says so.
