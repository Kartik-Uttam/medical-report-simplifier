import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Camera,
  Check,
  ChevronDown,
  FileCheck2,
  Gauge,
  Lock,
  MessageSquareQuote,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Upload from "../components/Upload";
import Processing from "../components/Processing";
import ErrorBox from "../components/ErrorBox";
import { analyzeReport, getSampleReport } from "../services/api";
import { useLanguage } from "../i18n/LanguageProvider";

const FAQ_ITEMS = [
  {
    question: "Is this a diagnosis?",
    answer:
      "No. Report Simplifier only explains lab test terms and printed reference ranges in everyday words. It never diagnoses conditions or suggests medicines, doses, or diets.",
  },
  {
    question: "Is my report stored?",
    answer:
      "No. Your uploaded file is used only to create the explanation and is deleted right after processing. Nothing is saved in a database or localStorage.",
  },
  {
    question: "What files work best?",
    answer:
      "Lab PDFs or clear, flat JPG/PNG photos taken in good light work best. Try to avoid shadows, glare, or cropped corners.",
  },
  {
    question: "What if a value says Unreadable?",
    answer:
      "When a line is blurry or cut off, we mark it as Unreadable rather than guessing. Please check your original printed report or take a clearer photo.",
  },
];

// Futuristic 2030 inline SVG: translucent document with scanning beam & orbiting nodes
function HeroScannerIllustration() {
  return (
    <div className="hero-illustration-wrap" aria-hidden="true">
      <svg viewBox="0 0 380 185" fill="none">
        <defs>
          <linearGradient id="scanGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0e7490" stopOpacity="0" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Orbit rings & nodes */}
        <ellipse
          cx="190"
          cy="94"
          rx="166"
          ry="68"
          stroke="var(--border-strong)"
          strokeDasharray="4 6"
          strokeWidth="1.2"
        />
        <circle cx="34" cy="96" r="5" fill="#22d3ee" />
        <circle cx="348" cy="76" r="4.5" fill="#818cf8" />
        <circle cx="290" cy="152" r="4" fill="#2e9e5b" />

        {/* Translucent document card */}
        <rect
          x="74"
          y="16"
          width="232"
          height="152"
          rx="18"
          fill="var(--bg-glass-strong)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />
        <rect x="96" y="36" width="96" height="10" rx="5" fill="#0e7490" />
        <rect
          x="96"
          y="54"
          width="148"
          height="6"
          rx="3"
          fill="var(--border-strong)"
        />

        {/* Sample test rows */}
        <rect
          x="96"
          y="74"
          width="188"
          height="24"
          rx="8"
          fill="var(--status-normal-bg)"
        />
        <circle cx="110" cy="86" r="5" fill="#2e9e5b" />
        <rect
          x="122"
          y="82"
          width="80"
          height="8"
          rx="4"
          fill="var(--status-normal-text)"
          opacity="0.65"
        />
        <rect x="234" y="82" width="38" height="8" rx="4" fill="#2e9e5b" />

        <rect
          x="96"
          y="106"
          width="188"
          height="24"
          rx="8"
          fill="var(--status-slight-bg)"
        />
        <circle cx="110" cy="118" r="5" fill="#e0a800" />
        <rect
          x="122"
          y="114"
          width="92"
          height="8"
          rx="4"
          fill="var(--status-slight-text)"
          opacity="0.65"
        />
        <rect x="234" y="114" width="38" height="8" rx="4" fill="#e0a800" />

        {/* Scanning beam */}
        <rect x="76" y="96" width="228" height="3" rx="1.5" fill="url(#scanGlow)" />
      </svg>
    </div>
  );
}

// Lightweight once-only IntersectionObserver hook for scroll reveal
function useRevealOnce(reduceEffects) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(Boolean(reduceEffects));

  useEffect(() => {
    if (reduceEffects || revealed) {
      setRevealed(true);
      return undefined;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceEffects, revealed]);

  return [ref, revealed];
}

export default function Home({
  onResultReady,
  onFlowStepChange,
  reduceEffects,
}) {
  const { language } = useLanguage();
  const [flowState, setFlowState] = useState("idle"); // idle | loading | success | error
  const [errorCode, setErrorCode] = useState("SERVER_ERROR");
  const [processingFile, setProcessingFile] = useState({
    name: "",
    previewUrl: null,
  });
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const abortControllerRef = useRef(null);
  const faqBaseId = useId();
  const navigate = useNavigate();

  const [howRef, howRevealed] = useRevealOnce(reduceEffects);
  const [whatRef, whatRevealed] = useRevealOnce(reduceEffects);
  const [faqRef, faqRevealed] = useRevealOnce(reduceEffects);

  // Clean up processing image object URL and abort in-flight request on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (processingFile.previewUrl) {
        URL.revokeObjectURL(processingFile.previewUrl);
      }
    };
  }, [processingFile.previewUrl]);

  // Sync global "Where am I" flow progress indicator
  useEffect(() => {
    if (flowState === "loading") {
      onFlowStepChange?.(2);
    } else if (flowState === "success") {
      onFlowStepChange?.(3);
    } else {
      onFlowStepChange?.(1);
    }
  }, [flowState, onFlowStepChange]);

  function handleHeroPointerMove(event) {
    if (reduceEffects || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spot-x",
      `${event.clientX - rect.left}px`
    );
    event.currentTarget.style.setProperty(
      "--spot-y",
      `${event.clientY - rect.top}px`
    );
  }

  async function handleAnalyze(file) {
    if (flowState === "loading") return;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const isImg =
      file?.type?.startsWith("image/") ||
      /\.(jpe?g|png)$/i.test(file?.name || "");
    const nextPreview = isImg ? URL.createObjectURL(file) : null;

    setProcessingFile({
      name: file?.name || "Lab report",
      previewUrl: nextPreview,
    });
    setFlowState("loading");
    setErrorCode("");

    try {
      const result = await analyzeReport(file, { signal: controller.signal, language });
      if (controller.signal.aborted) return;

      onResultReady(result);
      setFlowState("success");
      navigate("/results");
    } catch (err) {
      if (err?.name === "AbortError" || controller.signal.aborted) {
        return;
      }
      setErrorCode(err?.code || "SERVER_ERROR");
      setFlowState("error");
    }
  }

  function handleTrySample() {
    if (flowState === "loading") return;
    const sample = getSampleReport();
    onResultReady(sample);
    onFlowStepChange?.(3);
    navigate("/results");
  }

  function handleRetry() {
    setErrorCode("");
    setProcessingFile({ name: "", previewUrl: null });
    setFlowState("idle");
  }

  if (flowState === "loading") {
    return (
      <div className="container page-pad">
        <Processing
          fileName={processingFile.name}
          previewUrl={processingFile.previewUrl}
        />
      </div>
    );
  }

  if (flowState === "error") {
    return (
      <div className="container page-pad">
        <ErrorBox errorCode={errorCode} onRetry={handleRetry} />
      </div>
    );
  }

  return (
    <div>
      {/* Hero with Upload Card */}
      <section
        className="hero-section spotlight-surface"
        aria-labelledby="hero-title"
        onPointerMove={handleHeroPointerMove}
      >
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-title">
              Understand your lab report in{" "}
              <span className="hero-shimmer">simple words</span>
            </h1>

            <p className="hero-subtitle">
              Upload a photo or PDF of your lab sheet. Get calm, everyday
              explanations of each test value and helpful questions to bring to
              your doctor.
            </p>

            <div className="trust-chips" aria-label="Key assurances">
              <span className="trust-chip">
                <ShieldCheck size={15} aria-hidden="true" />
                <span>No diagnosis</span>
              </span>
              <span className="trust-chip">
                <Lock size={15} aria-hidden="true" />
                <span>Not stored</span>
              </span>
              <span className="trust-chip">
                <Sparkles size={15} aria-hidden="true" />
                <span>Free to try</span>
              </span>
            </div>

            <HeroScannerIllustration />
          </div>

          <Upload
            onSubmit={handleAnalyze}
            onTrySample={handleTrySample}
            isSubmitting={flowState === "loading"}
            reduceEffects={reduceEffects}
          />
        </div>
      </section>

      {/* How it works — Bento Steps + Scroll-Drawn Connecting Line */}
      <section
        ref={howRef}
        className={
          howRevealed
            ? "container home-section reveal-section revealed"
            : "container home-section reveal-section"
        }
        aria-labelledby="how-title"
      >
        <div className="section-header">
          <h2 id="how-title" className="section-title">
            How it works
          </h2>
          <p className="section-subtitle">
            Three simple steps from a confusing lab sheet to clear, calm notes.
          </p>
        </div>

        <ol className="steps-bento">
          <li className="glass-card glass-card-interactive step-card">
            <div className="step-top">
              <span className="step-number">1</span>
              <span className="step-icon" aria-hidden="true">
                <Camera size={20} />
              </span>
            </div>
            <h3 className="step-title">Upload</h3>
            <p className="step-desc">
              Take a clear photo on your phone or pick a PDF, JPG, or PNG lab
              report.
            </p>
          </li>

          <li className="glass-card glass-card-interactive step-card">
            <div className="step-top">
              <span className="step-number">2</span>
              <span className="step-icon" aria-hidden="true">
                <ScanSearch size={20} />
              </span>
            </div>
            <h3 className="step-title">We read every test</h3>
            <p className="step-desc">
              Each test name, measured value, and printed range is checked
              carefully.
            </p>
          </li>

          <li className="glass-card glass-card-interactive step-card">
            <div className="step-top">
              <span className="step-number">3</span>
              <span className="step-icon" aria-hidden="true">
                <FileCheck2 size={20} />
              </span>
            </div>
            <h3 className="step-title">Get simple explanations</h3>
            <p className="step-desc">
              Read plain-language notes and copy tailored questions for your
              doctor visit.
            </p>
          </li>
        </ol>
      </section>

      {/* What you get — Bento Grid with Live Mini-Previews */}
      <section
        ref={whatRef}
        className={
          whatRevealed
            ? "container home-section reveal-section revealed"
            : "container home-section reveal-section"
        }
        aria-labelledby="what-title"
      >
        <div className="section-header">
          <h2 id="what-title" className="section-title">
            What you get
          </h2>
          <p className="section-subtitle">
            Clear insights designed to prepare you calmly for your doctor
            visit.
          </p>
        </div>

        <div className="bento-features">
          <article className="glass-card glass-card-interactive feature-card bento-wide">
            <div>
              <div className="feature-icon" aria-hidden="true">
                <FileCheck2 size={22} />
              </div>
              <h3 className="feature-title">Plain-language explanations</h3>
              <p className="feature-desc">
                Every test is explained in short, warm sentences without heavy
                medical jargon.
              </p>
            </div>
            <div className="mini-preview-box" aria-hidden="true">
              &ldquo;Hemoglobin carries oxygen in your blood. Your reading is
              just below the printed range.&rdquo;
            </div>
          </article>

          <article className="glass-card glass-card-interactive feature-card bento-half">
            <div>
              <div className="feature-icon" aria-hidden="true">
                <Gauge size={22} />
              </div>
              <h3 className="feature-title">Clear Low / Normal / High markers</h3>
              <p className="feature-desc">
                Visual range bars and colour + text badges show where each
                number sits.
              </p>
            </div>
            <div className="mini-preview-box" aria-hidden="true">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <strong className="mono-num">7,200 cells/µL</strong>
                <span className="status-badge badge-normal">
                  <Check size={12} /> Normal ✓
                </span>
              </div>
              <div className="mini-range-track">
                <div className="mini-range-zone" />
                <div className="mini-range-dot" />
              </div>
            </div>
          </article>

          <article className="glass-card glass-card-interactive feature-card bento-full">
            <div>
              <div className="feature-icon" aria-hidden="true">
                <MessageSquareQuote size={22} />
              </div>
              <h3 className="feature-title">Questions for your doctor</h3>
              <p className="feature-desc">
                A ready-to-copy checklist tailored to your report.
              </p>
            </div>
            <div className="mini-preview-box" aria-hidden="true">
              1. &ldquo;Should we recheck my fasting glucose on my next
              visit?&rdquo;
            </div>
          </article>
        </div>

        <div className="privacy-strip" role="note">
          <Lock size={18} aria-hidden="true" />
          <span>
            Your report is used only to create the explanation and is deleted
            right after processing.
          </span>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        ref={faqRef}
        className={
          faqRevealed
            ? "container home-section home-section-last reveal-section revealed"
            : "container home-section home-section-last reveal-section"
        }
        aria-labelledby="faq-title"
      >
        <div className="section-header">
          <h2 id="faq-title" className="section-title">
            Common questions
          </h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openFaqIndex === index;
            const panelId = `${faqBaseId}-faq-${index}`;

            return (
              <div key={item.question} className="glass-card faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    className={isOpen ? "faq-chevron open" : "faq-chevron"}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={panelId}
                  className={isOpen ? "faq-panel open" : "faq-panel"}
                >
                  <p className="faq-answer">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
