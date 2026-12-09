# System fidelity

Read under Strict or Controlled extension. These rules override every aesthetic suggestion elsewhere in the skill.

Inside a design system, distinctiveness comes from composition, hierarchy, density, states and words. It does not come from new colors, fonts or component styles. The goal is a screen that looks like the rest of the product and is clearer than the rest of the product.

## Rules

1. **Read before writing.** Find and read the token source, the component library's exports and their props or variants, and at least one existing screen close to what you are building. Match its layout shell, headers, spacing, table and form conventions, and data formatting. If you cannot access the library, ask for the component list or a representative file. Never guess an API.

2. **Reuse first.** Use an existing component whenever one fits, through its documented variants and props. Do not restyle a component from outside to make it look like a different component.

3. **Semantic tokens only.** Color, spacing, radius, shadow and type come from the system's tokens. No raw hex, no off-scale values, no new font families.

4. **Policy.**
   - **Strict**: existing components and tokens only. If something is impossible, stop and report the gap instead of improvising.
   - **Controlled extension**: new patterns allowed when composed from existing primitives and tokens. Label each as NEW, say whether it belongs in the shared library or is local to this screen, and note any migration needed.
   - Never introduce a competing component library or visual system without explicit approval.

5. **Consolidate carefully.** If you find inconsistencies in the system, note them. Consolidate only within scope and only when the change is clearly safe.

6. **Report gaps.** End every build with a "System gaps" list: what was missing, what you did instead, and what you recommend adding upstream.

7. **Tells still apply** to structure, copy, motion and states (`tells.md`). Skip the "Whole look" tells; the system owns the look.

## Tailwind CSS and shadcn/ui based systems

- Learn the theme from `components.json`, the Tailwind config and the global CSS that defines the CSS variables.
- Use semantic utilities backed by theme variables: `bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`, `ring-ring` and so on.
- Avoid raw palette classes (`bg-slate-900`, `text-blue-600`) and arbitrary values (`p-[13px]`, `text-[#333]`) unless the system itself uses them.
- Import components from the project's own library path (for example `@company/ui` or `@/components/ui`). Do not run a fresh `shadcn add` that creates a parallel copy.
- Change appearance through the component's variant definitions (for example `cva`), not by piling overrides into `className`.
- Compose classes with `cn()` (or the project's equivalent) the way existing components do.
- Keep Radix or other headless primitives' accessibility behavior intact; do not replace a Dialog, Popover or Select with a hand-rolled one.

## Embedded runtimes

When the system ships UI into other people's products (widgets, tours, embeds):
- Keep its defaults neutral and expose customization (accent, radius, font, light/dark/auto, custom CSS) instead of imposing the vendor brand.
- Scope styles so nothing leaks into the host, and nothing from the host breaks the component.
- Keep the runtime's size and dependency budget as a hard constraint.

## Hand-off additions

- Component map as built (region to component).
- NEW patterns, with the primitives they are composed from and where they should live.
- System gaps list.
