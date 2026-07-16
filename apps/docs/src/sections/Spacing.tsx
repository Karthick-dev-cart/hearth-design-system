import { tokens } from "@karthickdesign/hearth-tokens";

export function Spacing() {
  const space = tokens.space as Record<string, number>;
  const radius = tokens.radius as Record<string, number>;

  return (
    <section id="spacing" className="doc-section">
      <h2>Spacing &amp; radius</h2>
      <p className="section-intro">
        A single 4px-based scale drives every margin, padding, and gap. Radii scale alongside it so larger
        components read as proportionally "softer."
      </p>

      <h3>Space scale</h3>
      {Object.entries(space).map(([step, px]) => (
        <div className="space-row" key={step}>
          <span className="meta">
            space-{step} · {px}px
          </span>
          <div className="space-bar" style={{ width: Math.max(px, 2) }} />
        </div>
      ))}

      <h3>Radius scale</h3>
      <div className="demo-grid">
        {Object.entries(radius).map(([step, px]) => (
          <div key={step} style={{ textAlign: "center" }}>
            <div
              style={{
                height: 64,
                background: "var(--accent-subtle)",
                border: "1px solid var(--border)",
                borderRadius: px,
              }}
            />
            <p style={{ fontSize: 12, color: "var(--text-tertiary)", fontFamily: "var(--font-family-mono)" }}>
              radius-{step} · {px}px
            </p>
          </div>
        ))}
      </div>

      <h3>Rules</h3>
      <ul>
        <li>Pick spacing from the scale — no arbitrary pixel values in component styles.</li>
        <li><code>sm</code>/<code>md</code> radii suit controls (buttons, inputs); <code>lg</code>/<code>xl</code>
          suit containers (cards, modals). <code>full</code> is reserved for pills and avatars.</li>
        <li>Related elements (icon + label, form field + hint) use <code>2xs</code>–<code>xs</code> gaps;
          unrelated sections need at least <code>xl</code> to read as visually separate.</li>
      </ul>
    </section>
  );
}
