import { useCopy } from "@/i18n/copy";
import BrandIcon, { WORDMARKS, brandTitle } from "./BrandIcon";
import { ICONS } from "./icons";
import styles from "./WadoTaxEcosystem.module.css";

const faceName = (f) => (f.kind === "brand" ? brandTitle(f.brand) : f.label);

function FaceItem({ face, index }) {
  const copy = useCopy();

  if (face.kind === "brand") {
    return (
      <span data-item={index} data-kind="brand" className={styles.item}>
        {WORDMARKS.has(face.brand) ? (
          <BrandIcon brand={face.brand} className={styles.brandWide} />
        ) : (
          <>
            <BrandIcon brand={face.brand} className={styles.brand} />
            <span className={styles.itemLabel}>{brandTitle(face.brand)}</span>
          </>
        )}
      </span>
    );
  }
  if (face.kind === "text") {
    return (
      <span data-item={index} data-kind="text" className={styles.item}>
        <span className={styles.wordmark}>{copy(face.label)}</span>
        {face.sub ? <span className={styles.itemLabel}>{copy(face.sub)}</span> : null}
      </span>
    );
  }
  const Icon = ICONS[face.icon];
  return (
    <span data-item={index} data-kind="icon" className={styles.item}>
      <Icon aria-hidden="true" strokeWidth={1.75} className={styles.glyph} />
      <span className={styles.itemLabel}>{copy(face.label)}</span>
    </span>
  );
}

/**
 * A square tile that flips in 3D between its faces. Each face holds every
 * item; the animator chooses which one shows (front = 0, back = 1 at rest),
 * so the server markup is complete and the tile works without JavaScript.
 */
export default function FlipTile({ tile }) {
  const items = tile.faces.map((face, i) => <FaceItem key={i} face={face} index={i} />);
  return (
    <li className={styles.tile} data-tile={tile.id}>
      <span className="sr-only">{tile.faces.map(faceName).join(", ")}</span>
      <span className={styles.ring} data-ring aria-hidden="true" />
      <span className={styles.rotor} data-rotor aria-hidden="true">
        <span className={styles.face} data-face="front" data-show="0">
          {items}
        </span>
        <span className={styles.face} data-face="back" data-show="1">
          {items}
        </span>
      </span>
    </li>
  );
}
