import { NavLink, useLocation } from "react-router-dom";
import { commands } from "../data/commands.js";
export const docNavigation = [
  {
    label: "DOCUMENTATION",
    links: [
      ["Quick start", "/docs/quick-start/"],
      ["Installation", "/docs/installation/"],
      ["Options", "/docs/options/"],
      ["Display modes", "/docs/display-modes/"],
      ["JSON output", "/docs/json/"],
      ["Interactive mode", "/docs/interactive-mode/"],
      ["Pagination", "/docs/pagination/"],
      ["Errors", "/docs/errors/"],
      ["Compatibility", "/docs/compatibility/"],
    ],
  },
  {
    label: "COMMANDS",
    links: commands.map((c) => [c.label, `/docs/commands/${c.slug}/`]),
  },
];

export function DocNavLinks({ onNavigate, className }) {
  return (
    <nav className={className} aria-label="Documentation pages">
      {docNavigation.map(({ label, links }) => (
        <div className="docNavGroup" key={label}>
          <span className="eyebrow">{label}</span>
          {links.map(([linkLabel, to]) => (
            <NavLink key={to} to={to} onClick={onNavigate}>
              {linkLabel}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );
}

export default function DocSidebar() {
  return (
    <aside className="docSidebar" aria-label="Documentation navigation">
      <DocNavLinks className="desktopDocNav" />
    </aside>
  );
}
