# Color

## Palette

Two 11-step scales (`50`–`950`):

- **Neutral** — warm, low-saturation gray used for backgrounds, surfaces, borders, and text. Never fully
  desaturated (pure gray reads as cold and clinical against the warm accent).
- **Clay** — terracotta accent used for primary actions, links, selection, and focus.

Plus four semantic pairs, each with a `bg`/`fg`/`border` triplet: `success`, `warning`, `danger`, `info`.

Raw scale values live in `packages/tokens/tokens.json` under `color.neutral` / `color.clay`. **Product
code should never reference these directly** — use the semantic layer below.

## Semantic tokens

| Token | Light | Dark | Use for |
|---|---|---|---|
| `--background` | neutral-50 | neutral-950 | Page background |
| `--surface` | white | neutral-900 | Cards, panels, inputs |
| `--surface-raised` | white | neutral-800 | Modals, popovers |
| `--border` | neutral-200 | neutral-800 | Default dividers |
| `--border-strong` | neutral-300 | neutral-700 | Input borders, emphasis |
| `--text-primary` | neutral-900 | neutral-50 | Headlines, body copy |
| `--text-secondary` | neutral-600 | neutral-300 | Supporting text |
| `--text-tertiary` | neutral-500 | neutral-400 | Metadata, placeholders |
| `--accent` | clay-500 | clay-400 | Primary actions, links |
| `--accent-hover` / `--accent-active` | clay-600 / 700 | clay-300 / 200 | Interaction states |
| `--accent-subtle` | clay-50 | clay-900 | Selected/hover backgrounds |
| `--focus-ring` | clay-400 | clay-400 | Focus outlines |

Semantic tokens automatically remap for dark mode — this is the entire point of using them. Any color
picked outside this table breaks theming.

## Rules

1. **Semantic over raw.** If you find yourself writing `color: #C96442`, stop — use `var(--accent)`.
2. **One accent hue.** Don't introduce a second brand color without a Contributing proposal
   (see [09-contributing.md](./09-contributing.md)) and a documented reason it can't be solved with the
   existing palette.
3. **Contrast floor: WCAG AA.** Body text on `--surface`/`--background` must be ≥ 4.5:1;
   large text (≥24px or 19px bold) and UI icons must be ≥ 3:1. `--text-tertiary` is pre-checked at
   roughly 3:1 against `--surface` — treat it as decorative/metadata only, never as the only carrier of
   required information.
4. **Semantic color pairs don't mix.** `success.fg` only appears on `success.bg` (or `--surface`), never
   on `warning.bg`, etc.
5. **Don't communicate meaning with color alone.** Errors need an icon or text, not just a red border —
   color-blind users and screen readers need a second signal.
6. **Dark mode is not optional per-component.** If a component ships, it ships themed. Test both
   `data-theme="light"` and `data-theme="dark"` before calling a component done.
