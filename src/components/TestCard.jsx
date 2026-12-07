import { useId, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import RangeBar from "./RangeBar";

const STATUS_CONFIG = {
  low: { label: "Low ↓", Icon: ArrowDown },
  high: { label: "High ↑", Icon: ArrowUp },
  normal: { label: "Normal ✓", Icon: Check },
  unreadable: { label: "Unreadable ?", Icon: HelpCircle },
};

function formatRangeText(rangeLow, rangeHigh, unit) {
  const hasLow = typeof rangeLow === "number" && !Number.isNaN(rangeLow);
  const hasHigh = typeof rangeHigh === "number" && !Number.isNaN(rangeHigh);
  const unitSuffix = unit ? ` ${unit}` : "";

  if (hasLow && hasHigh) {
    return `Reference range ${rangeLow} – ${rangeHigh}${unitSuffix}`;
  }
  if (hasHigh) {
    return `Reference range up to ${rangeHigh}${unitSuffix}`;
  }
  if (hasLow) {
    return `Reference range ${rangeLow}+${unitSuffix}`;
  }
  return "";
}

// Single lab test card with severity border, icon+text badge, range bar, and smooth expand
export default function TestCard({ test, index = 0 }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const panelId = useId();

  const isUnreadable = test.status === "unreadable";
  const statusInfo = STATUS_CONFIG[test.status] || STATUS_CONFIG.unreadable;
  const StatusIcon = statusInfo.Icon;

  const tone = isUnreadable ? "unreadable" : test.severity || "normal";
  const rangeText = formatRangeText(test.range_low, test.range_high, test.unit);
  const hasValue = typeof test.value === "number" && !Number.isNaN(test.value);

  return (
    <article
      className={`card card-interactive test-card severity-${tone}`}
      style={{ "--stagger-index": index }}
    >
      <div className="test-card-header">
        <h3 className="test-name">{test.name}</h3>
        <span className={`status-badge badge-${tone}`}>
          <StatusIcon size={13} aria-hidden="true" />
          <span>{statusInfo.label}</span>
        </span>
      </div>

      {isUnreadable ? (
        <p className="unreadable-note">
          <HelpCircle size={17} aria-hidden="true" />
          <span>
            We couldn&apos;t read this value. Please check the original report.
          </span>
        </p>
      ) : (
        <>
          <div className="test-reading-row">
            <div className="test-reading tabular-nums">
              <span>{hasValue ? test.value : "—"}</span>
              {test.unit && <span className="test-unit">{test.unit}</span>}
            </div>
            {rangeText && (
              <div className="test-range tabular-nums">{rangeText}</div>
            )}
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
                <ChevronDown
                  size={17}
                  className={
                    isExpanded ? "explain-chevron open" : "explain-chevron"
                  }
                  aria-hidden="true"
                />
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
