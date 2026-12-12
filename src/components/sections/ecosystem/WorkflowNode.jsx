import { place } from "./data";
import styles from "./WadoTaxEcosystem.module.css";

/** One numbered step of the filing workflow. */
export default function WorkflowNode({ step }) {
  return (
    <li
      className={styles.step}
      data-node={`step-${step.id}`}
      style={place((l) => l.steps[step.id])}
    >
      <span className={styles.glow} data-glow aria-hidden="true" />
      <span className={styles.stepNum} aria-hidden="true">
        {step.n}
      </span>
      <span className={styles.nodeText}>{step.label}</span>
    </li>
  );
}
