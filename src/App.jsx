import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";

const Home = lazy(() => import("./pages/Home"));
const Results = lazy(() => import("./pages/Results"));
const About = lazy(() => import("./pages/About"));
const NotFound = lazy(() => import("./pages/NotFound"));

const ROUTE_TITLES = {
  "/": "Report Simplifier — Understand your lab report",
  "/results": "Your Results — Report Simplifier",
  "/about": "About & Privacy — Report Simplifier",
};

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  if (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    document.title =
      ROUTE_TITLES[pathname] || "Page Not Found — Report Simplifier";
  }, [pathname]);

  return null;
}

function PageFallback() {
  return (
    <div className="container page-pad" aria-busy="true">
      <div className="card skeleton-card">
        <div className="skeleton-line tall" />
        <div className="skeleton-line medium" />
        <div className="skeleton-line short" />
      </div>
    </div>
  );
}

export default function App() {
  // Keep analysis results strictly in memory (never localStorage) for privacy
  const [analysisResult, setAnalysisResult] = useState(null);
  const [theme, setTheme] = useState(getInitialTheme);

  // Sync theme attribute and browser theme-color meta tag
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        theme === "dark" ? "#0b232d" : "#0e7490"
      );
    }
  }, [theme]);

  // Follow OS theme changes automatically if user has not explicitly picked a theme
  useEffect(() => {
    const mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mediaQuery?.addEventListener) return undefined;

    function handleSystemChange(event) {
      try {
        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") return;
      } catch {
        // Ignore storage errors
      }
      setTheme(event.matches ? "dark" : "light");
    }

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, []);

  function handleToggleTheme() {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  function handleStartOver() {
    setAnalysisResult(null);
  }

  return (
    <BrowserRouter>
      <RouteEffects />
      <Layout theme={theme} onToggleTheme={handleToggleTheme}>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route
              path="/"
              element={<Home onResultReady={setAnalysisResult} />}
            />
            <Route
              path="/results"
              element={
                <Results
                  result={analysisResult}
                  onStartOver={handleStartOver}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
