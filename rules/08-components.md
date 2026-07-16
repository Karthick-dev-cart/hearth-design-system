# Components

Live, interactive versions of everything below are on the docs site's Components section. This page is
the usage contract each one is held to.

## Button

- Variants: `primary` (one per view — the single most important action), `secondary` (alternative
  actions), `ghost` (low-emphasis/tertiary), `danger` (destructive, always paired with a confirming
  step for irreversible actions).
- Sizes: `sm` / `md` (default) / `lg`. Don't mix sizes within a single action row.
- `isLoading` keeps the label visible and adds a spinner — never swap the label for a bare spinner, it
  causes layout shift and loses context.
- Disabled buttons still need a reason discoverable nearby (hint text, tooltip) — don't disable silently.

## Input / Textarea

- Always pass `label` — placeholder text is not a substitute for a label (it disappears on input and
  fails accessibility guidelines).
- `hint` for guidance before the user has acted; `error` replaces `hint` once validation fails. Never
  show both at once.
- Validate on blur or submit, not on every keystroke — keystroke-level validation reads as nagging.

## Checkbox / Switch

- `Checkbox` for choices that take effect on form submit (or as part of a multi-select list).
- `Switch` for settings that take effect immediately on toggle. If flipping it doesn't do anything until
  a "Save" button is pressed elsewhere, it should be a `Checkbox`, not a `Switch`.

## Badge

- `neutral` — default/informational status. `accent` — matches current selection/highlight.
  `success`/`warning`/`danger` — status semantics only, not decoration. Don't use `danger` for anything
  that isn't actually a problem.
- Keep badge text to one or two words — it's a label, not a sentence.

## Card

- Default (flat, bordered) for static content grouped in a list or grid.
- `raised` for content that should visually separate from a busy background (dashboards, modals).
- `interactive` only when the whole card is a single click target — if it contains its own buttons/links,
  reconsider whether the outer card needs to be clickable too (nested interactive targets are an a11y and
  UX smell).

## Alert

- `info`/`success`/`warning`/`danger` map 1:1 to the semantic color tokens — don't reach for `danger` to
  mean "important," only "something failed or is destructive."
- `title` is optional but recommended for anything actionable; body text should tell the user what to do
  next, per [Voice & Content](./07-voice-content.md).
- `onDismiss` only for alerts the user caused or can safely ignore — persistent system/account-level
  warnings should not be dismissible.

## Avatar

- `src` first, falls back to initials automatically — always pass `name` even when `src` is set, it's
  used for the `alt` text.
- Sizes: `sm` (lists, comments), `md` (default — cards, headers), `lg` (profile pages).

## General

- Every component spreads native HTML attributes through (`{...rest}`) — extend behavior via standard
  props (`onClick`, `aria-*`, `data-*`) rather than forking the component.
- Components never hardcode color/spacing/radius/shadow — everything traces to a CSS variable from
  `packages/tokens`. If you're tempted to hardcode a value while building a new component, that's the
  signal to add a token instead.
