import { useEffect, useId, useRef, useState } from "react";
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

function getDecimalPlaces(num) {
  const text = String(num);
  const dotIndex = text.indexOf(".");
  return dotIndex === -1 ? 0 : text.length - dotIndex - 1;
}

export default function TestCard({ test, index = 0, reduceEffects }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const cardRef = useRef(null);
  const panelId = useId();

  const isUnreadable = test.status === "unreadable";
  const statusInfo = STATUS_CONFIG[test.status] || STATUS_CONFIG.unreadable;
  const StatusIcon = statusInfo.Icon;

  const tone = isUnreadable ? "unreadable" : test.severity || "normal";
  const rangeText = formatRangeText(test.range_low, test.range_high, test.unit);
  const hasValue = typeof test.value === "number" && !Number.isNaN(test.value);

  const [displayValue, setDisplayValue] = useState(
    hasValue ? test.value : null
  );

  // Smooth number count-up on first view (skipped when reduceEffects is active)
  useEffect(() => {
    if (!hasValue) return undefined;
    if (reduceEffects) {
      setDisplayValue(test.value);
      return undefined;
    }

    const decimals = getDecimalPlaces(test.value);
    const duration = 480;
    const start = performance.now();
    let rafId;

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = test.value * eased;
      setDisplayValue(
        decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current)
      );
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasValue, test.value, reduceEffects]);

  function handlePointerMove(event) {
    if (reduceEffects || event.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty(
      "--spot-x",
      `${event.clientX - rect.left}px`
    );
    cardRef.current.style.setProperty(
      "--spot-y",
      `${event.clientY - rect.top}px`
    );
  }

  return (
    <article
      ref={cardRef}
      className={`glass-card glass-card-interactive spotlight-surface test-card severity-${tone}`}
      style={{ "--stagger-index": index }}
      onPointerMove={handlePointerMove}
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
            <div className="test-reading">
              <span>{hasValue ? displayValue : "—"}</span>
              {test.unit && <span className="test-unit">{test.unit}</span>}
            </div>
            {rangeText && (
              <div className="test-range mono-num">{rangeText}</div>
            )}
          </div>

          <RangeBar
            value={test.value}
            rangeLow={test.range_low}
            rangeHigh={test.range_high}
            severity={tone}
            reduceEffects={reduceEffects}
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
