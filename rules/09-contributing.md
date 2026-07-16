# Contributing

## Repo layout

```
packages/tokens/   source of truth — tokens.json + theme.json, builds to dist/tokens.css + tokens.js
packages/ui/        React components, consume tokens only via CSS variables
apps/docs/          the style guide site (this is also the visual regression check)
rules/               this rulebook
```

## Changing a token

1. Edit `packages/tokens/tokens.json` (primitives) or `theme.json` (semantic light/dark mapping).
2. Run `npm run tokens:build` — regenerates `dist/tokens.css` and `dist/tokens.js`.
3. Check the docs site (`npm run dev`) for every section the token touches — color changes in particular
   ripple across every component.
4. Update the relevant `rules/*.md` page if the change affects guidance, not just the value.

## Adding a component

A new component belongs in `packages/ui` when a pattern has repeated **three or more times** across
real product usage — not before. Before adding one:

1. Check `rules/08-components.md` and the docs site — confirm the need isn't already covered by
   composing existing primitives.
2. Build it using only semantic CSS variables (`var(--accent)`, `var(--space-md)`, …) — never a raw hex
   or pixel value.
3. Support both themes (`data-theme="light"`/`"dark"`) — verify visually in the docs site.
4. Meet the accessibility bar in `rules/06-accessibility.md`: keyboard operable, visible focus state,
   correct semantics, checked with a screen reader.
5. Add it to the docs site's Components section with at least one example per variant/state.
6. Document its usage rules in `rules/08-components.md`.

## Changing an existing component

- Don't introduce a breaking prop change without updating every usage in `apps/docs` in the same change.
- Visual changes should be checked in both themes and at `sm` and `lg` breakpoints minimum.

## Review checklist

- [ ] No hardcoded color/spacing/radius/shadow values — everything through a token
- [ ] Works in light and dark theme
- [ ] Keyboard operable, visible focus state
- [ ] Correct semantic HTML / ARIA
- [ ] Docs site updated with a live example
- [ ] Relevant `rules/*.md` page updated if guidance changed
