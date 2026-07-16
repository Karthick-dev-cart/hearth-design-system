# Elevation & Motion

## Shadows

Warm-tinted (rgba of neutral-900, not pure black) so shadows read as part of the same palette rather than
a generic drop-shadow. Four steps: `sm`, `md`, `lg`, `xl`, plus a dedicated `focus` shadow used for focus
rings (a soft clay-colored glow, not a shadow in the elevation sense).

| Token | Use |
|---|---|
| `shadow-sm` | Subtle separation — dropdown items, chips on hover |
| `shadow-md` | Raised cards, popovers |
| `shadow-lg` | Dropdowns, tooltips, floating panels |
| `shadow-xl` | Modals, the highest floating layer |

## Motion

| Duration | Value | Use |
|---|---|---|
| `instant` | 0ms | State changes with no transition (e.g. color-only swaps some browsers judder) |
| `fast` | 100ms | Hover, focus-ring appearance |
| `base` | 150ms | Default — buttons, toggles, small state changes |
| `moderate` | 200ms | Panels, dropdowns opening/closing |
| `slow` | 300ms | Modals, larger surface transitions |
| `slower` | 500ms | Loading spinners, intentionally slow/ambient motion only |

Easing curves: `standard` (default, symmetric ease-in-out), `decelerate` (entering elements — starts
fast, settles), `accelerate` (exiting elements — starts slow, speeds off), `emphasized` (for motion that
should draw attention, used sparingly).

## Rules

1. **Elevation implies hierarchy, not decoration.** Only floating/overlaying elements get a shadow.
   Static in-flow content (a card in a list) uses a border, not a shadow, unless it's also interactive
   (see `Card`'s `raised` prop).
2. **Motion is functional, not decorative.** Every transition should communicate a state change (opening,
   closing, reordering) — don't add motion "to make it feel nice" without a specific state it's
   clarifying.
3. **Respect `prefers-reduced-motion`.** Transitions are the first thing to strip; layout and
   functionality must never depend on an animation completing.
4. **Enter fast, exit faster (or equal).** Entering elements should feel responsive (`fast`/`base`);
   exiting elements can be quicker still — lingering exits feel like lag.
5. **z-index only from the scale** (`packages/tokens/tokens.json` → `zIndex`) — never a one-off `9999`.
