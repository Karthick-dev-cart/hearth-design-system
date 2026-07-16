import { useEffect, useState } from "react";
import { Overview } from "./sections/Overview";
import { Colors } from "./sections/Colors";
import { Typography } from "./sections/Typography";
import { Spacing } from "./sections/Spacing";
import { Elevation } from "./sections/Elevation";
import { Components } from "./sections/Components";
import { Rules } from "./sections/Rules";

type ThemeMode = "light" | "dark";

const NAV = [
  ["overview", "Overview"],
  ["colors", "Color"],
  ["typography", "Typography"],
  ["spacing", "Spacing & radius"],
  ["elevation", "Elevation & motion"],
  ["components", "Components"],
  ["rules", "Rules"],
] as const;

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" />
          <span className="brand-name">Hearth</span>
        </div>
        <nav className="nav">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="theme-toggle">
          <button type="button" aria-pressed={theme === "light"} onClick={() => setTheme("light")}>
            Light
          </button>
          <button type="button" aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>
            Dark
          </button>
        </div>
      </aside>
      <main className="content hearth-root">
        <Overview />
        <Colors />
        <Typography />
        <Spacing />
        <Elevation />
        <Components />
        <Rules />
      </main>
    </div>
  );
}
