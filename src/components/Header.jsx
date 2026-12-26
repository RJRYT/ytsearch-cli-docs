import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";
import { SITE } from "../data/routes.js";
import { DocNavLinks } from "./DocSidebar.jsx";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const closeButtonRef = useRef(null);
  const normalizedPath = pathname.replace(/\/+$/, "");
  const isDocsPage =
    normalizedPath === "/docs" || normalizedPath.startsWith("/docs/");

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="siteHeader">
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brandMark">▶</span>
          <span>YTSearch</span>
          <b>CLI</b>
        </Link>
        <nav className="mainNav" aria-label="Primary navigation">
          <Link to="/docs/" onClick={() => setMenuOpen(false)}>
            Docs
          </Link>
          <Link to="/guides/" onClick={() => setMenuOpen(false)}>
            Guides
          </Link>
          <Link to="/changelog/" onClick={() => setMenuOpen(false)}>
            Changelog
          </Link>
          <Link to="/faq/" onClick={() => setMenuOpen(false)}>
            FAQ
          </Link>
        </nav>
        <div className="headerActions">
          <ThemeToggle />
          <a
            className="githubLink"
            href={SITE.repository}
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <button
            className="mobileMenuToggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="hamburgerIcon" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>
      {menuOpen && (
        <div className="mobileNavOverlay">
          <button
            className="mobileNavBackdrop"
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          />
          <aside
            className="mobileNavDrawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="mobileNavHeader">
              <span className="eyebrow">NAVIGATION</span>
              <button
                ref={closeButtonRef}
                className="mobileNavClose"
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                ×
              </button>
            </div>
            <nav className="mobilePrimaryNav" aria-label="Primary navigation">
              <Link to="/docs/" onClick={() => setMenuOpen(false)}>
                Docs
              </Link>
              <Link to="/guides/" onClick={() => setMenuOpen(false)}>
                Guides
              </Link>
              <Link to="/changelog/" onClick={() => setMenuOpen(false)}>
                Changelog
              </Link>
              <Link to="/faq/" onClick={() => setMenuOpen(false)}>
                FAQ
              </Link>
              <a href={SITE.repository} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </nav>
            {isDocsPage && (
              <DocNavLinks
                className="drawerDocNav"
                onNavigate={() => setMenuOpen(false)}
              />
            )}
          </aside>
        </div>
      )}
    </>
  );
}
