# Keelson: approach notes

**Subject.** I made up a data platform called Keelson (a keelson is the beam that ties a ship's ribs together). It has nine parts. Six sit on the data path: Intake, Log, Tables, Transform, SQL and Serve. Three sit on the control plane: Catalog, Policy and Watch. The page has one job: to show how those parts connect, and each interactive visual answers a different version of that question.

**Four views.** Each one makes the same platform concrete in a different way.
1. **Platform map (hero).** This is an SVG system diagram. Amber packets move along the data paths, and dashed teal lines show the control paths. Select a part, or a chip in the side panel, to light up its connections. The panel then lists what the part reads from, what it feeds and what governs it, with two key figures. Phones get their own vertical layout instead of a shrunken desktop diagram.
2. **Follow a record.** Order 48213 goes through six hops. The timeline is drawn to scale, and the clock and inspector show the record's form at each hop: a SQL insert, a change envelope, a log offset, an Iceberg snapshot, the incremental model output and the masked query result. You can play it or step through it. Because the bar is to scale, the real point shows plainly: the 2 s commit window and the 4.6 s model run take up nearly all of the time.
3. **Lineage and impact.** A graph of 16 assets running from raw tables to consumers. Select an asset to see its upstream (cobalt) and downstream (amber) assets. The panel counts them and names the teams to notify of a change.
4. **Control plane.** One example each from Catalog (an entry), Policy (a masking rule) and Watch (a 24 h freshness chart with one breach).

**Visual system.** Cool mineral grey ground with ink-navy text. Colors carry meaning: cobalt marks selection and interaction, amber marks data in motion, and teal marks the control plane. The display face is Bricolage Grotesque, body text is Public Sans and data is in IBM Plex Mono. All three are self-hosted in `assets/fonts`. The diagrams sit on a faint dot grid, like an engineering drawing. Light and dark themes use the same tokens. The theme follows the system setting by default, and the header button cycles system, light and dark.

**Build.** Plain HTML, CSS and vanilla JS, with no libraries and no network requests at runtime (checked with Playwright). The graph geometry (ports and cubic curves) is generated from the node data, so the map and the lineage graph share one renderer. With reduced motion on, the packets stay still and the clock stops counting up. The page has no horizontal scroll at 390 px. The lineage graph scrolls sideways inside its own container on phones.

**Screenshots** (`screenshots/`): full page and first screen at 390 and 1280 px, light and dark, plus selected states for the map and the lineage graph at 1280 px.

All product figures are illustrative, and the footer says so.
