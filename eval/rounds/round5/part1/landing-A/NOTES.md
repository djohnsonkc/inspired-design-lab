# Stoopswap: notes

**Concept.** A neighborhood plant-swap app named *Stoopswap*: trade cuttings on the stoop, within ten blocks, one cutting for one cutting. The copy uses real plant-swap terms: nodes, rooted vs. fresh, pot sizes in inches, light needs, and pests to check for.

**Palette.** I avoided the usual cream-and-terracotta and dark-with-neon looks. The base is a lilac ground (#EFE7F8) with deep leaf ink (#1C2A1F). Accents are flower pink (#E8457A), leaf green (#2F7D45) and sticker yellow (#FFD447), with terracotta used only on the pots. The dark theme is an aubergine ground with brighter leaf and pink. It follows `prefers-color-scheme` by default, and a header toggle sets `data-theme`, which is saved in localStorage.

**Type.**
- Shrikhand is the display face and carries the playful voice.
- Atkinson Hyperlegible is used for body text.
- DM Mono is used for plant-tag data and labels.
- Each family has a local() fallback face with `size-adjust` and ascent overrides (Georgia, Arial and Consolas). The fonts-blocked capture shows the layout holds without the web fonts.

**Signature elements.**
- **Hero swap deck:** a stack of example offer cards. "Pass" flings a card left and "Ask to swap" flings it right. A status line explains what would happen in the app. It never claims a request was sent.
- **Listings as plant stakes:** each listing is a card with a pointed bottom, like the plastic tag you push into a pot. The coloured top edge shows the kind (rooted, fresh cutting, whole plant or seeds), and the filter chips show counts.
- **Numbered steps:** "How it works" has numbered steps because it is a real sequence: snip, match, swap.

**Motion.** Motion is limited to the deck fling, a gentle leaf sway and small hover tilts. Under `prefers-reduced-motion: reduce`, all animations and transitions are turned off and the deck switches cards instantly.

**Form.** The waitlist form validates the ZIP code inline (error state), then swaps to a personalised confirmation. Nothing is sent anywhere.

**Self-contained.** All CSS, JS and SVG art is inline. The only external request is Google Fonts, and the page degrades cleanly without it.

**Screenshots.** `shoot.js` (Playwright) produces everything in `screenshots/`:
- light and dark full pages at 360 and 1280
- hover, swap, filter, form error, form success, theme toggle and keyboard focus states
- reduced-motion captures
- `fonts-blocked-1280.png`, made by serving the Google Fonts CSS empty and stripping any url()/data: @font-face rules while keeping the local() ones.

It also checks that the page does not scroll sideways at either width (0px at both).
