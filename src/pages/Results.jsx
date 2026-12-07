import { Link, useNavigate } from "react-router-dom";
import ResultsSummary from "../components/ResultsSummary";
import TestCard from "../components/TestCard";
import DoctorQuestions from "../components/DoctorQuestions";

// Displays simplified test results held in temporary React state
export default function Results({ result, onStartOver }) {
  const navigate = useNavigate();

  if (!result) {
    return (
      <section className="card empty-state">
        <h1>No report loaded yet</h1>
        <p>
          For your privacy, reports are never saved. Upload your lab report on
          the Home page to view a plain-language explanation.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </section>
    );
  }

  function handleStartOver() {
    onStartOver();
    navigate("/");
  }

  return (
    <div className="results-stack">
      {result.urgent_flag && (
        <div className="urgent-notice" role="status">
          <strong>Please follow up with a doctor</strong>
          Some values are far outside the usual range. Please consult a doctor
          soon.
        </div>
      )}

      <ResultsSummary summary={result.summary} />

      <section aria-labelledby="tests-heading">
        <h2 id="tests-heading" className="section-heading">
          Individual test breakdown
        </h2>

        <div className="tests-grid">
          {result.tests.map((test, index) => (
            <TestCard key={`${test.name}-${index}`} test={test} />
          ))}
        </div>
      </section>

      <DoctorQuestions questions={result.questions_for_doctor} />

      <div className="results-footer-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleStartOver}
        >
          Start over
        </button>
      </div>
    </div>
  );
}

