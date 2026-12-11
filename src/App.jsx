import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import { LanguageProvider } from "./i18n/LanguageProvider";

const Home = lazy(() => import("./pages/Home"));
const Results = lazy(() => import("./pages/Results"));
const About = lazy(() => import("./pages/About"));
const NotFound = lazy(() => import("./pages/NotFound"));

const ROUTE_TITLES = {
  "/": "Report Simplifier — Understand your lab report",
  "/results": "Your Results — Report Simplifier",
  "/about": "About & Privacy — Report Simplifier",
};

function safeReadStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWriteStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
}

function getInitialThemeMode() {
  const saved = safeReadStorage("themeMode") || safeReadStorage("theme");
  if (saved === "light" || saved === "dark" || saved === "auto") {
    return saved;
  }
  return "auto";
}

function getInitialTextSize() {
  const saved = safeReadStorage("textSize");
  if (saved === "sm" || saved === "md" || saved === "lg") {
    return saved;
  }
  return "md";
}

function getInitialReduceEffects() {
  const saved = safeReadStorage("reduceEffects");
  if (saved === "true") return true;
  if (saved === "false") return false;

  if (typeof window !== "undefined") {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return true;
    }
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;
    const lowMemory =
      typeof navigator.deviceMemory === "number" &&
      navigator.deviceMemory <= 4;
    if (lowCores || lowMemory) {
      return true;
    }
  }
  return false;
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
      <div className="glass-card skeleton-card">
        <div className="skeleton-line tall" />
        <div className="skeleton-line medium" />
        <div className="skeleton-line short" />
      </div>
    </div>
  );
}

export default function App() {
  // Keep report results strictly in React memory (never persisted)
  const [analysisResult, setAnalysisResult] = useState(null);
  const [flowStep, setFlowStep] = useState(1); // 1 Upload | 2 Reading | 3 Results

  // UI comfort preferences (allowed in localStorage)
  const [themeMode, setThemeMode] = useState(getInitialThemeMode);
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== "undefined"
      ? Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches)
      : false
  );
  const [textSize, setTextSize] = useState(getInitialTextSize);
  const [reduceEffects, setReduceEffects] = useState(getInitialReduceEffects);

  const resolvedTheme =
    themeMode === "auto" ? (systemDark ? "dark" : "light") : themeMode;

  // Listen to OS dark mode preference
  useEffect(() => {
    const mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mediaQuery?.addEventListener) return undefined;

    function onChange(event) {
      setSystemDark(event.matches);
    }

    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  // Apply root attributes for theme, text size, and reduce-effects
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", resolvedTheme);
    root.setAttribute("data-text-size", textSize);
    root.setAttribute("data-reduce-effects", String(reduceEffects));

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        resolvedTheme === "dark" ? "#040b14" : "#0e7490"
      );
    }
  }, [resolvedTheme, textSize, reduceEffects]);

  // Pause aurora CSS animation when tab is hidden
  useEffect(() => {
    function handleVisibility() {
      document.documentElement.setAttribute(
        "data-tab-hidden",
        String(document.visibilityState === "hidden")
      );
    }
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const handleSetThemeMode = useCallback((mode) => {
    setThemeMode(mode);
    safeWriteStorage("themeMode", mode);
  }, []);

  const handleQuickToggleTheme = useCallback(() => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setThemeMode(next);
    safeWriteStorage("themeMode", next);
  }, [resolvedTheme]);

  const handleSetTextSize = useCallback((size) => {
    setTextSize(size);
    safeWriteStorage("textSize", size);
  }, []);

  const handleToggleReduceEffects = useCallback(() => {
    setReduceEffects((prev) => {
      const next = !prev;
      safeWriteStorage("reduceEffects", String(next));
      return next;
    });
  }, []);

  // Global keyboard shortcut: T toggles light/dark theme
  useEffect(() => {
    function handleKeyDown(event) {
      const tag = event.target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        event.target?.isContentEditable ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }

      if (event.key.toLowerCase() === "t") {
        handleQuickToggleTheme();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleQuickToggleTheme]);

  function handleStartOver() {
    setAnalysisResult(null);
    setFlowStep(1);
  }

  return (
    <LanguageProvider>
    <BrowserRouter>
      <RouteEffects />
      <Layout
        resolvedTheme={resolvedTheme}
        themeMode={themeMode}
        onSetThemeMode={handleSetThemeMode}
        onQuickToggleTheme={handleQuickToggleTheme}
        textSize={textSize}
        onSetTextSize={handleSetTextSize}
        reduceEffects={reduceEffects}
        onToggleReduceEffects={handleToggleReduceEffects}
        flowStep={flowStep}
      >
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  onResultReady={setAnalysisResult}
                  onFlowStepChange={setFlowStep}
                  reduceEffects={reduceEffects}
                />
              }
            />
            <Route
              path="/results"
              element={
                <Results
                  result={analysisResult}
                  onStartOver={handleStartOver}
                  reduceEffects={reduceEffects}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
    </LanguageProvider>
  );
}
