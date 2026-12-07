import { NavLink, Link } from "react-router-dom";
import Disclaimer from "./Disclaimer";

// Shared page shell with header, permanent disclaimer, main content, and footer
export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand-link">
            <span aria-hidden="true">🩺</span>
            <span>Report Simplifier</span>
          </Link>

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
        </div>
      </header>

      <Disclaimer />

      <main className="main-content">
        <div className="container">{children}</div>
      </main>

      <footer className="site-footer">
        <p className="footer-text">
          Your report is used only to create the explanation and is deleted
          right after processing. Nothing is stored.
        </p>
      </footer>
    </div>
  );
}

