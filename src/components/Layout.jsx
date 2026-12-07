import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import Disclaimer from "./Disclaimer";

// Inline SVG brand mark: document with checkmark
function BrandLogo() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brandGrad" x1="0" y1="0" x2="36" y2="36">
          <stop offset="0%" stopColor="#0e7490" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="10" fill="url(#brandGrad)" />
      <path
        d="M12 9.5h8.5L24.5 13.5V25a1.5 1.5 0 0 1-1.5 1.5H12A1.5 1.5 0 0 1 10.5 25V11A1.5 1.5 0 0 1 12 9.5Z"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 19.5l2.5 2.5 4.5-5"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Shared layout shell with sticky glass header, mobile sheet, disclaimer, and footer
export default function Layout({ children, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when navigating
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const isDark = theme === "dark";

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand-link">
            <BrandLogo />
            <span>Report Simplifier</span>
          </Link>

          <div className="header-actions">
            <nav className="main-nav" aria-label="Main navigation">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                About &amp; Privacy
              </NavLink>
            </nav>

            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDark}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <>
          <div
            className="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="mobile-nav-sheet"
            className="mobile-nav-sheet"
            aria-label="Mobile navigation"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              About &amp; Privacy
            </NavLink>
          </nav>
        </>
      )}

      <Disclaimer />

      <main className="main-content">
        <div key={location.pathname} className="page-transition">
          {children}
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-privacy">
            Your report is used only to create the explanation and is deleted
            right after processing. Nothing is stored.
          </p>
          <div className="footer-bottom">
            <nav className="footer-links" aria-label="Footer navigation">
              <Link to="/">Home</Link>
              <Link to="/about">About &amp; Privacy</Link>
            </nav>
            <span aria-hidden="true">•</span>
            <span>Made for Portfolio Building Projects 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
