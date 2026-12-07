import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Upload from "../components/Upload";
import Processing from "../components/Processing";
import ErrorBox from "../components/ErrorBox";
import { analyzeReport } from "../services/api";

// Home screen managing the upload -> loading -> success/error flow
export default function Home({ onResultReady }) {
  const [flowState, setFlowState] = useState("idle"); // idle | loading | success | error
  const [errorCode, setErrorCode] = useState("SERVER_ERROR");

  const abortControllerRef = useRef(null);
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

  function handleRetry() {
    setErrorCode("");
    setFlowState("idle");
  }

  if (flowState === "loading") {
    return <Processing />;
  }

  if (flowState === "error") {
    return <ErrorBox errorCode={errorCode} onRetry={handleRetry} />;
  }

  return (
    <div>
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero-title">
          Understand your lab report in simple words
        </h1>
        <p className="hero-subtitle">
          Upload a clear photo or PDF of your blood or lab test report. Get calm,
          plain-language explanations and helpful questions for your doctor.
        </p>

        <ol className="steps-grid" aria-label="How it works">
          <li className="step-card">
            <span className="step-number" aria-hidden="true">
              1
            </span>
            <div>
              <h2 className="step-title">Upload</h2>
              <p className="step-desc">
                Choose a PDF or take a clear photo of your lab sheet.
              </p>
            </div>
          </li>

          <li className="step-card">
            <span className="step-number" aria-hidden="true">
              2
            </span>
            <div>
              <h2 className="step-title">We read every test</h2>
              <p className="step-desc">
                Each test value is matched against the printed normal range.
              </p>
            </div>
          </li>

          <li className="step-card">
            <span className="step-number" aria-hidden="true">
              3
            </span>
            <div>
              <h2 className="step-title">Get simple explanations</h2>
              <p className="step-desc">
                Read easy notes and save questions to ask at your doctor visit.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <Upload
        onSubmit={handleAnalyze}
        isSubmitting={flowState === "loading"}
      />
    </div>
  );
}

