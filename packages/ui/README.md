# @karthickdesign/hearth-ui

React component library for the **Hearth** design system — a small set of accessible primitives styled entirely from [`@karthickdesign/hearth-tokens`](https://www.npmjs.com/package/@karthickdesign/hearth-tokens). Warm neutrals, one deliberate terracotta accent, an editorial serif paired with a clean sans.

Part of the [Hearth design system](https://github.com/Karthick-dev-cart/hearth-design-system).

## Install

```bash
npm install @karthickdesign/hearth-ui
```

Requires React 18 (`react` and `react-dom` are peer dependencies).

## Usage

Import the stylesheet once (it includes the design tokens), then use the components:

```tsx
import "@karthickdesign/hearth-ui/style.css";
import { Button, Card, Input } from "@karthickdesign/hearth-ui";

export function Example() {
  return (
    <Card>
      <Input label="Email" type="email" />
      <Button>Send</Button>
    </Card>
  );
}
```

## Components

Alert · Avatar · Badge · Button · Card · Checkbox · Input · Switch · Textarea

All components ship TypeScript types and follow the Hearth accessibility rules (focus states, contrast, reduced motion). The full rulebook and a live style guide live in the [repository](https://github.com/Karthick-dev-cart/hearth-design-system).

## License

MIT
