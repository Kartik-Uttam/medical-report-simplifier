import { useId, useState } from "react";
import RangeBar from "./RangeBar";

const STATUS_LABELS = {
  low: "Low",
  normal: "Normal",
  high: "High",
  unreadable: "Unreadable",
};

function formatRangeText(rangeLow, rangeHigh, unit) {
  const hasLow = typeof rangeLow === "number" && !Number.isNaN(rangeLow);
  const hasHigh = typeof rangeHigh === "number" && !Number.isNaN(rangeHigh);
  const unitSuffix = unit ? ` ${unit}` : "";

  if (hasLow && hasHigh) {
    return `Usual range: ${rangeLow} – ${rangeHigh}${unitSuffix}`;
  }
  if (hasHigh) {
    return `Usual range: up to ${rangeHigh}${unitSuffix}`;
  }
  if (hasLow) {
    return `Usual range: ${rangeLow}+${unitSuffix}`;
  }
  return "";
}

// Single lab test card with status badge, range bar, and expandable plain-language note
export default function TestCard({ test }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const panelId = useId();

  const isUnreadable = test.status === "unreadable";
  const statusLabel = STATUS_LABELS[test.status] || "Unreadable";

  // Grey when unreadable; otherwise green = normal, yellow = slight, red = clear
  const tone = isUnreadable ? "unreadable" : test.severity || "normal";
  const rangeText = formatRangeText(test.range_low, test.range_high, test.unit);
  const hasValue = typeof test.value === "number" && !Number.isNaN(test.value);

  return (
    <article className={`card test-card severity-${tone}`}>
      <div className="test-card-header">
        <h3 className="test-name">{test.name}</h3>
        <span className={`status-badge badge-${tone}`}>
          <span className="status-dot" aria-hidden="true" />
          <span>{statusLabel}</span>
        </span>
      </div>

      {isUnreadable ? (
        <p className="unreadable-note">
          We couldn&apos;t read this value. Please check the original report.
        </p>
      ) : (
        <>
          <div className="test-values">
            <div className="test-reading">
              <span>{hasValue ? test.value : "—"}</span>
              {test.unit && <span className="test-unit">{test.unit}</span>}
            </div>
            {rangeText && <div className="test-range">{rangeText}</div>}
          </div>

          <RangeBar
            value={test.value}
            rangeLow={test.range_low}
            rangeHigh={test.range_high}
            severity={tone}
          />

          {test.explanation && (
            <div>
              <button
                type="button"
                className="btn explain-toggle"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => setIsExpanded((prev) => !prev)}
              >
                <span>What does this mean?</span>
                <span aria-hidden="true">{isExpanded ? "▲" : "▼"}</span>
              </button>

              <div
                id={panelId}
                className={isExpanded ? "explain-panel open" : "explain-panel"}
              >
                <p className="explain-text">{test.explanation}</p>
              </div>
            </div>
          )}
        </>
      )}
    </article>
  );
}

