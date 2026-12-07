import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Camera,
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

const FAQ_ITEMS = [
  {
    question: "Is this a medical diagnosis?",
    answer:
      "No. Report Simplifier only explains lab test terms and printed reference ranges in plain words. It never diagnoses conditions or suggests medicines, doses, or diets.",
  },
  {
    question: "Is my report stored anywhere?",
    answer:
      "No. Your uploaded file is used only to generate the plain-language explanation and is deleted right after processing. Nothing is saved in a database or localStorage.",
  },
  {
    question: "What files and photos work best?",
    answer:
      "PDF reports from labs or crisp, well-lit JPG/PNG photos taken straight-on work best. Avoid shadows, glare, or cropped edges so numbers stay readable.",
  },
  {
    question: "What if a test says Unreadable?",
    answer:
      "If a number or line is blurry or cut off, we mark it as Unreadable instead of guessing. Please check your original printed report or retake the photo.",
  },
];

// Clean inline SVG illustration for the Hero section (zero external image weight)
function HeroIllustration() {
  return (
    <svg
      className="hero-illustration"
      viewBox="0 0 360 170"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="16"
        y="12"
        width="210"
        height="146"
        rx="16"
        fill="var(--surface-card)"
        stroke="var(--border-soft)"
        strokeWidth="1.5"
      />
      <rect x="34" y="30" width="94" height="10" rx="5" fill="var(--teal-600)" opacity="0.85" />
      <rect x="34" y="48" width="142" height="7" rx="3.5" fill="var(--border-strong)" />
      <rect x="34" y="72" width="174" height="22" rx="8" fill="var(--status-normal-bg)" />
      <circle cx="48" cy="83" r="5" fill="var(--status-normal)" />
      <rect x="60" y="79" width="76" height="8" rx="4" fill="var(--status-normal-text)" opacity="0.6" />
      <rect x="164" y="79" width="32" height="8" rx="4" fill="var(--status-normal)" />

      <rect x="34" y="102" width="174" height="22" rx="8" fill="var(--status-slight-bg)" />
      <circle cx="48" cy="113" r="5" fill="var(--status-slight)" />
      <rect x="60" y="109" width="84" height="8" rx="4" fill="var(--status-slight-text)" opacity="0.65" />
      <rect x="164" y="109" width="32" height="8" rx="4" fill="var(--status-slight)" />

      <rect
        x="198"
        y="44"
        width="146"
        height="104"
        rx="14"
        fill="var(--surface-card)"
        stroke="var(--teal-500)"
        strokeWidth="1.5"
      />
      <circle cx="222" cy="68" r="10" fill="rgba(6, 182, 212, 0.16)" />
      <path
        d="M218 68l3 3 5.5-5.5"
        stroke="var(--teal-600)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="240" y="63" width="84" height="9" rx="4.5" fill="var(--text-primary)" opacity="0.75" />
      <rect x="214" y="92" width="114" height="7" rx="3.5" fill="var(--border-strong)" />
      <rect x="214" y="106" width="96" height="7" rx="3.5" fill="var(--border-strong)" />
      <rect x="214" y="120" width="70" height="7" rx="3.5" fill="var(--teal-500)" opacity="0.5" />
    </svg>
  );
}

export default function Home({ onResultReady }) {
  const [flowState, setFlowState] = useState("idle"); // idle | loading | success | error
  const [errorCode, setErrorCode] = useState("SERVER_ERROR");
  const [processingFileName, setProcessingFileName] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const abortControllerRef = useRef(null);
  const faqBaseId = useId();
  const navigate = useNavigate();

  // Abort any in-flight request if the user leaves Home while loading
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  async function handleAnalyze(file) {
    if (flowState === "loading") return;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setProcessingFileName(file?.name || "Lab report");
    setFlowState("loading");
    setErrorCode("");

    try {
      const result = await analyzeReport(file, { signal: controller.signal });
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
    navigate("/results");
  }

  function handleRetry() {
    setErrorCode("");
    setProcessingFileName("");
    setFlowState("idle");
  }

  if (flowState === "loading") {
    return (
      <div className="container page-pad">
        <Processing fileName={processingFileName} />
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
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-blob hero-blob-1" aria-hidden="true" />
        <div className="hero-blob hero-blob-2" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-title">
              Understand your lab report in{" "}
              <span className="hero-highlight">simple words</span>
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

            <HeroIllustration />
          </div>

          <Upload
            onSubmit={handleAnalyze}
            onTrySample={handleTrySample}
            isSubmitting={flowState === "loading"}
          />
        </div>
      </section>

      {/* How it works */}
      <section className="container home-section" aria-labelledby="how-title">
        <div className="section-header">
          <h2 id="how-title" className="section-title">
            How it works
          </h2>
          <p className="section-subtitle">
            Three quick steps from a confusing lab sheet to clear notes.
          </p>
        </div>

        <ol className="steps-grid">
          <li className="card card-interactive step-card">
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

          <li className="card card-interactive step-card">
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

          <li className="card card-interactive step-card">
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

      {/* What you get */}
      <section className="container home-section" aria-labelledby="what-title">
        <div className="section-header">
          <h2 id="what-title" className="section-title">
            What you get
          </h2>
          <p className="section-subtitle">
            Designed to help you prepare calmly for your next appointment.
          </p>
        </div>

        <div className="features-grid">
          <article className="card card-interactive feature-card">
            <div className="feature-icon" aria-hidden="true">
              <FileCheck2 size={22} />
            </div>
            <h3 className="feature-title">Plain-language explanations</h3>
            <p className="feature-desc">
              Every test is explained in short, everyday sentences without heavy
              medical jargon.
            </p>
          </article>

          <article className="card card-interactive feature-card">
            <div className="feature-icon" aria-hidden="true">
              <Gauge size={22} />
            </div>
            <h3 className="feature-title">Clear Low / Normal / High markers</h3>
            <p className="feature-desc">
              Accessible badges and visual range bars show where each number sits
              against printed ranges.
            </p>
          </article>

          <article className="card card-interactive feature-card">
            <div className="feature-icon" aria-hidden="true">
              <MessageSquareQuote size={22} />
            </div>
            <h3 className="feature-title">Questions for your doctor</h3>
            <p className="feature-desc">
              A ready-to-copy list of thoughtful questions tailored to the
              values on your report.
            </p>
          </article>
        </div>

        {/* Privacy reassurance strip */}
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
        className="container home-section home-section-last"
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
              <div key={item.question} className="card faq-item">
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
