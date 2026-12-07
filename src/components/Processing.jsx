import { useEffect, useState } from "react";
import { Check, FileText, Loader2 } from "lucide-react";

const STEPS = [
  { label: "Reading your report", message: "Reading your report…" },
  { label: "Checking each value", message: "Checking each value…" },
  {
    label: "Writing simple explanations",
    message: "Writing simple explanations…",
  },
];

// Full-card processing state with 3-step stepper, rotating live message, and skeletons
export default function Processing({ fileName }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 2500);

    return () => clearInterval(intervalId);
  }, []);

  const messageIndex = tick % STEPS.length;
  const stepperIndex = Math.min(tick, STEPS.length - 1);

  return (
    <div className="processing-shell" aria-label="Processing your lab report">
      <section className="card processing-card">
        {fileName && (
          <div className="processing-file-chip">
            <FileText size={14} aria-hidden="true" />
            <span className="processing-file-name">{fileName}</span>
          </div>
        )}

        <p className="processing-live-msg" aria-live="polite">
          {STEPS[messageIndex].message}
        </p>
        <p className="processing-note">This usually takes under a minute.</p>

        <ol className="stepper-list">
          {STEPS.map((step, index) => {
            const isDone = index < stepperIndex;
            const isActive = index === stepperIndex;
            const itemClass = isDone
              ? "stepper-item done"
              : isActive
                ? "stepper-item active"
                : "stepper-item";

            return (
              <li key={step.label} className={itemClass}>
                <span className="stepper-badge" aria-hidden="true">
                  {isDone ? (
                    <Check size={15} />
                  ) : isActive ? (
                    <Loader2 size={15} className="spin-icon" />
                  ) : (
                    index + 1
                  )}
                </span>
                <span>{step.label}</span>
              </li>
            );
          })}
        </ol>

        <div className="progress-bar-track" aria-hidden="true">
          <div className="progress-bar-indeterminate" />
        </div>
      </section>

      <div className="skeleton-preview-grid" aria-hidden="true">
        <div className="card skeleton-card">
          <div className="skeleton-line short" />
          <div className="skeleton-line tall" />
          <div className="skeleton-line medium" />
        </div>
        <div className="card skeleton-card">
          <div className="skeleton-line short" />
          <div className="skeleton-line tall" />
          <div className="skeleton-line medium" />
        </div>
      </div>
    </div>
  );
}
