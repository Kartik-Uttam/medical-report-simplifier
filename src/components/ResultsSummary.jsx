import { useEffect, useState } from "react";

// Summary glass panel with glowing SVG ring chart & smooth count-up (plain count, not a health score)
export default function ResultsSummary({ summary, tests, reduceEffects }) {
  const totalCount = tests.length;
  const normalCount = tests.filter((t) => t.status === "normal").length;
  const attentionCount = tests.filter(
    (t) => t.status === "low" || t.status === "high"
  ).length;
  const unreadableCount = tests.filter((t) => t.status === "unreadable").length;

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const targetRatio = totalCount > 0 ? normalCount / totalCount : 0;
  const targetOffset = circumference * (1 - targetRatio);

  const [strokeOffset, setStrokeOffset] = useState(
    reduceEffects ? targetOffset : circumference
  );
  const [displayNormal, setDisplayNormal] = useState(
    reduceEffects ? normalCount : 0
  );

  useEffect(() => {
    if (reduceEffects) {
      setStrokeOffset(targetOffset);
      setDisplayNormal(normalCount);
      return undefined;
    }

    const raf = requestAnimationFrame(() => {
      setStrokeOffset(targetOffset);
    });

    const duration = 520;
    const start = performance.now();
    let countRaf;

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      setDisplayNormal(Math.round(normalCount * progress));
      if (progress < 1) {
        countRaf = requestAnimationFrame(tick);
      }
    }
    countRaf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(countRaf);
    };
  }, [normalCount, targetOffset, reduceEffects]);

  return (
    <section
      className="glass-card summary-panel"
      aria-labelledby="summary-heading"
    >
      <div className="summary-ring-wrap">
        <svg
          className="donut-svg"
          viewBox="0 0 104 104"
          role="img"
          aria-label={`${normalCount} of ${totalCount} values within the usual range`}
        >
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0e7490" />
              <stop offset="60%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          <circle className="donut-track" cx="52" cy="52" r={radius} />
          <circle
            className="donut-progress"
            cx="52"
            cy="52"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={strokeOffset}
          />
          <text
            x="52"
            y="57"
            textAnchor="middle"
            className="donut-center-text"
          >
            {displayNormal}/{totalCount}
          </text>
        </svg>

        <p className="summary-ring-label">
          <span className="mono-num">{normalCount}</span> of{" "}
          <span className="mono-num">{totalCount}</span> values within the usual
          range
        </p>
      </div>

      <div>
        <h1 id="summary-heading" className="summary-title">
          Your report summary
        </h1>
        <p className="summary-body">{summary}</p>

        <div className="stat-chips" aria-label="Test count breakdown">
          <span className="stat-chip normal mono-num">
            Normal: {normalCount}
          </span>
          <span className="stat-chip attention mono-num">
            Needs attention: {attentionCount}
          </span>
          <span className="stat-chip unreadable mono-num">
            Unreadable: {unreadableCount}
          </span>
        </div>
      </div>
    </section>
  );
}
