# @karthickdesign/hearth-tokens

Design tokens for the **Hearth** design system — the single source of truth for color, typography, spacing, radius, elevation, and motion. Warm neutrals, one deliberate terracotta accent, an editorial serif paired with a clean sans.

Part of the [Hearth design system](https://github.com/Karthick-dev-cart/hearth-design-system). See also [`@karthickdesign/hearth-ui`](https://www.npmjs.com/package/@karthickdesign/hearth-ui), the React component library built on these tokens.

## Install

```bash
npm install @karthickdesign/hearth-tokens
```

## Usage

### CSS custom properties

```css
@import "@karthickdesign/hearth-tokens/css";

.card {
  background: var(--hearth-color-surface-raised);
  border-radius: var(--hearth-radius-md);
  padding: var(--hearth-space-4);
}
```

### JavaScript / TypeScript

```ts
import { tokens } from "@karthickdesign/hearth-tokens";

tokens.color.accent.base; // terracotta
tokens.space[4];
```

## What's inside

- `dist/tokens.css` — every token as a CSS custom property
- `dist/tokens.js` + `dist/tokens.d.ts` — the same tokens as a typed JS object

Tokens are generated from `tokens.json` + `theme.json` in the [repository](https://github.com/Karthick-dev-cart/hearth-design-system/tree/main/packages/tokens); the full written rulebook (color, typography, spacing, accessibility, and more) lives in the repo's [`rules/`](https://github.com/Karthick-dev-cart/hearth-design-system/tree/main/rules) directory.

## License

MIT
