import { Check } from "lucide-react";

const FLOW_STEPS = [
  { id: 1, label: "Upload" },
  { id: 2, label: "Reading" },
  { id: 3, label: "Results" },
];

// Slim 3-step "Where am I" cue shown across the main upload -> reading -> results flow
export default function FlowProgress({ currentStep }) {
  if (!currentStep) return null;

  return (
    <div className="flow-cue-wrap">
      <ol className="flow-cue-bar" aria-label="Your progress">
        {FLOW_STEPS.map((step, index) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;
          const stepClass = isCompleted
            ? "flow-cue-step completed"
            : isCurrent
              ? "flow-cue-step current"
              : "flow-cue-step";

          return (
            <li
              key={step.id}
              style={{ display: "contents" }}
            >
              <div
                className={stepClass}
                aria-current={isCurrent ? "step" : undefined}
              >
                <span className="flow-cue-num" aria-hidden="true">
                  {isCompleted ? <Check size={12} /> : step.id}
                </span>
                <span>{step.label}</span>
              </div>
              {index < FLOW_STEPS.length - 1 && (
                <div className="flow-cue-divider" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

