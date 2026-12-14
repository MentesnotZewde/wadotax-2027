"use client";
import { useCopy } from "@/i18n/copy";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { SCENES } from "./content";
import { BUILDERS } from "./timelines";
import { SceneDefs } from "./scenes/parts";
import ChatScene from "./scenes/ChatScene";
import DriveScene from "./scenes/DriveScene";
import PersonalScene from "./scenes/PersonalScene";
import BusinessScene from "./scenes/BusinessScene";
import BenefitsScene from "./scenes/BenefitsScene";
import ReadyScene from "./scenes/ReadyScene";
import styles from "./WadoTaxExperience.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

const ART = {
  chat: ChatScene,
  drive: DriveScene,
  personal: PersonalScene,
  business: BusinessScene,
  benefits: BenefitsScene,
  ready: ReadyScene,
};

function useMedia(query) {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * Interactive story: one stage, six scenes. The story plays once on first view
 * (with pause), stops after the last scene and never hijacks scrolling. Scene
 * entrances pause offscreen and in background tabs. Manual selection is always
 * available. Reduced motion shows each scene's complete static state.
 */
export default function ExperienceStory({ ctaHref, ctaLabel }) {
  const copy = useCopy();

  const root = useRef(null);
  const stage = useRef(null);
  const timelines = useRef([]);
  const sceneClock = useRef(null);
  const swipe = useRef(null);
  const started = useRef(false);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const compact = useMedia("(max-width: 767px)");
  const [index, setIndex] = useState(0);
  // idle: manual browsing; playing: auto-advancing; paused: frozen by the visitor.
  const [mode, setMode] = useState("idle");
  const [ended, setEnded] = useState(false);
  const [run, setRun] = useState(0);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  // Build one paused timeline per scene (motion only).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const layers = Array.from(stage.current.querySelectorAll("[data-scene]"));
        timelines.current = layers.map((layer) => BUILDERS[layer.dataset.scene](layer, gsap));
        return () => {
          timelines.current.forEach((tl) => tl.progress(1).kill());
          timelines.current = [];
        };
      });

      // Subtle pointer parallax on fine pointers: depth groups drift with the cursor.
      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        const el = stage.current;
        const layers = Array.from(el.querySelectorAll("[data-depth]")).map((g) => ({
          depth: Number(g.dataset.depth),
          x: gsap.quickTo(g, "x", { duration: 0.8, ease: "power3.out" }),
          y: gsap.quickTo(g, "y", { duration: 0.8, ease: "power3.out" }),
        }));
        const move = (e) => {
          const r = el.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - 0.5;
          const dy = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach((l) => {
            l.x(dx * 14 * l.depth);
            l.y(dy * 10 * l.depth);
          });
        };
        const leave = () => layers.forEach((l) => (l.x(0), l.y(0)));
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Visibility: in view (with autoplay on first view) and tab visibility.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setMode("playing");
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(stage.current);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // A new scene (or a replay) restarts its entrance from the beginning.
  useEffect(() => {
    timelines.current[index]?.restart();
  }, [index, run]);

  // Scene timing is independent of the browsing controls.
  useEffect(() => {
    if (mode === "idle" || reduced) {
      sceneClock.current?.kill();
      sceneClock.current = null;
      return;
    }
    const key = `${index}-${run}`;
    if (sceneClock.current?.data === key) return;
    sceneClock.current?.kill();
    sceneClock.current = gsap.to(
      { elapsed: 0 },
      {
        elapsed: 1,
        duration: SCENES[index].duration,
        ease: "none",
        paused: true,
        data: key,
        onComplete: () => {
          if (index >= SCENES.length - 1) {
            setMode("idle");
            setEnded(true);
          } else setIndex(index + 1);
        },
      },
    );
  }, [index, run, mode, reduced]);

  // Gate all motion on visibility, tab state and the visitor's pause.
  useEffect(() => {
    const active = visible && pageVisible;
    const tl = timelines.current[index];
    if (tl) {
      if (active && mode !== "paused") tl.play();
      else tl.pause();
    }
    const clock = sceneClock.current;
    if (clock) {
      if (active && mode === "playing") clock.play();
      else clock.pause();
    }
  }, [index, run, mode, visible, pageVisible, reduced]);

  useEffect(() => () => sceneClock.current?.kill(), []);

  const choose = (i) => {
    setMode("idle");
    setEnded(false);
    setIndex(i);
    setRun((r) => r + 1);
  };
  const step = (dir) => choose((index + dir + SCENES.length) % SCENES.length);
  const onStageKeyDown = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      choose(event.key === "Home" ? 0 : SCENES.length - 1);
    }
  };
  const startSwipe = (event) => {
    if (!event.isPrimary || event.pointerType === "mouse") return;
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const finishSwipe = (event) => {
    const gesture = swipe.current;
    swipe.current = null;
    if (!gesture || gesture.id !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };
  const toggle = () => {
    if (mode === "playing") setMode("paused");
    else if (mode === "paused") setMode("playing");
    else if (ended) {
      setEnded(false);
      setIndex(0);
      setRun((r) => r + 1);
      setMode("playing");
    } else {
      setRun((r) => r + 1);
      setMode("playing");
    }
  };

  const scene = copy(SCENES)[index];
  const playLabel =
    mode === "playing"
      ? "Pause story"
      : mode === "paused"
        ? "Resume story"
        : ended
          ? "Replay story"
          : "Play story";
  const PlayIcon = mode === "playing" ? Pause : ended ? RotateCcw : Play;

  return (
    <div ref={root} className={styles.story}>
      <SceneDefs />
      <div className={styles.stageWrap}>
        <div
          ref={stage}
          className={styles.stage}
          data-mode={mode}
          role="group"
          aria-roledescription="carousel"
          aria-label={copy("The WadoTax experience story")}
          aria-describedby="experience-story-instructions"
          tabIndex={0}
          onKeyDown={onStageKeyDown}
          onPointerDown={startSwipe}
          onPointerUp={finishSwipe}
          onPointerCancel={() => {
            swipe.current = null;
          }}
        >
          <div className={styles.stageBar} aria-hidden="true">
            <span className={styles.stageScene}>{scene.label}</span>
            <span className={styles.stageTag}>{copy("Illustrative")}</span>
          </div>
          <div className={styles.art}>
            {copy(SCENES).map((s, i) => {
              const Art = ART[s.id];
              const active = i === index;
              return (
                <div
                  key={s.id}
                  data-scene={s.id}
                  data-active={active || undefined}
                  className={styles.layer}
                  aria-hidden={!active}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${s.title}, ${copy("scene")} ${i + 1} / ${SCENES.length}`}
                >
                  <Art compact={compact} />
                </div>
              );
            })}
          </div>
        </div>
        <div
          className={styles.scenePicker}
          role="group"
          aria-label={copy("Explore the experience")}
        >
          {copy(SCENES).map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={styles.sceneDot}
              aria-pressed={i === index}
              aria-label={`${copy("Show scene")} ${s.title}`}
              title={s.title}
              onClick={() => choose(i)}
            />
          ))}
        </div>
        <p id="experience-story-instructions" className="sr-only">
          {copy("Choose a scene below, swipe, or use the left and right arrow keys to explore.")}
        </p>
      </div>

      <div className={styles.panel}>
        <div className={styles.detail} aria-live={mode === "playing" ? "off" : "polite"}>
          <h3 className={styles.detailTitle}>{scene.title}</h3>
          <p className={styles.detailText}>{scene.description}</p>
        </div>

        <div className={styles.controls}>
          {reduced ? null : (
            <button
              type="button"
              className={styles.play}
              onClick={toggle}
              aria-pressed={mode === "playing"}
              aria-label={copy(playLabel)}
            >
              <PlayIcon aria-hidden="true" className={styles.controlIcon} />
              {copy(playLabel.replace(" story", ""))}
            </button>
          )}
          <a href={ctaHref} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            <span className={styles.ctaFill} aria-hidden="true" />
            <span className={styles.ctaLabel}>{ctaLabel}</span>
            <span className="sr-only"> {copy("(opens WhatsApp in a new tab)")}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
