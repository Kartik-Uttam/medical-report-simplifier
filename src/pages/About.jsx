import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Ban,
  Cpu,
  FileCheck2,
  FileText,
  Lock,
  Sparkles,
  Trash2,
  Upload as UploadIcon,
} from "lucide-react";

const DATA_JOURNEY = [
  { label: "1. Upload", desc: "You select a PDF or photo", Icon: UploadIcon },
  { label: "2. Read in memory", desc: "Processed temporarily", Icon: Cpu },
  {
    label: "3. Explanation created",
    desc: "Shown only on this screen",
    Icon: FileCheck2,
  },
  {
    label: "4. File deleted",
    desc: "Nothing is stored anywhere",
    Icon: Trash2,
  },
];

// Editorial About & Privacy page with scroll-lit "Your data journey" timeline
export default function About() {
  const journeyRef = useRef(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const node = journeyRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setLit(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLit(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="container page-pad">
      <header className="about-hero">
        <h1>About &amp; Privacy</h1>
        <p>
          How Medical Report Simplifier turns lab values into plain language,
          what it never does, and why your report is never saved.
        </p>
      </header>

      <section
        ref={journeyRef}
        className="glass-card data-journey-card"
        aria-labelledby="journey-heading"
      >
        <h2 id="journey-heading" className="journey-title">
          Your data journey
        </h2>
        <ol className={lit ? "journey-steps lit" : "journey-steps"}>
          {DATA_JOURNEY.map(({ label, desc, Icon }) => (
            <li key={label} className="journey-step">
              <span className="journey-step-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <div>
                <div>{label}</div>
                <div
                  style={{
                    fontSize: "var(--text-xs)",
                    fontWeight: 400,
                    color: "var(--text-muted)",
                  }}
                >
                  {desc}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="about-sections-grid">
        <section className="glass-card about-section-card">
          <h2>
            <FileText size={19} aria-hidden="true" />
            <span>What it does</span>
          </h2>
          <p>
            Medical Report Simplifier turns confusing lab report numbers into
            calm, everyday language. It highlights which values are low, normal,
            or high compared to printed ranges and suggests helpful questions you
            can carry to your doctor&apos;s appointment.
          </p>
        </section>

        <section className="glass-card about-section-card">
          <h2>
            <Ban size={19} aria-hidden="true" />
            <span>What it never does</span>
          </h2>
          <p>
            This tool only explains lab terms in general words. It never gives a
            medical diagnosis, and it never suggests medicines, doses, or diets.
            Always discuss your report with a qualified doctor who knows your
            health history.
          </p>
        </section>

        <section className="glass-card about-section-card">
          <h2>
            <Lock size={19} aria-hidden="true" />
            <span>Your privacy</span>
          </h2>
          <p>
            Your uploaded report is used only to create the explanation and is
            deleted right after processing. Nothing is saved in a database or
            in your browser&apos;s storage, and there are no user accounts or
            report histories. Refreshing or closing the page clears your
            results.
          </p>
        </section>

        <section className="glass-card about-section-card">
          <h2>
            <AlertTriangle size={19} aria-hidden="true" />
            <span>Limits</span>
          </h2>
          <ul>
            <li>
              Blurry, dark, or cropped phone photos can cause values to be misread
              or marked unreadable.
            </li>
            <li>
              Explanations are based on general adult reference ranges and may
              not apply to children, pregnancy, or special medical conditions.
            </li>
            <li>
              This tool is for understanding your report only and is not a
              substitute for a doctor.
            </li>
          </ul>
        </section>

        <section
          className="glass-card about-section-card"
          style={{ gridColumn: "1 / -1" }}
        >
          <h2>
            <Sparkles size={19} aria-hidden="true" />
            <span>Credits</span>
          </h2>
          <p>
            Built with open-source libraries including React, React Router,
            Supabase JS, Lucide Icons, and Vite, alongside AI-assisted document
            reading and plain-language explanation tools.
          </p>
        </section>
      </div>

      <div className="about-cta-wrap">
        <Link to="/" className="btn btn-primary">
          <UploadIcon size={17} aria-hidden="true" />
          <span>Upload a report</span>
        </Link>
      </div>
    </div>
  );
}
