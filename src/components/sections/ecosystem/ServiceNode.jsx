import { place } from "./data";
import styles from "./WadoTaxEcosystem.module.css";

/** A service chip in the top bar. Lights up when a story reaches it. */
export default function ServiceNode({ service }) {
  return (
    <li
      className={styles.service}
      data-node={`service-${service.id}`}
      style={place((l) => l.services[service.id])}
    >
      <span className={styles.glow} data-glow aria-hidden="true" />
      <span className={styles.nodeText}>{service.label}</span>
    </li>
  );
}
