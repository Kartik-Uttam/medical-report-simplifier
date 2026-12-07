import { RotateCcw } from "lucide-react";

const ERROR_MESSAGES = {
  NOT_A_REPORT:
    "This doesn't look like a lab report. Please upload a lab report.",
  WRONG_TYPE: "This file type is not supported. Use PDF, JPG or PNG.",
  TOO_LARGE: "This file is too large. Maximum size is 8 MB.",
  RATE_LIMITED: "Too many requests. Please wait a minute and try again.",
  TIMEOUT: "This is taking too long. Please try again.",
  SERVER_ERROR:
    "Something went wrong on our side. If the photo is blurry, retake it and try again.",
};

const ERROR_TIPS = {
  NOT_A_REPORT:
    "Tip: Make sure the uploaded page clearly shows lab test names and numeric values.",
  WRONG_TYPE: "Tip: Save or screenshot the file as a PDF, JPG, or PNG.",
  TOO_LARGE:
    "Tip: Try cropping out extra background or saving a slightly smaller file.",
  TIMEOUT: "Tip: Check your connection or try uploading a smaller file.",
  SERVER_ERROR:
    "Tip: Retake in good light and keep the page flat.",
};

// Calm paused-scanner inline SVG illustration
function PausedScannerIllustration() {
  return (
    <svg
      className="state-illustration"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="52" fill="var(--status-clear-bg)" />
      <path
        d="M28 40V32a4 4 0 0 1 4-4h8M80 28h8a4 4 0 0 1 4 4v8M28 80v8a4 4 0 0 0 4 4h8M80 92h8a4 4 0 0 0 4-4v-8"
        stroke="var(--border-strong)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect
        x="38"
        y="34"
        width="44"
        height="52"
        rx="8"
        fill="var(--bg-glass-strong)"
        stroke="var(--border-strong)"
        strokeWidth="1.8"
      />
      <rect x="46" y="46" width="28" height="5" rx="2.5" fill="var(--border-strong)" />
      <rect x="46" y="57" width="20" height="5" rx="2.5" fill="var(--border-strong)" />
      <circle cx="80" cy="78" r="14" fill="var(--status-clear)" />
      <path
        d="M76 73v10m8-10v10"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ErrorBox({ errorCode, onRetry }) {
  const message = ERROR_MESSAGES[errorCode] || ERROR_MESSAGES.SERVER_ERROR;
  const tip = ERROR_TIPS[errorCode] || ERROR_TIPS.SERVER_ERROR;

  return (
    <section className="glass-card state-card" role="alert">
      <PausedScannerIllustration />
      <h1 className="state-title">We couldn&apos;t read this report</h1>
      <p className="state-message">{message}</p>
      {tip && <p className="state-tip">{tip}</p>}

      <button type="button" className="btn btn-primary" onClick={onRetry}>
        <RotateCcw size={17} aria-hidden="true" />
        <span>Try again</span>
      </button>
    </section>
  );
}
