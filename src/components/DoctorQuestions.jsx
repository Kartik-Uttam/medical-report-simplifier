import { useEffect, useRef, useState } from "react";
import { Check, Copy, MessageSquareQuote } from "lucide-react";

// Doctor questions glass card with "Copy all", per-question copy, toast & soft haptic
export default function DoctorQuestions({ questions, onNotify }) {
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedItemIndex, setCopiedItemIndex] = useState(null);
  const allTimerRef = useRef(null);
  const itemTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (allTimerRef.current) clearTimeout(allTimerRef.current);
      if (itemTimerRef.current) clearTimeout(itemTimerRef.current);
    };
  }, []);

  if (!questions || questions.length === 0) {
    return null;
  }

  async function copyText(text) {
    if (!navigator.clipboard?.writeText) {
      return false;
    }
    try {
      await navigator.clipboard.writeText(text);
      // Optional soft haptic on mobile devices
      navigator.vibrate?.(10);
      return true;
    } catch {
      return false;
    }
  }

  async function handleCopyAll() {
    const formatted = questions
      .map((question, index) => `${index + 1}. ${question}`)
      .join("\n");

    const ok = await copyText(formatted);
    if (!ok) return;

    setCopiedAll(true);
    onNotify?.("Copied!");

    if (allTimerRef.current) clearTimeout(allTimerRef.current);
    allTimerRef.current = setTimeout(() => {
      setCopiedAll(false);
    }, 2000);
  }

  async function handleCopyOne(question, index) {
    const ok = await copyText(question);
    if (!ok) return;

    setCopiedItemIndex(index);
    onNotify?.("Copied!");

    if (itemTimerRef.current) clearTimeout(itemTimerRef.current);
    itemTimerRef.current = setTimeout(() => {
      setCopiedItemIndex(null);
    }, 2000);
  }

  return (
    <section
      className="glass-card questions-card"
      aria-labelledby="questions-heading"
    >
      <div className="questions-header">
        <div className="questions-title-wrap">
          <div className="questions-icon" aria-hidden="true">
            <MessageSquareQuote size={20} />
          </div>
          <h2 id="questions-heading" className="questions-title">
            Questions for your doctor
          </h2>
        </div>

        <button
          type="button"
          className={copiedAll ? "btn btn-copied" : "btn btn-secondary"}
          onClick={handleCopyAll}
        >
          {copiedAll ? (
            <>
              <Check size={16} aria-hidden="true" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy size={16} aria-hidden="true" />
              <span>Copy all</span>
            </>
          )}
        </button>
      </div>

      <ol className="questions-list">
        {questions.map((question, index) => {
          const isItemCopied = copiedItemIndex === index;
          return (
            <li key={index} className="question-row">
              <span className="question-num">{index + 1}.</span>
              <p className="question-text">{question}</p>
              <button
                type="button"
                className="icon-btn question-copy-btn"
                onClick={() => handleCopyOne(question, index)}
                aria-label={`Copy question ${index + 1}`}
                title="Copy question"
              >
                {isItemCopied ? (
                  <Check size={16} color="var(--status-normal)" />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
