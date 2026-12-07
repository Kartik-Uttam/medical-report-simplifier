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

// Futuristic document illustration when the uploaded file is a PDF
function ScannerDocumentFallback() {
  return (
    <svg viewBox="0 0 180 140" fill="none" aria-hidden="true" style={{ width: "148px" }}>
      <rect
        x="24"
        y="12"
        width="132"
        height="116"
        rx="14"
        fill="var(--bg-glass-strong)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <rect x="42" y="30" width="64" height="8" rx="4" fill="var(--teal-500)" />
      <rect x="42" y="48" width="96" height="6" rx="3" fill="var(--border-strong)" />
      <rect x="42" y="64" width="84" height="6" rx="3" fill="var(--border-strong)" />
      <rect x="42" y="80" width="92" height="6" rx="3" fill="var(--border-strong)" />
      <rect x="42" y="96" width="68" height="6" rx="3" fill="var(--teal-400)" opacity="0.6" />
    </svg>
  );
}

// Full-card "AI scanner" experience with scan beam, stepper, and skeleton preview
export default function Processing({ fileName, previewUrl }) {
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
      <section className="glass-card">
        <div className="processing-grid">
          <div className="scanner-preview-box scanner-corners" aria-hidden="true">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt=""
                className="scanner-preview-img"
              />
            ) : (
              <ScannerDocumentFallback />
            )}

            <div className="scan-beam-line scan-beam-loop" />

            <div className="scanner-particles">
              <span
                className="scanner-particle"
                style={{ top: "24%", left: "18%", animationDelay: "0s" }}
              />
              <span
                className="scanner-particle"
                style={{ top: "68%", left: "78%", animationDelay: "0.8s" }}
              />
              <span
                className="scanner-particle"
                style={{ top: "38%", left: "84%", animationDelay: "1.5s" }}
              />
              <span
                className="scanner-particle"
                style={{ top: "74%", left: "26%", animationDelay: "2.1s" }}
              />
            </div>
          </div>

          <div>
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
                        <Check size={14} />
                      ) : isActive ? (
                        <Loader2 size={14} className="spin-icon" />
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
          </div>
        </div>
      </section>

      <div className="skeleton-preview-grid" aria-hidden="true">
        <div className="glass-card skeleton-card">
          <div className="skeleton-line short" />
          <div className="skeleton-line tall" />
          <div className="skeleton-line medium" />
        </div>
        <div className="glass-card skeleton-card">
          <div className="skeleton-line short" />
          <div className="skeleton-line tall" />
          <div className="skeleton-line medium" />
        </div>
      </div>
    </div>
  );
}
