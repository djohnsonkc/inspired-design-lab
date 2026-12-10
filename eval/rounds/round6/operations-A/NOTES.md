# Northlake Grid Control: notes

Open `index.html` directly from disk. It makes no network requests. Fonts (Barlow, Barlow Semi Condensed, IBM Plex Mono, latin subsets) are stored in `assets/fonts/` and loaded by `assets/fonts.css`. All CSS and JS are inline, and no libraries are used.

## Approach
- **Subject:** an operator desk at a fictional balancing area ("Northlake", NLK) with 345/138 kV transmission. All content uses control-room terms: frequency against a ±36 mHz dead band, area control error with tie-line bias, spinning reserve against the largest-unit requirement, net interchange, line loading as a percentage of emergency rating, bus voltage in per-unit, breaker and disconnect IDs, and switching steps.
- **Layout:** a status strip with six KPIs sits above three working panes: alarms, the network map with a load-against-forecast chart, and incidents. On desktop all three panes fit one screen and each scrolls on its own. Below 900 px the KPIs drop to two columns and the panes become sticky tabs. The alarms tab shows a badge with the number of unacknowledged alarms.
- **State is shown by shape as well as colour.** Each alarm has a severity stripe and a pill. Unacknowledged critical alarms pulse. Map lines are colour-coded by loading (80–95% amber, over 95% red), drawn thicker for 345 kV, and dashed when out of service. Generation is drawn as diamonds. Substations with active alarms get red rings.
- **Live simulation:** a 1 s tick moves frequency, load, ACE, reserve and line flows. Animated dashes show the direction of flow on each line. A new alarm arrives every 40 s. When `prefers-reduced-motion` is set, the pulse and flow animations are turned off.
- **Incident handling:** you can acknowledge an alarm, show it on the map, or open an incident from it. Opening an incident also acknowledges the alarm and starts a pre-filled checklist. An incident moves through five stages: Detect, Assess, Isolate, Restore and Close. Each stage change, checklist tick and operator note is written to the incident log with a timestamp.
- **Themes:** "Day" (light) and "Night" (dark) palettes are defined as CSS tokens. The page follows the system setting by default, and the header button overrides it; the choice is kept in localStorage. Adding `?theme=dark` or `?theme=light` to the URL forces a theme. `#alarms`, `#network` and `#incidents` open a specific tab on mobile.
- **Data:** all data is sample data that the page generates itself.

## Screenshots (`screenshots/`)
- 1280 px: `desktop-1280-light.png`, `desktop-1280-dark.png`
- 390 px (full page, one per tab): `mobile-390-alarms-light.png`, `mobile-390-network-light.png`, `mobile-390-network-dark.png`, `mobile-390-incidents-light.png`, `mobile-390-incidents-dark.png`

## Known limits
- On desktop the substation detail card is hidden until you click a node or line, because it would otherwise cover the eastern part of the map.
- All state is held in memory, so reloading the page resets it.
