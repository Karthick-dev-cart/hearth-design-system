# Spacing & Layout

## Space scale

A single 4px-rooted, t-shirt-sized scale — `none` (0) through `5xl` (128px). See `packages/tokens/tokens.json`
under `space`, or the live bars on the docs site.

| Token | px | Typical use |
|---|---|---|
| `3xs` | 2 | Icon-to-glyph micro gaps |
| `2xs` | 4 | Tight inline gaps (icon + label) |
| `xs` | 8 | Compact control padding |
| `sm` | 12 | Default control padding, form field gaps |
| `md` | 16 | Default component padding |
| `lg` | 24 | Card padding, section gaps within a group |
| `xl` | 32 | Gaps between unrelated groups |
| `2xl`–`5xl` | 48–128 | Page-level section rhythm |

## Radius scale

`none`, `sm` (6px), `md` (10px), `lg` (16px), `xl` (24px), `2xl` (32px), `full` (9999px).

- `sm`/`md` — controls: buttons, inputs, checkboxes, badges' corners if not pill-shaped.
- `lg`/`xl` — containers: cards, modals, popovers.
- `full` — pills, avatars, dots, switches.

Larger surfaces generally take proportionally larger radii — a full-width modal at `sm` radius reads as a
mistake, not a choice.

## Breakpoints

`sm` 480 / `md` 768 / `lg` 1024 / `xl` 1280 / `2xl` 1536 (px, min-width).

## Rules

1. **No arbitrary pixel values.** Every margin, padding, and gap comes from the space scale. If nothing
   fits, that's a signal — see [Contributing](./09-contributing.md).
2. **Proximity implies relationship.** Elements that belong together (label + input, icon + text) use
   `2xs`–`xs`; elements that are merely nearby but unrelated need `xl`+ to read as separate groups.
3. **Radius pairs with elevation.** As a component's shadow/elevation increases, its radius should not
   decrease — sharp corners read as "flat/inline," soft corners read as "floating."
4. **Don't nest cards inside cards** using the same radius/padding — it reads as accidental rather than
   intentional. If nesting is unavoidable, the inner container should use a smaller radius and no shadow.
5. **Mobile-first.** Author base styles for the smallest breakpoint, layer `min-width` media queries
   upward — never the reverse.
