// Displays the plain-language overall summary card at the top of Results
export default function ResultsSummary({ summary }) {
  return (
    <section className="card summary-card" aria-labelledby="summary-heading">
      <h1 id="summary-heading" className="summary-title">
        Your report summary
      </h1>
      <p className="summary-body">{summary}</p>
    </section>
  );
}

