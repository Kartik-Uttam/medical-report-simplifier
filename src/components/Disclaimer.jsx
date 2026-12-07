import { Info } from "lucide-react";

// Permanent, non-dismissible disclaimer banner under the sticky header
export default function Disclaimer() {
  return (
    <div
      className="disclaimer-banner"
      role="note"
      aria-label="Medical disclaimer"
    >
      <div className="disclaimer-inner">
        <Info className="disclaimer-icon" size={16} aria-hidden="true" />
        <p className="disclaimer-text">
          This tool explains lab values in general terms. It is not a diagnosis
          or medical advice. Please talk to a doctor about your results.
        </p>
      </div>
    </div>
  );
}
