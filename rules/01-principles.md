# Principles

Hearth is a design system for calm, trustworthy products. It borrows the warmth and restraint of
Claude's product design — soft neutral surfaces, a single confident accent color, generous whitespace,
serif headlines paired with a clean sans body — while remaining its own, independently-named system with
its own token values, rules, and license to diverge.

## 1. Calm by default

Interfaces should feel quiet until the user needs them to speak. Reach for the accent color, a shadow, or
motion only when something genuinely needs attention. If everything is emphasized, nothing is.

## 2. One accent, used deliberately

Clay (the terracotta accent) means "this is the primary action" or "this is active/selected." It should
never appear more than once or twice in a single view outside of that meaning. Don't recolor icons,
dividers, or decorative elements with it just because it's the brand color.

## 3. Content leads, chrome follows

Padding, borders, and containers exist to support content, not to compete with it. When in doubt, remove
a border before adding one — spacing alone is often enough to separate sections.

## 4. Consistent before clever

Reuse an existing token or component before inventing a new one. A slightly-imperfect fit from the
existing system is usually better for the product, long-term, than a bespoke one-off. See
[Contributing](./09-contributing.md) for the process to propose a genuinely new pattern.

## 5. Accessible is not optional

Every rule in this system assumes WCAG 2.1 AA as the floor, not the target. Contrast ratios, focus
states, and semantic markup are load-bearing parts of the system, not finishing touches. See
[Accessibility](./06-accessibility.md).

## 6. Systemized, not centralized

Tokens are the single source of truth (`packages/tokens/tokens.json`). Components consume tokens; they
never hardcode a color, spacing value, radius, or shadow. If a value isn't in the token set, that's a
signal to add it there first — not to inline it.

## How this rulebook is organized

- [Color](./02-color.md) — palette, semantic tokens, contrast rules
- [Typography](./03-typography.md) — type families, scale, usage
- [Spacing & Layout](./04-spacing-layout.md) — spacing scale, grid, radius
- [Elevation & Motion](./05-elevation-motion.md) — shadows, duration, easing
- [Accessibility](./06-accessibility.md) — contrast, focus, semantics, motion
- [Voice & Content](./07-voice-content.md) — writing UI copy
- [Components](./08-components.md) — usage rules per component
- [Contributing](./09-contributing.md) — how to add or change the system
