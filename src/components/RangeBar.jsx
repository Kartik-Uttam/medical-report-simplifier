import { useEffect, useState } from "react";

// Refined gradient range bar with glowing animated marker dot and value pill
export default function RangeBar({
  value,
  rangeLow,
  rangeHigh,
  severity,
  reduceEffects,
}) {
  const hasValidNumbers =
    typeof value === "number" &&
    typeof rangeLow === "number" &&
    typeof rangeHigh === "number" &&
    !Number.isNaN(value) &&
    !Number.isNaN(rangeLow) &&
    !Number.isNaN(rangeHigh) &&
    rangeHigh > rangeLow;

  let targetPercent = 50;
  if (hasValidNumbers) {
    const span = rangeHigh - rangeLow;
    if (value < rangeLow) {
      targetPercent = Math.max(8, 25 - ((rangeLow - value) / span) * 25);
    } else if (value > rangeHigh) {
      targetPercent = Math.min(92, 75 + ((value - rangeHigh) / span) * 25);
    } else {
      targetPercent = 25 + ((value - rangeLow) / span) * 50;
    }
  }

  const [animatedPercent, setAnimatedPercent] = useState(
    reduceEffects ? targetPercent : 50
  );

  useEffect(() => {
    if (!hasValidNumbers) return undefined;
    if (reduceEffects) {
      setAnimatedPercent(targetPercent);
      return undefined;
    }
    const raf = requestAnimationFrame(() => {
      setAnimatedPercent(targetPercent);
    });
    return () => cancelAnimationFrame(raf);
  }, [hasValidNumbers, targetPercent, reduceEffects]);

  if (!hasValidNumbers) {
    return null;
  }

  const severityClass =
    severity === "clear"
      ? "severity-clear"
      : severity === "slight"
        ? "severity-slight"
        : "severity-normal";

  return (
    <div className="range-bar-wrap" aria-hidden="true">
      <div className="range-bar-track">
        <div className="range-bar-normal" />
        <div
          className="range-bar-marker"
          style={{ left: `${animatedPercent}%` }}
        >
          <span className="range-bar-value-tag">{value}</span>
          <div className={`range-bar-dot ${severityClass}`} />
        </div>
      </div>

      <div className="range-bar-labels mono-num">
        <span>Low</span>
        <span>
          Normal ({rangeLow} – {rangeHigh})
        </span>
        <span>High</span>
      </div>
    </div>
  );
}
