import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Info,
  RotateCcw,
  Upload as UploadIcon,
} from "lucide-react";
import ResultsSummary from "../components/ResultsSummary";
import TestCard from "../components/TestCard";
import DoctorQuestions from "../components/DoctorQuestions";

const FILTER_OPTIONS = [
  { id: "all", label: "All" },
  { id: "attention", label: "Needs attention" },
  { id: "normal", label: "Normal" },
  { id: "unreadable", label: "Unreadable" },
];

// Sort abnormal first (clear -> slight), then normal, then unreadable
function getSortRank(test) {
  if (test.status === "unreadable") return 4;
  if (test.status === "normal") return 3;
  if (test.severity === "clear") return 1;
  return 2;
}

function EmptyResultsIllustration() {
  return (
    <svg
      className="state-illustration"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="52" fill="var(--disclaimer-bg)" />
      <rect
        x="34"
        y="28"
        width="52"
        height="64"
        rx="10"
        fill="var(--bg-glass-strong)"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      <rect
        x="44"
        y="44"
        width="32"
        height="7"
        rx="3.5"
        fill="var(--teal-500)"
        opacity="0.6"
      />
      <rect
        x="44"
        y="58"
        width="24"
        height="6"
        rx="3"
        fill="var(--border-strong)"
      />
      <rect
        x="44"
        y="70"
        width="28"
        height="6"
        rx="3"
        fill="var(--border-strong)"
      />
    </svg>
  );
}

export default function Results({ result, onStartOver, reduceEffects }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [toastMessage, setToastMessage] = useState("");
  const [indicatorStyle, setIndicatorStyle] = useState({ opacity: 0 });

  const toastTimerRef = useRef(null);
  const trackRef = useRef(null);
  const tabRefs = useRef({});
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const sortedTests = useMemo(() => {
    if (!result?.tests) return [];
    return [...result.tests].sort((a, b) => getSortRank(a) - getSortRank(b));
  }, [result]);

  const counts = useMemo(() => {
    return {
      all: sortedTests.length,
      attention: sortedTests.filter(
        (t) => t.status === "low" || t.status === "high"
      ).length,
      normal: sortedTests.filter((t) => t.status === "normal").length,
      unreadable: sortedTests.filter((t) => t.status === "unreadable").length,
    };
  }, [sortedTests]);

  const filteredTests = useMemo(() => {
    if (activeFilter === "attention") {
      return sortedTests.filter(
        (t) => t.status === "low" || t.status === "high"
      );
    }
    if (activeFilter === "normal") {
      return sortedTests.filter((t) => t.status === "normal");
    }
    if (activeFilter === "unreadable") {
      return sortedTests.filter((t) => t.status === "unreadable");
    }
    return sortedTests;
  }, [sortedTests, activeFilter]);

  const updateIndicator = useCallback(() => {
    const activeNode = tabRefs.current[activeFilter];
    if (!activeNode) return;

    setIndicatorStyle({
      opacity: 1,
      width: `${activeNode.offsetWidth}px`,
      height: `${activeNode.offsetHeight}px`,
      transform: `translate(${activeNode.offsetLeft}px, ${activeNode.offsetTop}px)`,
      top: 0,
      left: 0,
    });
  }, [activeFilter]);

  useEffect(() => {
    if (!result) return undefined;
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [result, updateIndicator]);

  function showToast(message) {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2200);
  }

  function handleStartOver() {
    onStartOver();
    navigate("/");
  }

  if (!result) {
    return (
      <div className="container page-pad">
        <section className="glass-card state-card">
          <EmptyResultsIllustration />
          <h1 className="state-title">No report loaded yet</h1>
          <p className="state-message">
            For your privacy, reports are never stored. Upload your lab report
            on the Home page to view a plain-language explanation.
          </p>
          <Link to="/" className="btn btn-primary">
            <UploadIcon size={17} aria-hidden="true" />
            <span>Go to upload</span>
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="container page-pad results-stack">
      {result.urgent_flag && (
        <div className="urgent-notice" role="status">
          <AlertCircle size={20} aria-hidden="true" />
          <div>
            <strong>Please follow up with a doctor</strong>
            <p>
              Some values are far outside the usual range. Please consult a
              doctor soon.
            </p>
          </div>
        </div>
      )}

      <ResultsSummary
        summary={result.summary}
        tests={result.tests}
        reduceEffects={reduceEffects}
      />

      <section aria-labelledby="tests-heading">
        <div className="tests-toolbar">
          <h2 id="tests-heading" className="section-heading">
            Individual test breakdown
          </h2>

          <div
            ref={trackRef}
            className="filter-tabs-track"
            role="tablist"
            aria-label="Filter test results"
          >
            <div
              className="filter-tab-indicator"
              style={indicatorStyle}
              aria-hidden="true"
            />
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  ref={(node) => {
                    tabRefs.current[option.id] = node;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={isSelected ? "filter-tab active" : "filter-tab"}
                  onClick={() => setActiveFilter(option.id)}
                >
                  <span>{option.label}</span>
                  <span className="filter-count">{counts[option.id]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={activeFilter}
          className="tests-grid"
          style={{ marginTop: "16px" }}
        >
          {filteredTests.length > 0 ? (
            filteredTests.map((test, index) => (
              <TestCard
                key={`${test.name}-${index}`}
                test={test}
                index={index}
                reduceEffects={reduceEffects}
              />
            ))
          ) : (
            <div className="glass-card" style={{ gridColumn: "1 / -1" }}>
              <p style={{ margin: 0, color: "var(--text-muted)" }}>
                No tests match this filter.
              </p>
            </div>
          )}
        </div>
      </section>

      <DoctorQuestions
        questions={result.questions_for_doctor}
        onNotify={showToast}
      />

      <div className="glass-card reminder-card" role="note">
        <Info size={18} aria-hidden="true" />
        <span>
          This explanation is general information, not medical advice. Please
          talk to your doctor.
        </span>
      </div>

      <div className="results-actions-row">
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleStartOver}
        >
          <RotateCcw size={17} aria-hidden="true" />
          <span>Analyze another report</span>
        </button>

        <Link to="/" className="btn btn-secondary">
          <ArrowLeft size={17} aria-hidden="true" />
          <span>Back to home</span>
        </Link>
      </div>

      {toastMessage && (
        <div className="toast-region" role="status" aria-live="polite">
          <div className="toast-pill">
            <Check size={15} aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
