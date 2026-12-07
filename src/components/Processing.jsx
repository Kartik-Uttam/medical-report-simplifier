import { useEffect, useState } from "react";

const STATUS_MESSAGES = [
  "Reading your report…",
  "Checking each value…",
  "Writing simple explanations…",
];

// Loading screen shown while the report is being analyzed
export default function Processing() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 2500);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section
      className="card processing-card"
      aria-label="Processing your lab report"
    >
      <div className="spinner" aria-hidden="true" />
      <p className="processing-message" aria-live="polite">
        {STATUS_MESSAGES[messageIndex]}
      </p>
      <p className="processing-note">
        Please stay on this page. This usually takes a few seconds.
      </p>
    </section>
  );
}

