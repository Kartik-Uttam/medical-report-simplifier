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
    "Tip: Try cropping out extra background or saving a slightly smaller image/PDF.",
  TIMEOUT: "Tip: Check your internet connection or try a smaller file.",
  SERVER_ERROR:
    "Tip: Retake the photo in good light and keep the page flat.",
};

function ErrorIllustration() {
  return (
    <svg
      className="state-illustration"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="52" fill="var(--status-clear-bg)" />
      <rect
        x="35"
        y="26"
        width="50"
        height="64"
        rx="10"
        fill="var(--surface-card)"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      <rect x="46" y="42" width="28" height="6" rx="3" fill="var(--border-strong)" />
      <rect x="46" y="54" width="20" height="6" rx="3" fill="var(--border-strong)" />
      <circle cx="78" cy="78" r="16" fill="var(--status-clear)" />
      <path
        d="M78 71v8m0 4.5v.5"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Friendly error view preserving exact backend/client error messages + helpful tips
export default function ErrorBox({ errorCode, onRetry }) {
  const message = ERROR_MESSAGES[errorCode] || ERROR_MESSAGES.SERVER_ERROR;
  const tip = ERROR_TIPS[errorCode] || ERROR_TIPS.SERVER_ERROR;

  return (
    <section className="card state-card" role="alert">
      <ErrorIllustration />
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
