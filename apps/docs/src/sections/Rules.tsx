import { useMemo, useState } from "react";
import { marked } from "marked";

import principles from "../../../../rules/01-principles.md?raw";
import color from "../../../../rules/02-color.md?raw";
import typography from "../../../../rules/03-typography.md?raw";
import spacing from "../../../../rules/04-spacing-layout.md?raw";
import elevation from "../../../../rules/05-elevation-motion.md?raw";
import accessibility from "../../../../rules/06-accessibility.md?raw";
import voice from "../../../../rules/07-voice-content.md?raw";
import components from "../../../../rules/08-components.md?raw";
import contributing from "../../../../rules/09-contributing.md?raw";

const DOCS: Record<string, string> = {
  Principles: principles,
  Color: color,
  Typography: typography,
  "Spacing & Layout": spacing,
  "Elevation & Motion": elevation,
  Accessibility: accessibility,
  "Voice & Content": voice,
  Components: components,
  Contributing: contributing,
};

export function Rules() {
  const [active, setActive] = useState("Principles");
  const html = useMemo(() => marked.parse(DOCS[active], { async: false }) as string, [active]);

  return (
    <section id="rules" className="doc-section">
      <h2>Rules</h2>
      <p className="section-intro">
        The full written rulebook — source files live in <code>rules/*.md</code> and are versioned
        alongside the tokens and components they describe.
      </p>

      <div className="rule-tabs">
        {Object.keys(DOCS).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={active === name}
            onClick={() => setActive(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="markdown" dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  );
}
