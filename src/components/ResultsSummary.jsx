import { useEffect, useState } from "react";

// Summary card with animated SVG donut ring (plain count, never a health score)
export default function ResultsSummary({ summary, tests }) {
  const totalCount = tests.length;
  const normalCount = tests.filter((t) => t.status === "normal").length;
  const attentionCount = tests.filter(
    (t) => t.status === "low" || t.status === "high"
  ).length;
  const unreadableCount = tests.filter((t) => t.status === "unreadable").length;

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const targetRatio = totalCount > 0 ? normalCount / totalCount : 0;
  const targetOffset = circumference * (1 - targetRatio);

  const [strokeOffset, setStrokeOffset] = useState(circumference);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setStrokeOffset(targetOffset);
    });
    return () => cancelAnimationFrame(raf);
  }, [targetOffset]);

  return (
    <section
      className="card summary-panel"
      aria-labelledby="summary-heading"
    >
      <div className="summary-ring-wrap">
        <svg
          className="donut-svg"
          viewBox="0 0 96 96"
          role="img"
          aria-label={`${normalCount} of ${totalCount} values within the usual range`}
        >
          <circle className="donut-track" cx="48" cy="48" r={radius} />
          <circle
            className="donut-progress"
            cx="48"
            cy="48"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={strokeOffset}
          />
          <text
            x="48"
            y="53"
            textAnchor="middle"
            className="donut-center-text tabular-nums"
          >
            {normalCount}/{totalCount}
          </text>
        </svg>

        <p className="summary-ring-label">
          <span className="tabular-nums">{normalCount}</span> of{" "}
          <span className="tabular-nums">{totalCount}</span> values within the
          usual range
        </p>
      </div>

      <div>
        <h1 id="summary-heading" className="summary-title">
          Your report summary
        </h1>
        <p className="summary-body">{summary}</p>

        <div className="stat-chips" aria-label="Test count breakdown">
          <span className="stat-chip normal tabular-nums">
            Normal: {normalCount}
          </span>
          <span className="stat-chip attention tabular-nums">
            Needs attention: {attentionCount}
          </span>
          <span className="stat-chip unreadable tabular-nums">
            Unreadable: {unreadableCount}
          </span>
        </div>
      </div>
    </section>
  );
}
