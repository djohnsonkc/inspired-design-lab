# Craft rules

Apply under every policy. Under Strict or Controlled extension, the system's tokens decide the values; these rules decide how they are used.

## Hierarchy
- One primary action per view. Reserve strong emphasis for the most important information or action.
- Squint test: blur your eyes at the screenshot; the most important thing should still stand out.
- Make hierarchy with size, weight and space first. Color, borders and boxes come last.
- Borders, dividers, labels and numbering must carry information. If removing one loses nothing, remove it.

## Layout and spacing
- Let content determine layout; do not force every section into the same grid.
- One consistent spacing scale, varied on purpose: tight inside a group, clearly more between groups.
- Prefer space over lines to separate things.
- Align to few edges. Every new alignment line adds noise.
- Density follows the surface: spacious for reading and persuading, compact for tools used repeatedly.

## Type
- Body line length about 45 to 75 characters. Body text 16px or larger on the web; tool panels may go to 14px with care.
- Tight line height for large headings; looser for body. Serif body text needs a little more line height than sans.
- Two or three weights at most.
- Tabular numerals for columns and comparisons.
- Heading case follows the product's existing convention; with none, use sentence case.
- When type is a visual element (headline, big figure), its size, weight and spacing are part of the design.

## Color
- Neutrals do most of the work. The accent is rare and means something.
- Use color for actions, states and identity, one meaning per color across the product.
- Never signal state by color alone; pair it with text, an icon or a shape.
- Tint neutrals slightly toward the brand hue rather than pure grey.
- Check dark mode on its own terms; do not just invert.

## Motion
- Motion should communicate orientation, relationships or state changes.
- Motion answering a user action (open, expand, confirm, reorder, drag) is welcome: about 150 to 250ms, ease-out.
- Unprompted motion: at most one orchestrated moment per page.
- Animate `transform` and `opacity`; list transition properties explicitly; keep motion interruptible.
- Honor `prefers-reduced-motion`. Autoplay longer than 5 seconds needs a pause control.

## States
- Interactive elements: default, hover, focus-visible, active, disabled, loading.
- Data views and flows: empty, loading, error, success, partial, overflow, no permission.
- Empty states say what to do next, with the action right there.
- Keep submit enabled until the request starts; then show progress.
- Destructive actions get confirmation or an undo window.

## Copy
- Use the brief's real content. Clearly label representative data as such.
- Headings communicate the idea; supporting copy adds information rather than repeating it.
- Name things the way users would, not the way the system stores them.
- Buttons say exactly what happens ("Save walkthrough"); confirmations reuse the verb ("Walkthrough saved").
- Errors say what happened and how to fix it. No apologies, no vagueness.
- Second person, active voice, plain verbs, consistent terminology, no filler.

## Baseline engineering
- Contrast 4.5:1 for text, 3:1 for large text and UI boundaries.
- Everything keyboard operable, visible focus, logical order, skip link on full pages.
- Real buttons and links, headings in order, labels on inputs, alt text on meaningful images, ARIA only where semantics fall short.
- Targets at least 24 by 24 CSS px; aim for 44 on touch.
- Responsive at the widths the surface actually supports; no sideways scroll; reflow at 200% zoom.
- Images have width and height; no layout shift on load.
- Truncating flex children get `min-w-0`; long strings and large numbers do not break layout.
- Dates and numbers through `Intl`, not hardcoded formats.
- No new dependencies without a reason and, under Strict, without approval.
