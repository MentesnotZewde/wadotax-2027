import { useCopy } from "@/i18n/copy";
import Image from "next/image";
import AnimatedConnector from "./AnimatedConnector";
import EcosystemAnimator from "./EcosystemAnimator";
import FlipTile from "./FlipTile";
import ServiceNode from "./ServiceNode";
import WorkflowNode from "./WorkflowNode";
import { ICONS } from "./icons";
import {
  ECOSYSTEM_HEADING,
  GROUPS,
  LAYOUTS,
  LINK_CHIPS,
  OUTCOMES,
  SERVICES,
  STEPS,
  place,
} from "./data";
import styles from "./WadoTaxEcosystem.module.css";

/** Connector lines for one layout ("d" desktop, "m" smaller screens). */
function Wires({ layout }) {
  const { W, H, routes } = LAYOUTS[layout];
  return (
    <svg
      className={styles.wires}
      data-layout={layout}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {Object.entries(routes).map(([id, d]) => (
        <AnimatedConnector key={id} id={id} d={d} />
      ))}
    </svg>
  );
}

/**
 * "The WadoTax ecosystem": channels and records on the left flow into the
 * WadoTax hub, which connects to services above, the filing workflow below
 * and outcomes on the right. Every screen size shows the same connected
 * diagram: a 1200 × 650 design space from 1024px, a compact 360 × 328 one
 * below. Everything is server-rendered; the client animator adds motion.
 */
export default function WadoTaxEcosystem() {
  const copy = useCopy();

  const { title, description } = copy(ECOSYSTEM_HEADING);
  return (
    <section id="ecosystem" aria-labelledby="ecosystem-title" className={styles.section}>
      <div className={styles.wrapper}>
        <header className={styles.head}>
          <h2 id="ecosystem-title" className={styles.heading}>
            {title}
          </h2>
          <p className={styles.description}>{description}</p>
        </header>

        <EcosystemAnimator>
          <div className={styles.diagram}>
            <Wires layout="d" />
            <Wires layout="m" />

            {copy(GROUPS).map((group) => (
              <div key={group.id} className={styles.group} style={place((l) => l.groups[group.id])}>
                <h3 className={styles.groupLabel}>{group.label}</h3>
                <ul className={styles.tiles}>
                  {group.tiles.map((tile) => (
                    <FlipTile key={tile.id} tile={tile} />
                  ))}
                </ul>
              </div>
            ))}

            {copy(LINK_CHIPS).map((chip) => (
              <span
                key={chip.id}
                className={styles.linkChip}
                style={{ "--x": chip.x, "--y": chip.y }}
                aria-hidden="true"
              >
                {copy(chip.label)}
              </span>
            ))}

            <div className={styles.hub} style={place((l) => l.hub)}>
              <span className={styles.hubGlow} data-hub-glow aria-hidden="true" />
              <Image
                src="/brand/wadotax-logo.svg"
                alt="WadoTax"
                width={656}
                height={620}
                className={styles.hubLogo}
              />
              <span className={styles.hubText}>{copy("Your tax team")}</span>
            </div>

            <h3 className={styles.blockLabel} style={place((l) => l.labels.services)}>
              Services
            </h3>
            <span className={styles.bar} style={place((l) => l.bar)} aria-hidden="true" />
            <ul className={styles.list}>
              {copy(SERVICES).map((s) => (
                <ServiceNode key={s.id} service={s} />
              ))}
            </ul>

            <h3
              className={`${styles.blockLabel} ${styles.workflowLabel}`}
              style={place((l) => l.labels.workflow)}
            >
              {copy("How filing works")}
            </h3>
            <ol className={styles.list}>
              {copy(STEPS).map((s) => (
                <WorkflowNode key={s.id} step={s} />
              ))}
            </ol>

            <h3 className={styles.blockLabel} style={place((l) => l.labels.outcomes)}>
              {copy("What you receive")}
            </h3>
            <ul className={styles.list}>
              {copy(OUTCOMES).map((o) => {
                const Icon = ICONS[o.icon];
                return (
                  <li
                    key={o.id}
                    className={styles.outcome}
                    data-node={`outcome-${o.id}`}
                    style={place((l) => l.outcomes[o.id])}
                  >
                    <span className={styles.outcomeGlow} data-glow aria-hidden="true" />
                    <span className={styles.outcomeIcon} aria-hidden="true">
                      <Icon strokeWidth={1.75} />
                    </span>
                    <span className={styles.outcomeText}>
                      <span className={styles.outcomeTitle}>{o.title}</span>
                      <span className={styles.outcomeSub}>{o.sub}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </EcosystemAnimator>
      </div>
    </section>
  );
}
