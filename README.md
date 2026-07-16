# Hearth Design System

[![@karthickdesign/hearth-tokens](https://img.shields.io/npm/v/%40karthickdesign%2Fhearth-tokens?label=%40karthickdesign%2Fhearth-tokens)](https://www.npmjs.com/package/@karthickdesign/hearth-tokens)
[![@karthickdesign/hearth-ui](https://img.shields.io/npm/v/%40karthickdesign%2Fhearth-ui?label=%40karthickdesign%2Fhearth-ui)](https://www.npmjs.com/package/@karthickdesign/hearth-ui)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A Claude-inspired design system: warm neutral tokens, one deliberate terracotta accent, an editorial
serif paired with a clean sans, and a small set of accessible React primitives built directly on top.

## Install from npm

```bash
npm install @karthickdesign/hearth-ui
```

```tsx
import "@karthickdesign/hearth-ui/style.css";
import { Button, Card, Input } from "@karthickdesign/hearth-ui";
```

Tokens only (CSS custom properties + typed JS object):

```bash
npm install @karthickdesign/hearth-tokens
```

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
