import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import { CAST, CSS_PALETTE, ROWS, SPRITE, personSvg } from "./people";
import CrowdCanvas from "./CrowdCanvas";
import TorontoScene from "./TorontoScene";
import styles from "./Crowd.module.css";

// Still crowd for reduced motion and no-JS: [cast id, left %, row, phase, facing].
const STILL = [
  ["teen", 3, 2, 0.1, 1],
  ["analyst", 9, 0, 0.3, 1],
  ["dog", 14, 0, 0.5, 1],
  ["shopper", 20, 1, 0.6, -1],
  ["consultant", 27, 0, 0.15, 1],
  ["hockey", 33, 0, 0.4, 1],
  ["commuter", 38, 2, 0.7, -1],
  ["retiree", 44, 0, 0.75, -1],
  ["engineer", 51, 1, 0.2, 1],
  ["newcomer", 58, 0, 0.35, 1],
  ["rainy", 64, 2, 0.55, -1],
  ["student", 70, 0, 0.45, -1],
  ["elder", 76, 1, 0.1, 1],
  ["child", 81, 0, 0.6, 1],
  ["parent", 86, 0, 0.3, 1],
  ["senior", 92, 1, 0.5, -1],
  ["texter", 97, 0, 0.8, -1],
];
const byId = Object.fromEntries(CAST.map((p) => [p.id, p]));

/**
 * Personal tax hero art: an illustrated Toronto street where everyday people
 * (employees, students, newcomers, families) walk past the city.
 */
export default function CityHero() {
  const copy = useCopy();

  return (
    <div className={styles.cityWrap} data-crowd>
      <Decor slot="personal.sky" />
      <TorontoScene />
      <div className={styles.street} aria-hidden="true">
        <div className={styles.still}>
          {STILL.map(([id, left, row, phase, dir]) => (
            <span
              key={id}
              className={styles.person}
              style={{
                left: `${left}%`,
                bottom: `${(1 - 0.96 + ROWS[row].lift) * 100}%`,
                height: `calc(var(--figure) * ${ROWS[row].size * (byId[id].scale ?? 1)})`,
                zIndex: 3 - row,
                transform: `translate(-50%, ${(1 - SPRITE.feet) * 100}%) scaleX(${dir})`,
              }}
              dangerouslySetInnerHTML={{ __html: personSvg(byId[id], phase, CSS_PALETTE) }}
            />
          ))}
        </div>
        <CrowdCanvas />
      </div>
      <p className="sr-only">
        {copy(
          "Illustration: a Toronto street with the CN Tower, City Hall and a streetcar, where employees, students, newcomers and families walk by.",
        )}
      </p>
    </div>
  );
}
