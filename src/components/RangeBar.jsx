// Visual horizontal bar showing where a value sits relative to the normal range.
// Hidden from screen readers because exact numbers and status badges are shown as text.
export default function RangeBar({ value, rangeLow, rangeHigh, severity }) {
  const hasValidNumbers =
    typeof value === "number" &&
    typeof rangeLow === "number" &&
    typeof rangeHigh === "number" &&
    !Number.isNaN(value) &&
    !Number.isNaN(rangeLow) &&
    !Number.isNaN(rangeHigh) &&
    rangeHigh > rangeLow;

  if (!hasValidNumbers) {
    return null;
  }

  const span = rangeHigh - rangeLow;
  let dotPercent;

  if (value < rangeLow) {
    dotPercent = Math.max(4, 25 - ((rangeLow - value) / span) * 25);
  } else if (value > rangeHigh) {
    dotPercent = Math.min(96, 75 + ((value - rangeHigh) / span) * 25);
  } else {
    dotPercent = 25 + ((value - rangeLow) / span) * 50;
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
          className={`range-bar-dot ${severityClass}`}
          style={{ left: `${dotPercent}%` }}
        />
      </div>
      <div className="range-bar-labels">
        <span>Low</span>
        <span>
          Normal ({rangeLow}–{rangeHigh})
        </span>
        <span>High</span>
      </div>
    </div>
  );
}

