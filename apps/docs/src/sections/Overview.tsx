export function Overview() {
  return (
    <section id="overview" className="doc-section">
      <h2 style={{ fontSize: 44 }}>Hearth</h2>
      <p className="section-intro" style={{ fontSize: 18, maxWidth: "56ch" }}>
        A Claude-inspired design system: warm neutral surfaces, one deliberate accent, an editorial serif
        for headlines, and a small set of accessible primitives built directly on tokens.
      </p>
      <div className="demo-row" style={{ gap: 24 }}>
        <div>
          <strong>Tokens</strong>
          <div style={{ fontSize: 13, color: "var(--text-tertiary)" }}>packages/tokens</div>
        </div>
        <div>
          <strong>Components</strong>
          <div style={{ fontSize: 13, color: "var(--text-tertiary)" }}>packages/ui</div>
        </div>
        <div>
          <strong>Rules</strong>
          <div style={{ fontSize: 13, color: "var(--text-tertiary)" }}>rules/*.md</div>
        </div>
      </div>
      <p style={{ color: "var(--text-secondary)", maxWidth: "64ch" }}>
        Start with <a href="#colors">Color</a> and <a href="#typography">Typography</a> to see the raw
        tokens, then <a href="#components">Components</a> for the primitives built on top of them, and{" "}
        <a href="#rules">Rules</a> for the full written guidance — principles, accessibility standards,
        voice &amp; content, and how to contribute a change.
      </p>
    </section>
  );
}
