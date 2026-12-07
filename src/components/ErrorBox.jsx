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

// Friendly error view mapped from backend or client error codes
export default function ErrorBox({ errorCode, onRetry }) {
  const message =
    ERROR_MESSAGES[errorCode] || ERROR_MESSAGES.SERVER_ERROR;

  return (
    <section className="card error-box" role="alert">
      <div className="error-icon" aria-hidden="true">
        ⚠️
      </div>
      <h1 className="error-title">We couldn&apos;t read this report</h1>
      <p className="error-message">{message}</p>
      <button type="button" className="btn btn-primary" onClick={onRetry}>
        Try again
      </button>
    </section>
  );
}

