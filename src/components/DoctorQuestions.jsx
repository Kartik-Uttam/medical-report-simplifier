import { useEffect, useRef, useState } from "react";

// Numbered list of suggested questions to ask a doctor, with clipboard copy
export default function DoctorQuestions({ questions }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!questions || questions.length === 0) {
    return null;
  }

  async function handleCopyAll() {
    const formatted = questions
      .map((question, index) => `${index + 1}. ${question}`)
      .join("\n");

    try {
      if (!navigator.clipboard?.writeText) {
        return;
      }
      await navigator.clipboard.writeText(formatted);
      setCopied(true);

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
      setCopied(false);
    }
  }

  return (
    <section className="card" aria-labelledby="questions-heading">
      <div className="questions-header">
        <h2 id="questions-heading" className="questions-title">
          Questions for your doctor
        </h2>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleCopyAll}
        >
          {copied ? "Copied!" : "Copy all"}
        </button>
      </div>

      <ol className="questions-list">
        {questions.map((question, index) => (
          <li key={index}>{question}</li>
        ))}
      </ol>
    </section>
  );
}

