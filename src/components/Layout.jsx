import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  HelpCircle,
  Menu,
  Moon,
  SlidersHorizontal,
  Sun,
  X,
} from "lucide-react";
import Disclaimer from "./Disclaimer";
import FlowProgress from "./FlowProgress";
import { useLanguage } from "../i18n/LanguageProvider";

// Inline SVG: glowing document with pulse wave
function BrandLogo() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brandOrbGrad" x1="0" y1="0" x2="36" y2="36">
          <stop offset="0%" stopColor="#0e7490" />
          <stop offset="55%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="11" fill="url(#brandOrbGrad)" />
      <path
        d="M11 8.5h9l5 5v12.5a1.5 1.5 0 0 1-1.5 1.5H11a1.5 1.5 0 0 1-1.5-1.5V10A1.5 1.5 0 0 1 11 8.5Z"
        stroke="#ffffff"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 20h2.5l1.6-3.2 2 6.4 1.6-3.2h2.8"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Layout({
  children,
  resolvedTheme,
  themeMode,
  onSetThemeMode,
  onQuickToggleTheme,
  textSize,
  onSetTextSize,
  reduceEffects,
  onToggleReduceEffects,
  flowStep,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  const actionsRef = useRef(null);
  const location = useLocation();

  // Close menus/popovers on route change
  useEffect(() => {
    setMenuOpen(false);
    setA11yOpen(false);
    setHelpOpen(false);
  }, [location.pathname]);

  // Close popovers and mobile menu on Escape or outside click
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setA11yOpen(false);
        setHelpOpen(false);
      }
    }

    function handlePointerDown(event) {
      if (actionsRef.current && !actionsRef.current.contains(event.target)) {
        setA11yOpen(false);
        setHelpOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  const isDark = resolvedTheme === "dark";
  const showFlowCue =
    location.pathname === "/" || location.pathname === "/results";
  const activeFlowStep =
    location.pathname === "/results" ? 3 : showFlowCue ? flowStep : null;

  return (
    <>
      {/* Aurora background + radial-faded dot grid (2 orbs for 60fps budget) */}
      <div className="aurora-backdrop" aria-hidden="true">
        <div className="dot-grid-layer" />
        <div className="aurora-orb aurora-orb-1" />
        <div className="aurora-orb aurora-orb-2" />
      </div>

      <div className="app-shell">
        <div className="header-dock">
          <header className="floating-header">
            <Link to="/" className="brand-link">
              <BrandLogo />
              <span>Report Simplifier</span>
            </Link>

            <div className="header-actions" ref={actionsRef}>
              <label className="language-picker" aria-label="Language">
                <span className="language-picker-label">Language</span>
                <select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label="Language">
                  <option value="en">English</option>
                  <option value="hi">हिन्दी</option>
                  <option value="kn">ಕನ್ನಡ</option>
                  <option value="bn">বাংলা</option>
                </select>
              </label>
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

              {/* Accessibility toolbar button */}
              <button
                type="button"
                className={
                  a11yOpen ? "icon-btn icon-btn-active" : "icon-btn"
                }
                onClick={() => {
                  setA11yOpen((prev) => !prev);
                  setHelpOpen(false);
                  setMenuOpen(false);
                }}
                aria-expanded={a11yOpen}
                aria-haspopup="dialog"
                aria-label="Display and accessibility settings"
                title="Text size, theme, and effects"
              >
                <SlidersHorizontal size={18} aria-hidden="true" />
              </button>

              {/* Keyboard shortcuts "?" button */}
              <button
                type="button"
                className={
                  helpOpen
                    ? "icon-btn shortcut-help-btn icon-btn-active"
                    : "icon-btn shortcut-help-btn"
                }
                onClick={() => {
                  setHelpOpen((prev) => !prev);
                  setA11yOpen(false);
                  setMenuOpen(false);
                }}
                aria-expanded={helpOpen}
                aria-haspopup="dialog"
                aria-label="Keyboard shortcuts"
                title="Keyboard shortcuts"
              >
                <HelpCircle size={18} aria-hidden="true" />
              </button>

              {/* Quick Sun/Moon toggle */}
              <button
                type="button"
                className="icon-btn"
                onClick={onQuickToggleTheme}
                aria-label={
                  isDark ? "Switch to light mode" : "Switch to dark mode"
                }
                aria-pressed={isDark}
                title={isDark ? "Switch to light mode (T)" : "Switch to dark mode (T)"}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {/* Mobile hamburger */}
              <button
                type="button"
                className="icon-btn mobile-menu-btn"
                onClick={() => {
                  setMenuOpen((prev) => !prev);
                  setA11yOpen(false);
                  setHelpOpen(false);
                }}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-sheet"
                aria-label={
                  menuOpen ? "Close navigation menu" : "Open navigation menu"
                }
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

              {/* Accessibility Settings Popover */}
              {a11yOpen && (
                <div
                  className="popover-panel"
                  role="dialog"
                  aria-label="Display and accessibility settings"
                >
                  <div className="popover-header">
                    <h2 className="popover-title">Reading comfort</h2>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setA11yOpen(false)}
                      aria-label="Close settings"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="popover-group">
                    <span className="popover-label">Text size</span>
                    <div
                      className="segmented-mini"
                      role="group"
                      aria-label="Text size"
                    >
                      {[
                        { id: "sm", label: "A-" },
                        { id: "md", label: "A" },
                        { id: "lg", label: "A+" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          className={
                            textSize === opt.id
                              ? "segmented-mini-btn active"
                              : "segmented-mini-btn"
                          }
                          aria-pressed={textSize === opt.id}
                          onClick={() => onSetTextSize(opt.id)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="popover-group">
                    <span className="popover-label">Theme</span>
                    <div
                      className="segmented-mini"
                      role="group"
                      aria-label="Theme mode"
                    >
                      {[
                        { id: "light", label: "Light" },
                        { id: "dark", label: "Dark" },
                        { id: "auto", label: "Auto" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          className={
                            themeMode === opt.id
                              ? "segmented-mini-btn active"
                              : "segmented-mini-btn"
                          }
                          aria-pressed={themeMode === opt.id}
                          onClick={() => onSetThemeMode(opt.id)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="toggle-switch-row"
                    role="switch"
                    aria-checked={reduceEffects}
                    onClick={onToggleReduceEffects}
                  >
                    <span className="toggle-switch-text">
                      <span className="toggle-switch-title">
                        Reduce effects
                      </span>
                      <span className="toggle-switch-desc">
                        Turns off motion, blur &amp; tilt
                      </span>
                    </span>
                    <span
                      className={
                        reduceEffects ? "switch-pill on" : "switch-pill"
                      }
                      aria-hidden="true"
                    >
                      <span className="switch-knob" />
                    </span>
                  </button>
                </div>
              )}

              {/* Keyboard Shortcuts Popover */}
              {helpOpen && (
                <div
                  className="popover-panel"
                  role="dialog"
                  aria-label="Keyboard shortcuts"
                >
                  <div className="popover-header">
                    <h2 className="popover-title">Keyboard shortcuts</h2>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setHelpOpen(false)}
                      aria-label="Close keyboard shortcuts"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <ul className="shortcut-list">
                    <li className="shortcut-row">
                      <span>Choose a file</span>
                      <kbd className="kbd-chip">U</kbd>
                    </li>
                    <li className="shortcut-row">
                      <span>Toggle light / dark</span>
                      <kbd className="kbd-chip">T</kbd>
                    </li>
                    <li className="shortcut-row">
                      <span>Close menus &amp; popovers</span>
                      <kbd className="kbd-chip">Esc</kbd>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </header>
        </div>

        {/* Mobile Nav Sheet */}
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

        {showFlowCue && <FlowProgress currentStep={activeFlowStep} />}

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
    </>
  );
}
