"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { artwork, positions } from "./themes.mjs";
import styles from "./decor.module.css";

gsap.registerPlugin(useGSAP);
const Gestures = dynamic(() => import("./Gestures"));
const WinterCharacter = dynamic(() => import("./WinterCharacter"));
const Garland = dynamic(() => import("./Garland"));
const FitScene = dynamic(() => import("./FitScene"));
const serverMatch = () => false;
function useMedia(query) {
  const subscribe = useCallback(
    (notify) => {
      const list = matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => matchMedia(query).matches, serverMatch);
}

export default function Layer(props) {
  const { name, slot } = props;
  const layout = positions[slot];
  const fits = useMedia(layout.media || "all");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const phone = useMedia("(max-width: 767px)");
  if (!fits) return null;
  const item = <Artwork {...props} layout={layout} phone={phone} reduced={reduced} />;
  // The footer clips its animated circles. Its snowy rim straddles that boundary.
  return layout.edge ? (
    <div aria-hidden="true" className={styles.edge}>
      {item}
    </div>
  ) : (
    item
  );
}

function Artwork({ name, slot, paused, options, layout, reduced, phone }) {
  const anchor = useRef(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const art = artwork[name];
  const effect = !reduced && options.effects[art.motion] ? art.motion : undefined;
  const running = !paused && visible;
  const peek = useRef(null);

  useEffect(() => {
    const node = anchor.current;
    const warmup = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          warmup.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    const playback = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    warmup.observe(node);
    playback.observe(node);
    return () => {
      warmup.disconnect();
      playback.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      if (effect !== "peek") return;
      peek.current = gsap.fromTo(
        anchor.current.firstElementChild,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.68, ease: "power2.out", paused: true },
      );
      return () => {
        peek.current = null;
      };
    },
    { scope: anchor, dependencies: [effect], revertOnUpdate: true },
  );
  useEffect(() => {
    peek.current?.timeScale(options.speed).paused(!(running && loaded));
  }, [loaded, running, options.speed, effect]);

  const shared = {
    ref: anchor,
    "aria-hidden": true,
    "data-seasonal": slot,
    "data-art": name,
    "data-motion": effect,
    "data-running": running ? "yes" : "no",
    className: styles.layer,
    style: {
      "--speed": options.speed,
      "--wait": (layout.delay || 0) + "s",
      "--ratio": art.width ? art.width + "/" + art.height : undefined,
    },
  };
  const src = art.file ? "/seasonal/" + art.file : null;
  if (name === "host" || name === "guide") {
    return <span {...shared}>{near && <WinterCharacter name={name} src={src} />}</span>;
  }
  if (name === "fitScene") {
    return <span {...shared}>{near && <FitScene compact={slot === "service.fitStage"} />}</span>;
  }
  if (name === "garland" || name === "hangers") {
    return <span {...shared}>{near && <Garland phone={phone} part={name} />}</span>;
  }
  if (layout.svg) {
    // Coordinates are local to the original animated SVG group.
    const { x, y, width, rotation = 0, mirror = false } = layout.fit?.[name] ?? layout.svg;
    return (
      <g {...shared} transform={`translate(${x} ${y}) rotate(${rotation})`}>
        <g transform={mirror ? `translate(${width} 0) scale(-1 1)` : undefined}>
          <image
            className={styles.art}
            href={near ? src : undefined}
            width={width}
            height={(width * art.height) / art.width}
          />
        </g>
      </g>
    );
  }
  if (name === "snow") {
    const count = Math.round(layout.flakes * options.snow * (phone ? 0.52 : 1));
    return (
      <span {...shared} className={styles.layer + " " + styles.sky}>
        {visible &&
          Array.from({ length: count }, (_, i) => {
            // Stable, scattered starting positions on both sides of the headline.
            const lane = 1 + ((i * 7.13) % (phone ? 10 : 23));
            const x = layout.sideLanes ? (i % 2 ? lane : 100 - lane) : (i * 37.13 + 3) % 100;
            const crystal = i % 9 === 2;
            const size = crystal ? 17 : [5, 10, 7, 12, 6, 8, 4][i % 7];
            const scale = (layout.sideLanes ? 1 : 0.72) * (phone ? 0.78 : 1);
            const seconds = (layout.sideLanes ? 12 : 8) + (i % 8);
            const phase = (i * 0.618034 + 0.19) % 1;
            return (
              <i
                key={i}
                style={{
                  left: x + "%",
                  width: size * scale + "px",
                  top: reduced ? phase * 100 + "%" : undefined,
                  animationDuration: seconds / options.speed + "s",
                  animationDelay: (-phase * seconds) / options.speed + "s",
                }}
              >
                {crystal && (
                  <svg
                    viewBox="0 0 24 24"
                    width="100%"
                    height="100%"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  >
                    {[0, 60, 120].map((angle) => (
                      <path
                        key={angle}
                        transform={"rotate(" + angle + " 12 12)"}
                        d="M12 1v22M9 3l3 3 3-3M9 21l3-3 3 3"
                      />
                    ))}
                  </svg>
                )}
              </i>
            );
          })}
      </span>
    );
  }
  const { santaWave, snowmanWave, blink, scarf } = options.effects;
  const gestures =
    !reduced &&
    (name === "santa" ? santaWave : name === "snowman" && (snowmanWave || blink || scarf));
  return (
    <span {...shared}>
      <span className={styles.art}>
        {near && (
          <Image
            unoptimized
            loading="lazy"
            src={src}
            alt=""
            width={art.width}
            height={art.height}
            draggable={false}
            onLoad={() => setLoaded(true)}
          />
        )}
        {gestures && loaded && <Gestures name={name} src={src} effects={options.effects} />}
      </span>
    </span>
  );
}
