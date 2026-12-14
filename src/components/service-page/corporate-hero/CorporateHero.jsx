import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import CorporateHeroAnimator from "./CorporateHeroAnimator";
import { CANADA_REGIONS, TORONTO } from "./canada-map";
import styles from "./CorporateHero.module.css";

/** Original T2 paperwork over a geographically accurate, locally rendered map. */
export default function CorporateHero() {
  const copy = useCopy();

  return (
    <CorporateHeroAnimator>
      <svg viewBox="0 0 560 460" className={styles.art} aria-hidden="true" focusable="false">
        <g data-canada-map>
          {CANADA_REGIONS.map(({ id, d }) => (
            <path
              key={id}
              d={d}
              data-province={id}
              className={`${styles.province} ${id === "CA-ON" ? styles.ontario : ""}`}
              fillRule="evenodd"
            />
          ))}
        </g>

        <path
          d={`M${TORONTO.x} ${TORONTO.y}C318 390 286 309 242 318`}
          className={styles.route}
          data-map-route
        />

        <g data-toronto-marker>
          <circle cx={TORONTO.x} cy={TORONTO.y} r="11" className={styles.pinHalo} data-pin-halo />
          <circle cx={TORONTO.x} cy={TORONTO.y} r="5" className={styles.pin} />
          <text x={TORONTO.x + 15} y={TORONTO.y + 5} className={styles.label}>
            Toronto
          </text>
        </g>

        {[0, 1].map((index) => (
          <g key={index} className={styles.slip} data-corporate-slip>
            <g transform={`translate(${365 + index * 14} ${229 + index * 22})`}>
              <path d="M0 0H26L36 10V46H0Z" className={styles.paper} />
              <path d="M26 0V10H36M8 21H27M8 28H24M8 35H19" className={styles.fineInk} />
            </g>
          </g>
        ))}

        <g data-t2-document>
          <rect
            x="93"
            y="242"
            width="166"
            height="194"
            rx="10"
            transform="rotate(5 176 339)"
            className={styles.paperBack}
          />
          <rect x="98" y="221" width="78" height="34" rx="7" className={styles.yellow} />
          <rect x="84" y="234" width="168" height="196" rx="10" className={styles.paper} />

          <text x="105" y="291" className={styles.title}>
            T2
          </text>
          <g transform="translate(204 254)" className={styles.ink}>
            <path d="M0 31H29M4 31V6H25V31M10 6V0H19V6M10 13H12M18 13H20M10 20H12M18 20H20M12 31V26H17V31" />
          </g>
          <text x="106" y="313" className={styles.smallLabel}>
            {copy("CORPORATE RETURN")}
          </text>
          <path d="M106 324H229" className={styles.fineInk} />

          <path d="M108 341L112 345L119 336" className={styles.ink} data-t2-check />
          <path d="M132 341H225M132 348H196" className={styles.fineInk} />
          <path d="M108 363L112 367L119 358" className={styles.ink} data-t2-check />
          <path d="M132 363H211M132 370H184" className={styles.fineInk} />
          <path d="M107 397H169M107 405H151" className={styles.fineInk} />

          <g data-t2-seal>
            <circle cx="223" cy="386" r="23" className={styles.yellow} />
            <path d="M213 386L220 393L233 378" className={styles.ink} data-t2-check />
          </g>
          <Decor slot="corporate.document" />
        </g>
      </svg>
    </CorporateHeroAnimator>
  );
}
