import { useState } from "react";
import { Alert, Avatar, Badge, Button, Card, Checkbox, Input, Switch, Textarea } from "@karthickdesign/hearth-ui";

export function Components() {
  const [loading, setLoading] = useState(false);

  return (
    <section id="components" className="doc-section">
      <h2>Components</h2>
      <p className="section-intro">
        A small, opinionated set of primitives built directly on the tokens above — every color, radius,
        spacing, and shadow value here comes from a CSS variable, not a hardcoded value.
      </p>

      <h3>Button</h3>
      <div className="demo-row">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="primary" isLoading={loading} onClick={() => setLoading((v) => !v)}>
          {loading ? "Loading…" : "Toggle loading"}
        </Button>
        <Button variant="primary" disabled>
          Disabled
        </Button>
      </div>
      <div className="demo-row">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>

      <h3>Form fields</h3>
      <div className="demo-grid">
        <Input label="Email" placeholder="you@example.com" hint="We'll never share it." />
        <Input label="Password" type="password" error="Must be at least 8 characters" />
        <Textarea label="Message" placeholder="Write something…" />
        <div style={{ display: "flex", flexDirection: "column", gap: 12, justifyContent: "center" }}>
          <Checkbox label="Send me updates" defaultChecked />
          <Switch label="Enable notifications" defaultChecked />
        </div>
      </div>

      <h3>Badge</h3>
      <div className="demo-row">
        <Badge tone="neutral">Neutral</Badge>
        <Badge tone="accent">Accent</Badge>
        <Badge tone="success">Success</Badge>
        <Badge tone="warning">Warning</Badge>
        <Badge tone="danger">Danger</Badge>
      </div>

      <h3>Alert</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
        <Alert tone="info" title="Heads up">
          This is an informational message with supporting detail.
        </Alert>
        <Alert tone="success" title="Saved">
          Your changes have been saved successfully.
        </Alert>
        <Alert tone="warning" title="Review needed">
          Something needs your attention before continuing.
        </Alert>
        <Alert tone="danger" title="Something went wrong" onDismiss={() => {}}>
          The request could not be completed. Try again.
        </Alert>
      </div>

      <h3>Card &amp; Avatar</h3>
      <div className="demo-grid">
        <Card>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
            <Avatar name="Karthick D" />
            <div>
              <div style={{ fontWeight: 600 }}>Karthick D</div>
              <div style={{ fontSize: 13, color: "var(--text-tertiary)" }}>Product Designer</div>
            </div>
          </div>
          <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: 14 }}>
            Default card — flat, bordered.
          </p>
        </Card>
        <Card raised interactive>
          <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: 14 }}>
            Raised + interactive card — hover to see elevation change.
          </p>
        </Card>
      </div>

      <h3>Rules</h3>
      <ul>
        <li>Every interactive component must have a visible <code>:focus-visible</code> state — it's built
          into the base styles, don't remove it.</li>
        <li>Disabled states use opacity + <code>cursor: not-allowed</code>, never a color swap that could
          be mistaken for a different variant.</li>
        <li>Loading buttons keep their label position stable (spinner is additive, not a replacement) so
          layout doesn't jump.</li>
        <li>Compose from these primitives before reaching for a one-off component — if a new pattern
          repeats 3+ times, promote it here instead of duplicating it.</li>
      </ul>
    </section>
  );
}
