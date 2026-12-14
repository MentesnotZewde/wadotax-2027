"use client";

import Image from "next/image";
import WinterCharacter from "./WinterCharacter";
import { artwork } from "./themes.mjs";
import styles from "./fit-scene.module.css";

// A small Christmas scene for the service pages' "Is it right for you?"
// story: Santa (pointing at the question), two gifts and the tree on a snow
// mound. The compact version, beside the progress dashes, has no bubble.
export default function FitScene({ compact = false }) {
  const tree = artwork.tree;
  return (
    <span className={styles.scene} data-compact={compact ? "" : undefined}>
      <span className={styles.mound} />
      <span className={styles.tree}>
        <Image
          unoptimized
          loading="lazy"
          src={"/seasonal/" + tree.file}
          alt=""
          width={tree.width}
          height={tree.height}
          draggable={false}
        />
      </span>
      <svg className={styles.gifts} viewBox="0 0 120 72" aria-hidden="true" focusable="false">
        <g stroke="#0c1b38" strokeWidth="2.4" strokeLinejoin="round">
          <rect x="6" y="30" width="56" height="40" rx="3" fill="#ffcc00" />
          <rect x="2" y="21" width="64" height="12" rx="3" fill="#ffd41d" />
          <rect x="30" y="21" width="8" height="49" fill="#e32126" />
          <path d="M34 21c-14-16-28-5-14 0Zm0 0c14-16 28-5 14 0Z" fill="#e32126" />
          <rect x="70" y="42" width="44" height="28" rx="3" fill="#1d3263" />
          <rect x="67" y="35" width="50" height="10" rx="3" fill="#2a4579" />
          <rect x="88" y="35" width="7" height="35" fill="#ffcc00" />
          <path d="M91.5 35c-10-12-21-4-10 0Zm0 0c10-12 21-4 10 0Z" fill="#ffcc00" />
        </g>
        <path
          d="M10 26h20M74 39h12"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity=".7"
        />
      </svg>
      <span className={styles.santa}>
        <WinterCharacter name="presenter" src={"/seasonal/" + artwork.presenter.file} />
      </span>
    </span>
  );
}
