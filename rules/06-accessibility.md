# Accessibility

WCAG 2.1 AA is the floor for everything in this system — not an audit step at the end.

## Contrast

- Body text ≥ 4.5:1 against its background.
- Large text (≥24px, or ≥19px bold) and meaningful icons ≥ 3:1.
- `--text-tertiary` is pre-checked around 3:1 — treat as decorative/metadata, never the sole carrier of
  required information (labels, error text, required-field markers all use `--text-primary`/`-secondary`
  or a semantic color).
- Check both light and dark theme — a pairing that passes in one can fail in the other.

## Focus

- Every interactive element must have a visible `:focus-visible` state. The base styles apply
  `--shadow-focus` (a clay-colored ring) automatically via `.hearth-root :focus-visible` — don't strip it
  with `outline: none` unless you're replacing it with an equivalent.
- Focus order follows visual/DOM order. If you use CSS to reorder elements visually (flex `order`, grid
  placement), verify tab order still makes sense.
- Never trap focus outside of an intentional modal/dialog pattern, and always return focus to the
  triggering element on close.

## Semantics

- Use native elements first: `<button>` not `<div onClick>`, `<label>` associated with its input via
  `htmlFor`/`id` (see `Input`/`Checkbox`/`Switch` — all wire this up automatically).
- Form errors are linked via `aria-describedby` and flagged with `aria-invalid` — see `Input`'s
  implementation for the pattern to copy.
- `Switch` uses `role="switch"` on a native checkbox, not a custom div — screen readers announce
  on/off state correctly this way.
- Icon-only controls need an `aria-label`. Decorative icons (paired with visible text) get
  `aria-hidden="true"` — see `Alert`'s icon handling.
- Live regions (`role="alert"`, `aria-live`) only for content that actually changes after load — using
  them on static content causes screen readers to announce on every re-render.

## Motion & input

- Respect `prefers-reduced-motion: reduce` — disable non-essential transitions, not layout.
- Every mouse interaction needs a keyboard equivalent. If a feature only works via drag or hover, it's
  not done.
- Touch targets ≥ 24×24px (WCAG 2.1 AA), 44×44px recommended for primary mobile actions.

## Process

- New components are checked with a keyboard-only pass and a screen reader spot-check (NVDA/VoiceOver)
  before merging — see [Contributing](./09-contributing.md).
- When in doubt, favor the more accessible option even if it's more work. This system does not ship
  "we'll fix accessibility later" components.
