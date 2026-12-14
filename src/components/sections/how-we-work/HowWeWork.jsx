import { useCopy } from "@/i18n/copy";
import { Decor } from "@/components/seasonal/Seasonal";
import HowWeWorkAnimator from "./HowWeWorkAnimator";
import StepIcon from "./StepIcon";
import { DESKTOP, MOBILE } from "./route";
import { STEPS } from "./steps";
import styles from "./HowWeWork.module.css";

const TILTS = [-8, 6, -5, 8, -6, 7, -7];

function RouteCap({ point: [x, y], mobile, end }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${mobile ? 0.65 : 1}) rotate(${end ? 10 : -10})`}>
      <ellipse cx="5" cy="17" rx="13" ry="3" className="fill-primary" />
      <ellipse cx="4" cy="0" rx="11" ry="17" className="fill-primary" />
      <path
        d="M8 -14 C18 -10 18 10 8 15"
        className="stroke-background-secondary"
        strokeWidth="1"
        fill="none"
      />
      <ellipse
        cx="0"
        cy="0"
        rx="11"
        ry="17"
        className="fill-accent stroke-primary"
        strokeWidth="1.5"
      />
    </g>
  );
}

function ProcessRoute({ geometry, steps, mobile = false }) {
  const { width, height, start, end, spots, route } = geometry;
  return (
    <div
      data-layout={mobile ? "mobile" : "desktop"}
      className={`${styles.route} ${mobile ? styles.mobile : styles.desktop}`}
      style={{
        aspectRatio: `${width} / ${height}`,
        "--route-start-x": `${(start[0] / width) * 100}%`,
        "--route-start-y": `${(start[1] / height) * 100}%`,
      }}
    >
      <svg viewBox={`0 0 ${width} ${height}`} className={styles.line} aria-hidden="true">
        <path d={route} className={styles.track} />
        <path data-hww-path d={route} className={styles.ink} />
        <RouteCap point={start} mobile={mobile} />
        <RouteCap point={end} mobile={mobile} end />
      </svg>
      <Decor slot="home.start" />
      <ol className={styles.steps}>
        {steps.slice(0, spots.length).map((step, i) => {
          const [x, y] = spots[i];
          return (
            <li
              key={step.icon}
              data-hww-item
              data-x={x}
              data-y={y}
              className={styles.step}
              style={{ left: `${(x / width) * 100}%`, top: `${(y / height) * 100}%` }}
            >
              <h3 className={styles.title} aria-label={`${step.left} ${step.right}`}>
                <span className={styles.leftWord}>{step.left}</span>
                <span data-hww-sticker className={styles.sticker}>
                  <StepIcon name={step.icon} tilt={TILTS[i]} className={styles.icon} />
                </span>
                <span className={styles.rightWord}>{step.right}</span>
              </h3>
              <p data-hww-pill className={styles.pill}>
                {step.body}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
export default function HowWeWork({ steps = STEPS }) {
  const copy = useCopy();

  return (
    <section id="how-we-work" aria-labelledby="how-we-work-title" className={styles.section}>
      <HowWeWorkAnimator className={styles.wrapper}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{copy("Our process")}</p>
          <h2 id="how-we-work-title" className={styles.heading}>
            {copy("How we work")}
          </h2>
        </header>
        <ProcessRoute geometry={DESKTOP} steps={copy(steps)} />
        <ProcessRoute geometry={MOBILE} steps={copy(steps)} mobile />
      </HowWeWorkAnimator>
    </section>
  );
}
