import { tokens } from "@karthickdesign/hearth-tokens";

export function Typography() {
  const sizes = tokens.font.size as Record<string, { value: number; lineHeight: number }>;

  return (
    <section id="typography" className="doc-section">
      <h2>Typography</h2>
      <p className="section-intro">
        A serif display face carries headlines and gives the system its editorial warmth; a neutral sans
        carries everything functional — body copy, labels, controls.
      </p>

      <h3>Families</h3>
      <div className="demo-grid">
        <div>
          <div style={{ fontFamily: tokens.font.family.display, fontSize: 28 }}>Display / Iowan Old Style</div>
          <p style={{ color: "var(--text-tertiary)", fontSize: 13 }}>Headings, hero copy, editorial moments.</p>
        </div>
        <div>
          <div style={{ fontFamily: tokens.font.family.body, fontSize: 20 }}>Body / Inter</div>
          <p style={{ color: "var(--text-tertiary)", fontSize: 13 }}>UI copy, labels, paragraphs, controls.</p>
        </div>
        <div>
          <div style={{ fontFamily: tokens.font.family.mono, fontSize: 18 }}>Mono / JetBrains Mono</div>
          <p style={{ color: "var(--text-tertiary)", fontSize: 13 }}>Code, tokens, technical values.</p>
        </div>
      </div>

      <h3>Scale</h3>
      {Object.entries(sizes).map(([step, { value, lineHeight }]) => (
        <div className="type-row" key={step}>
          <span className="meta">
            {step} · {value}/{lineHeight}
          </span>
          <span style={{ fontSize: value, lineHeight: `${lineHeight}px`, fontFamily: tokens.font.family.body }}>
            Design with intention
          </span>
        </div>
      ))}

      <h3>Rules</h3>
      <ul>
        <li>Use <code>display</code> only for headings level h1–h3, or hero copy. Never for body text or
          UI labels — it hurts legibility at small sizes.</li>
        <li>Body copy defaults to <code>base</code> (15px). Don't drop below <code>xs</code> (12px) for
          anything a user must read to complete a task.</li>
        <li>Stick to the scale. If nothing fits, that's a sign the layout needs rethinking, not a new
          font-size token.</li>
        <li>Line-height is bundled with each size token — don't override it independently, it's tuned per
          size for comfortable reading measure.</li>
      </ul>
    </section>
  );
}
