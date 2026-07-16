# Typography

## Families

| Token | Stack | Role |
|---|---|---|
| `--font-family-display` | `'Iowan Old Style', 'Palatino Linotype', Georgia, ui-serif, serif` | Headlines h1–h3, hero copy |
| `--font-family-body` | `Inter, ui-sans-serif, -apple-system, 'Segoe UI', Roboto, sans-serif` | Everything else |
| `--font-family-mono` | `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace` | Code, tokens, technical values |

The serif/sans pairing is what gives the system its editorial-but-functional feel — the serif shouldn't
creep into UI chrome (buttons, labels, form fields, nav) or it starts to feel decorative rather than
structural.

## Scale

11 steps, `xs` (12px) through `6xl` (60px), each with a bundled line-height — see
`packages/tokens/tokens.json` under `font.size`, or the live scale on the docs site. Line-heights are
tuned per size (tighter at large sizes, looser at small) and should not be overridden independently.

## Weights

`regular` (400) for body copy, `medium` (500) for UI labels and emphasis within body text, `semibold`
(600) for headings and button labels, `bold` (700) sparingly, for the rare case semibold isn't enough
contrast.

## Rules

1. **Display face is for headings only** (h1–h3) or short hero/marketing statements. Never for body
   copy, buttons, form labels, or dense UI — serif at small sizes and long line lengths hurts legibility.
2. **Body text floor is `base` (15px).** Anything the user must read to complete a task should not go
   below `sm` (13px), and never below `xs` (12px) even for metadata.
3. **Stay on the scale.** A missing size is a signal the layout needs rethinking — propose a new token
   (see [Contributing](./09-contributing.md)) rather than picking an arbitrary value.
4. **Line length.** Body copy should wrap between 45–75 characters per line (`max-width: 64ch` is a
   reasonable default) — the docs site's `.section-intro` class demonstrates this.
5. **Letter-spacing:** `tight` (-0.01em) on large display text only, to correct for optical looseness.
   Never apply `tight` to body text or anything below `lg` — it hurts legibility at small sizes.
6. **Don't fake bold/italic with CSS transforms** on the display face if the actual font file doesn't
   support them well — fall back to weight or color for emphasis instead.
