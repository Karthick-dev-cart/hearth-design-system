const shadows = ["sm", "md", "lg", "xl"] as const;
const durations = [
  ["fast", "100ms", "Micro-feedback: hover, focus-ring"],
  ["base", "150ms", "Default: buttons, toggles"],
  ["moderate", "200ms", "Panels, dropdowns opening"],
  ["slow", "300ms", "Modals, larger surfaces"],
] as const;

export function Elevation() {
  return (
    <section id="elevation" className="doc-section">
      <h2>Elevation &amp; motion</h2>
      <p className="section-intro">
        Shadows are tinted warm (not pure black) to match the neutral palette, and read as distance —
        higher elevation for more transient/important surfaces. Motion is quick and purposeful, never
        decorative.
      </p>

      <h3>Shadow scale</h3>
      <div className="elevation-grid">
        {shadows.map((step) => (
          <div className="elevation-card" key={step} style={{ boxShadow: `var(--shadow-${step})` }}>
            shadow-{step}
          </div>
        ))}
      </div>

      <h3>Duration &amp; easing</h3>
      <ul>
        {durations.map(([step, ms, desc]) => (
          <li key={step}>
            <code>{step}</code> ({ms}) — {desc}
          </li>
        ))}
      </ul>

      <h3>Rules</h3>
      <ul>
        <li>Elevation implies hierarchy — don't apply a shadow to a static, non-floating element just for
          decoration.</li>
        <li>Default to the <code>standard</code> easing curve. Use <code>decelerate</code> for things
          entering the screen and <code>accelerate</code> for things leaving.</li>
        <li>Respect <code>prefers-reduced-motion</code>: transitions should be the first thing stripped,
          never the layout.</li>
      </ul>
    </section>
  );
}
