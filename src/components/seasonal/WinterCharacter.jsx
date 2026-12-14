"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { useLocale } from "next-intl";
import { artwork } from "./themes.mjs";
import styles from "./characters.module.css";

// Clip the original square illustrations in their own pixel coordinates.
// Reusing the same responsive image for each moving part needs one download.
const guide = `M409 296 Q438 183 556 138 L610 122
  C660 78 811 44 869 115 Q893 146 908 199
  C952 185 988 249 944 276 Q894 300 874 246 L886 222 L869 203 L831 194
  Q847 235 836 300 Q892 378 844 449 Q830 469 802 474
  L781 467 L767 490 Q812 514 799 579 L815 628 Q886 621 948 553
  Q931 461 964 476 Q973 480 960 521 L966 561 L1015 497
  Q1033 484 1032 507 L1001 554 L1054 535 Q1069 532 1064 550
  Q1038 576 982 573 Q901 659 817 669 L827 709 L883 879 L865 888
  C1001 1072 883 1179 636 1178 C363 1189 238 1081 332 876
  L363 814 Q344 791 361 749 L382 665 Q324 658 251 576
  Q202 581 176 561 Q171 535 193 548 L230 559 L196 509
  Q190 488 209 497 L259 548 L254 485 Q258 463 276 482 L276 568
  Q325 630 391 645 L405 594 Q381 555 435 500 L422 471
  L375 467 Q369 457 413 446 Q351 443 359 369 Q361 308 409 296Z
  M426 296 Q457 196 561 148 L593 137 Q484 193 460 316 L443 308Z`;

const body = `M607 104 C748 -36 913 83 953 248
  C1020 222 1059 336 987 361 Q906 381 904 312 L918 277
  L879 256 L858 286 Q880 318 846 356 Q861 405 823 441 L818 463
  Q1010 542 958 672 Q983 742 918 760 L895 798 L865 811 L871 831
  Q957 936 834 971 L810 1016 Q848 1071 797 1097 L811 1115
  Q877 1145 838 1183 Q788 1215 673 1184 L649 1164 L658 1088
  Q630 1076 636 1029 L612 992 L598 1024 Q610 1073 574 1094
  L574 1179 Q421 1223 383 1172 Q375 1111 439 1102 L439 1081
  Q393 1057 430 1013 L406 971 Q283 918 382 833 L396 790
  Q374 661 414 566 L422 494 L428 464
  Q380 409 429 356 Q406 295 474 269 L501 244 Q499 224 526 209
  Q529 110 607 104Z
  M826 593 Q843 602 847 614 L837 632Z`;
const sleeve = `M425 464 Q241 537 285 667 Q255 726 320 762
  Q366 840 431 779 Q493 721 424 688 L415 646 L390 638 L394 609
  L438 582 L462 519Z`;
// The patch underneath the moving mitten uses the adjacent red fabric.
const coat = "M427 566 Q375 690 391 777 L465 787 L465 594Z";

// Santa appears as the booking host (header button) and as the presenter in
// the service pages' "Is it right for you?" story. Both reuse one image.
const SANTA = { host: 128, presenter: 160 };

export default function WinterCharacter({ name, src }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [ready, setReady] = useState(false);
  const fr = useLocale() === "fr";
  const santa = Object.hasOwn(SANTA, name);
  const host = name === "host";
  const masks = santa ? { body, coat, sleeve } : { guide };
  const size = santa ? SANTA[name] : 256;
  return (
    <>
      <svg className={styles.defs} width="0" height="0" focusable="false">
        <defs>
          {Object.entries(masks).map(([part, path]) => (
            <clipPath key={part} id={id + part} clipPathUnits="objectBoundingBox">
              <path d={path} transform={`scale(${1 / artwork[name].width})`} clipRule="evenodd" />
            </clipPath>
          ))}
        </defs>
      </svg>
      <span className={styles.character} data-ready={ready}>
        <span className={styles.figure}>
          {Object.keys(masks).map((part, index) => (
            <span key={part} className={styles[part]} style={{ clipPath: `url(#${id + part})` }}>
              <Image
                src={src}
                alt=""
                width={size}
                height={size}
                draggable={false}
                onLoad={index === 0 ? () => setReady(true) : undefined}
              />
            </span>
          ))}
        </span>
        {name === "presenter" && (
          <span className={styles.words} data-one="">
            <span>{fr ? "Vous vous reconnaissez ?" : "Sound like you?"}</span>
          </span>
        )}
        {host && (
          <>
            <span className={styles.words}>
              <span>{fr ? "Réservez ici !" : "Book here!"}</span>
              <span>{fr ? "Touchez ici !" : "Tap here!"}</span>
            </span>
            <span className={styles.tap} />
          </>
        )}
      </span>
    </>
  );
}
