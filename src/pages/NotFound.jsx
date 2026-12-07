import { Link } from "react-router-dom";
import { Home } from "lucide-react";

function NotFoundIllustration() {
  return (
    <svg
      className="state-illustration"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="52" fill="var(--disclaimer-bg)" />
      <rect
        x="32"
        y="30"
        width="56"
        height="60"
        rx="12"
        fill="var(--bg-glass-strong)"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      <path
        d="M52 54c0-4.4 3.6-8 8-8s8 3.6 8 8c0 3.2-2 5.4-4.5 6.8-1.8 1-2.5 2-2.5 4.2"
        stroke="var(--teal-500)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="61" cy="73" r="2.2" fill="var(--teal-500)" />
    </svg>
  );
}

// Friendly 404 route fallback
export default function NotFound() {
  return (
    <div className="container page-pad">
      <section className="glass-card state-card">
        <NotFoundIllustration />
        <h1 className="state-title">Page not found</h1>
        <p className="state-message">
          We couldn&apos;t find the page you were looking for. Return home to
          upload a lab report or learn how this tool works.
        </p>
        <Link to="/" className="btn btn-primary">
          <Home size={17} aria-hidden="true" />
          <span>Back to home</span>
        </Link>
      </section>
    </div>
  );
}
