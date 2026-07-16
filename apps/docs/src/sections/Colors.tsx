import { tokens } from "@karthickdesign/hearth-tokens";

function Scale({ name, scale }: { name: string; scale: Record<string, string> }) {
  return (
    <>
      <h3 style={{ textTransform: "capitalize" }}>{name}</h3>
      <div className="swatch-grid">
        {Object.entries(scale).map(([step, hex]) => (
          <div className="swatch" key={step}>
            <div className="swatch-color" style={{ background: hex }} />
            <div className="swatch-label">
              <span className="name">{step}</span>
              <span className="hex">{hex}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

const semantic = tokens.color as Record<string, any>;
const semanticGroups = ["success", "warning", "danger", "info"] as const;

export function Colors() {
  return (
    <section id="colors" className="doc-section">
      <h2>Color</h2>
      <p className="section-intro">
        Hearth uses a warm, low-saturation neutral scale so surfaces feel calm rather than clinical, paired
        with Clay — a terracotta accent — for anything that needs to draw the eye: primary actions, links,
        focus states.
      </p>

      <Scale name="neutral" scale={tokens.color.neutral} />
      <Scale name="clay (accent)" scale={tokens.color.clay} />

      <h3>Semantic</h3>
      <div className="swatch-grid">
        {semanticGroups.map((key) => (
          <div className="swatch" key={key}>
            <div className="swatch-color" style={{ background: semantic[key].bg }} />
            <div className="swatch-label">
              <span className="name" style={{ textTransform: "capitalize" }}>
                {key}
              </span>
              <span className="hex">{semantic[key].fg}</span>
            </div>
          </div>
        ))}
      </div>

      <h3>Rules</h3>
      <ul>
        <li>Never use raw neutral or clay hex values in product code — always reference the semantic token
          (<code>--text-primary</code>, <code>--accent</code>, …) so themes stay swappable.</li>
        <li><strong>Clay 500</strong> is the only accent used for primary actions. Don't introduce a second
          brand hue without updating this page.</li>
        <li>Text on <code>--surface</code> must hit at least 4.5:1 contrast. <code>text-primary</code> and
          <code> text-secondary</code> are pre-checked against both themes — <code>text-tertiary</code> is
          for supporting text only, never body copy.</li>
        <li>Semantic colors (success/warning/danger/info) always pair a token's <code>bg</code> with its own
          <code> fg</code>/<code>border</code> — don't mix pairs across categories.</li>
      </ul>
    </section>
  );
}
