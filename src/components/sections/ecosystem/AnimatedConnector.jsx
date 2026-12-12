import styles from "./WadoTaxEcosystem.module.css";

/**
 * A connector between two nodes: a quiet base line, a continuous "flow" of
 * small dots moving in the direction of travel (CSS), and an accent "pulse"
 * path the animator draws along it as a travelling glow.
 */
export default function AnimatedConnector({ id, d }) {
  return (
    <g data-connector={id}>
      <path d={d} className={styles.line} />
      <path d={d} className={styles.flow} />
      <path d={d} className={styles.pulse} data-pulse={id} />
    </g>
  );
}
