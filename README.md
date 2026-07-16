# Hearth Design System

A Claude-inspired design system: warm neutral tokens, one deliberate terracotta accent, an editorial
serif paired with a clean sans, and a small set of accessible React primitives built directly on top.

```
packages/tokens/   source of truth (tokens.json + theme.json) -> generates CSS variables + JS
packages/ui/        React component library, styled entirely from tokens
apps/docs/          the style guide site (tokens, components, and the full rulebook, live)
rules/               the written rulebook (principles, color, type, spacing, motion,
                      accessibility, voice & content, component usage, contributing)
```

## Getting started

```bash
npm install
npm run tokens:build   # generate packages/tokens/dist from tokens.json
npm run dev             # start the docs/style-guide site
```

Open the printed local URL — the site covers Overview, Color, Typography, Spacing, Elevation & Motion,
Components, and the full Rules text.
