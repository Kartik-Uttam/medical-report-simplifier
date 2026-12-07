// Permanent disclaimer banner shown under the header on every screen
export default function Disclaimer() {
  return (
    <div className="disclaimer-banner" role="note" aria-label="Medical disclaimer">
      <p className="disclaimer-text">
        This tool explains lab values in general terms. It is not a diagnosis or
        medical advice. Please talk to a doctor about your results.
      </p>
    </div>
  );
}

