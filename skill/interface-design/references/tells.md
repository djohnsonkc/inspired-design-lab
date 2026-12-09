# Tells

Patterns that mark a design as generated. Sorted by tier.

- **Floor**: never ships. Fix it.
- **Reflex**: a default. Allowed only with a one-line reason tied to the brief. "It looks modern" is not a reason.
- **Finish**: polish. Fix what you can; never blocks a ship.

None of the Reflex patterns is categorically forbidden. Where the brief explicitly asks for one, the brief wins. Novelty is not a substitute for quality.

## Floor (never ships)

- Text contrast below 4.5:1, or large text and UI boundaries below 3:1.
- No visible keyboard focus, or outlines removed with no replacement.
- Clickable `div` or `span` instead of a button or link; informational elements that look like buttons.
- Inputs or icon-only buttons without an accessible name.
- Layout that breaks or scrolls sideways at narrow widths or 200% zoom (unless the brief rules out small screens).
- Motion that ignores `prefers-reduced-motion`.
- Invented facts presented as real: testimonials, customer logos, usage statistics, ratings.
- Future features presented as available.
- A form that shows success without doing anything.
- Only the happy path: no empty, loading, error or overflow state for a data view or flow.
- Overlays or embedded UI with no clear exit, or that trap focus permanently.
- Long strings, missing values or very large numbers that break the layout.

## Reflex (justify or change)

### Whole look
- Purple or indigo to blue gradient on white; gradient text; glowing blobs behind the hero.
- Warm cream background (near #F4F1EA), high-contrast serif headline, terracotta or clay accent (near #D97757).
- Near-black background with one acid-green or vermilion accent.
- Newspaper pastiche: hairline rules, zero radius, dense columns, with no editorial reason.
- Glass and blur on everything; dark mode with neon glows.
- Tinted near-black (#0B0B0B, #111) standing in for a considered dark color.

### Structure
- Everything chopped into identical rounded cards; cards inside cards.
- One radius and one soft grey shadow on every element, whatever its importance.
- Hero built from a big number, small label, three stats and a gradient.
- Habitual three-column grids: three equal features, each with an icon in a rounded tile above a heading.
- Everything centered. Every section the same height and rhythm.
- Numbered markers (01, 02, 03) on content that is not a sequence.
- A colored left-border strip as the only way to mark a callout or status.
- Four KPI tiles and a line chart as the answer to every dashboard.
- Pills and badges everywhere; decorative icons beside every heading.
- Oversized headings inside application screens.
- An email sign-up block at the bottom of every page.
- Stock imagery or empty frames where real product examples belong.

### Type and copy
- One default sans for everything, with no deliberate scale.
- One word of the headline in italic, bold or the accent color.
- A tracked-out all-caps eyebrow label above every heading.
- Meta text joined with middle dots ("A · B · C").
- An arrow appended to every link and button.
- Monospace for small labels purely as decoration.
- Emoji used as icons.
- Headlines like "Supercharge your workflow" or "Unlock the power of next-generation engagement".
- Buttons that say "Get started", "Submit" or "Continue" when a specific verb exists.
- Redundant instructions that restate what the UI already shows.
- Selling copy inside a product ("Effortlessly manage...") instead of saying what things do.
- Inconsistent terms for the same thing across screens.

### Motion
- Fade-and-slide-up on every section as it scrolls into view.
- Hover lift or scale on every card.
- Bounce or elastic easing.
- `transition: all`.
- Artificial urgency (countdowns, "only today").

## Finish (polish)

- Three periods instead of an ellipsis; straight quotes instead of curly.
- Proportional numerals in columns of numbers (use tabular).
- Headings that wrap with a single orphan word (use balanced wrapping).
- Units and values split across lines (use a non-breaking space).
- Hover, active and focus states no more visible than the rest state.
- Uniform spacing everywhere, instead of tight within groups and looser between them.
- Placeholder data that could belong to any company.
- A border, label or decoration that encodes no information.
- Icon sets mixed in weight or style.
