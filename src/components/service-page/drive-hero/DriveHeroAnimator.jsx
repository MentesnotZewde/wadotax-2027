"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./DriveHero.module.css";

gsap.registerPlugin(useGSAP);

/* Offsets from the chat photo bubble to each record thumbnail (SVG units). */
const FLY = [
  { x: 401, y: -61 },
  { x: 401, y: -121 },
];

/**
 * The driver photographs the odometer while parked and sends it to WadoTax;
 * the reading is saved. The car then drives a year, a second photo is sent
 * and the record shows the year's kilometres. Loops after the loader, only
 * on screen in a visible tab; reduced motion and no-JS keep the finished still.
 */
export default function DriveHeroAnimator({ startKm, endKm, children }) {
  const copy = useCopy();

  const root = useRef(null);
  const ready = useLoaderDone();

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current;
        const q = gsap.utils.selector(el);
        const one = (sel) => q(sel)[0];
        const odos = q("[data-dh-odo]");
        const km = { v: startKm };
        const writeKm = () => {
          const text = Math.round(km.v).toLocaleString("en-CA");
          odos.forEach((t) => (t.textContent = text + (t.dataset.dhOdo || "")));
        };
        const speed = one("[data-dh-needle='speed']");
        const rpm = one("[data-dh-needle='rpm']");
        const origin = (n) => `${n.dataset.cx} ${n.dataset.cy}`;
        const speedText = one("[data-dh-readout='speed']");
        const rpmText = one("[data-dh-readout='rpm']");
        const gauges = { s: 0, r: 0 };
        const writeGauges = () => {
          speedText.textContent = String(Math.round(gauges.s));
          rpmText.textContent = gauges.r.toFixed(1);
        };
        const camera = one("[data-dh-camera]");
        const chat = one("[data-dh-chat]");
        const bubble = one("[data-dh-bubble]");
        const sent = one("[data-dh-sent]");
        const reply = one("[data-dh-reply]");
        const thumbs = q("[data-dh-thumb]");
        const checks = q("[data-dh-check]");
        const values = q("[data-dh-value]");
        const pending = one("[data-dh-pending]");
        const total = one("[data-dh-total]");
        const kmTotal = { v: 0 };
        const writeTotal = () =>
          (total.textContent = `${Math.round(kmTotal.v).toLocaleString("en-CA")} km`);
        const pop = { scale: 0, transformOrigin: "50% 50%" };
        const parked = q("[data-dh-gear='P'],[data-dh-state='parked']");
        const driving = q("[data-dh-gear='D'],[data-dh-state='driving']");

        const street = one("[data-dh-street]");
        const world = one("[data-dh-world]");
        const scene = one("[data-dh-scene]");
        const driver = one("[data-dh-driver]");
        const frames = q("[data-dh-frame]");
        const stride = { f: 0 };
        let shown = 0;
        const showFrame = () => {
          const next = Math.floor(stride.f) % frames.length;
          if (next === shown) return;
          frames[shown].style.visibility = "hidden";
          frames[next].style.visibility = "visible";
          shown = next;
        };
        const door = one("[data-dh-door]");
        const seated = one("[data-dh-seated]");
        const car = one("[data-dh-car]");

        // One entrance: the street fades up.
        const master = gsap.timeline({ paused: true });
        master.from(world, { y: 16, opacity: 0, duration: 0.6, ease: "power2.out" }, 0);

        // A photo session: frame, scan, shutter, send, reply, file it.
        const shoot = (tl, t, i) => {
          tl.to(chat, { opacity: 0, duration: 0.3 }, t)
            .to(camera, { opacity: 1, duration: 0.3 }, t)
            .fromTo(
              one("[data-dh-bracket]"),
              { scale: 1.25, opacity: 0, transformOrigin: "50% 50%" },
              { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2)" },
              t + 0.3,
            )
            .fromTo(
              one("[data-dh-scan]"),
              { y: 0, opacity: 1 },
              { y: 96, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 1 },
              t + 0.6,
            )
            .to(one("[data-dh-scan]"), { opacity: 0, duration: 0.15 }, t + 1.8)
            .to(
              one("[data-dh-shutter]"),
              { scale: 0.78, transformOrigin: "50% 50%", duration: 0.12, yoyo: true, repeat: 1 },
              t + 1.85,
            )
            .fromTo(
              one("[data-dh-flash]"),
              { opacity: 0 },
              { opacity: 0.95, duration: 0.07 },
              t + 1.9,
            )
            .to(one("[data-dh-flash]"), { opacity: 0, duration: 0.4 }, t + 1.97)
            .set([bubble, sent, reply], { opacity: 0 }, t + 2)
            .to(camera, { opacity: 0, duration: 0.3 }, t + 2.15)
            .to(chat, { opacity: 1, duration: 0.3 }, t + 2.15)
            .fromTo(
              bubble,
              { opacity: 0, y: 30, scale: 0.8, transformOrigin: "100% 100%" },
              { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.8)" },
              t + 2.4,
            )
            .to(sent, { opacity: 1, duration: 0.3 }, t + 2.8)
            .fromTo(
              reply,
              { opacity: 0, y: 14, scale: 0.9, transformOrigin: "0% 100%" },
              { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.8)" },
              t + 3.2,
            )
            .fromTo(
              thumbs[i],
              { x: FLY[i].x, y: FLY[i].y, scale: 1.15, opacity: 0, transformOrigin: "50% 50%" },
              { opacity: 1, duration: 0.1 },
              t + 3.6,
            )
            .to(thumbs[i], { x: 0, y: 0, scale: 1, duration: 0.9, ease: "power3.inOut" }, t + 3.65)
            .to(values[i], { opacity: 1, duration: 0.4 }, t + 4.4)
            .to(checks[i], { scale: 1, duration: 0.45, ease: "back.out(2.4)" }, t + 4.45);
        };

        const loop = gsap.timeline({ repeat: -1 });
        loop
          .call(
            () => {
              km.v = startKm;
              writeKm();
              kmTotal.v = 0;
              writeTotal();
            },
            null,
            0,
          )
          .set(camera, { opacity: 0 }, 0)
          .set(chat, { opacity: 1 }, 0)
          .set([bubble, sent, reply], { opacity: 0 }, 0)
          .set(thumbs, { opacity: 0 }, 0)
          .set(values, { opacity: 0 }, 0)
          .set(checks, pop, 0)
          .set(pending, { opacity: 1 }, 0)
          .set(total, { opacity: 0 }, 0)
          .set(parked, { opacity: 1 }, 0)
          .set(driving, { opacity: 0 }, 0)
          .set(street, { opacity: 1 }, 0)
          .set(world, { scale: 1, svgOrigin: "410 324" }, 0)
          .set(scene, { opacity: 0 }, 0)
          .set(driver, { x: -360, y: 0, scale: 1, opacity: 1, svgOrigin: "0 0" }, 0)
          .set(door, { scaleX: 1, svgOrigin: "351 378" }, 0)
          .set(seated, { opacity: 0 }, 0);

        // The driver walks to the taxi and gets in.
        // Three and a half stride cycles end on a standing frame.
        const walk = 2.3;
        const cycles = 3.5;
        loop
          .to(driver, { x: 0, duration: walk, ease: "none" }, 0.2)
          .fromTo(
            stride,
            { f: 0 },
            {
              f: frames.length * cycles,
              duration: walk,
              ease: "none",
              onUpdate: showFrame,
              onComplete: showFrame,
            },
            0.2,
          )
          .to(door, { scaleX: 0.18, duration: 0.4, ease: "power2.out" }, 2.6)
          .to(driver, { x: 97, y: -16, scale: 0.8, duration: 0.6, ease: "power1.in" }, 3)
          .to(driver, { opacity: 0, duration: 0.25 }, 3.35)
          .to(seated, { opacity: 1, duration: 0.2 }, 3.4)
          .to(door, { scaleX: 1, duration: 0.3, ease: "power2.in" }, 3.6)
          .to(car, { y: 3, duration: 0.1, yoyo: true, repeat: 1 }, 3.9)
          // Zoom through the windshield to the dashboard.
          .to(world, { scale: 3.4, duration: 1, ease: "power2.in" }, 4.2)
          .to(street, { opacity: 0, duration: 0.4 }, 4.8)
          .fromTo(
            scene,
            { opacity: 0, scale: 0.92, svgOrigin: "280 238" },
            { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
            4.9,
          );
        const P = 5.4;

        // Jan 1: the first photo.
        shoot(loop, P + 0.4, 0);

        // A year of driving.
        const drive = P + 5.6;
        loop
          .to(chat, { opacity: 0.35, duration: 0.4 }, drive)
          .to(parked, { opacity: 0, duration: 0.25 }, drive)
          .to(driving, { opacity: 1, duration: 0.25 }, drive + 0.2)
          .fromTo(
            speed,
            { rotation: 0, svgOrigin: origin(speed) },
            { rotation: 140, duration: 0.7, ease: "power2.out" },
            drive + 0.3,
          )
          .fromTo(
            rpm,
            { rotation: 0, svgOrigin: origin(rpm) },
            { rotation: 95, duration: 0.7, ease: "power2.out" },
            drive + 0.3,
          )
          .to(
            gauges,
            { s: 84, r: 2.6, duration: 0.7, ease: "power2.out", onUpdate: writeGauges },
            drive + 0.3,
          )
          .to(km, { v: endKm, duration: 2.2, ease: "power1.inOut", onUpdate: writeKm }, drive + 0.5)
          .to(speed, { rotation: 0, duration: 0.6, ease: "power2.inOut" }, drive + 2.6)
          .to(rpm, { rotation: 0, duration: 0.6, ease: "power2.inOut" }, drive + 2.6)
          .to(
            gauges,
            { s: 0, r: 0, duration: 0.6, ease: "power2.inOut", onUpdate: writeGauges },
            drive + 2.6,
          )
          .to(driving, { opacity: 0, duration: 0.25 }, drive + 3)
          .to(parked, { opacity: 1, duration: 0.25 }, drive + 3.2);

        // Dec 31: the second photo completes the record.
        const end = drive + 3.6;
        shoot(loop, end, 1);
        loop
          .to(pending, { opacity: 0, duration: 0.3 }, end + 4.3)
          .to(total, { opacity: 1, duration: 0.3 }, end + 4.9)
          .to(
            kmTotal,
            { v: endKm - startKm, duration: 1, ease: "power2.out", onUpdate: writeTotal },
            end + 4.9,
          )
          .to({}, { duration: 2.4 }, end + 5.9)
          .to([thumbs, values, checks, total].flat(), { opacity: 0, duration: 0.4 }, end + 8.3)
          .to([bubble, sent, reply], { opacity: 0, duration: 0.4 }, end + 8.3)
          // Back to the street for the next loop.
          .set(world, { scale: 1 }, end + 8.6)
          .set(driver, { x: -360, y: 0, scale: 1, opacity: 1 }, end + 8.6)
          .set(seated, { opacity: 0 }, end + 8.6)
          .to(scene, { opacity: 0, duration: 0.5 }, end + 8.6)
          .to(street, { opacity: 1, duration: 0.5 }, end + 8.6);
        master.add(loop, 0);

        let visible = false;
        const update = () => {
          if (visible && !document.hidden) master.play();
          else master.pause();
        };
        const observer = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            update();
          },
          { threshold: 0.2 },
        );
        observer.observe(el);
        document.addEventListener("visibilitychange", update);
        return () => {
          observer.disconnect();
          document.removeEventListener("visibilitychange", update);
          km.v = endKm;
          writeKm();
          kmTotal.v = endKm - startKm;
          writeTotal();
          gauges.s = 0;
          gauges.r = 0;
          writeGauges();
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <figure ref={root} className={styles.figure} data-drive-hero>
      {children}
      <figcaption className="sr-only">
        {copy(
          "Illustration: a driver walks to a parked taxi and gets in. In the parked car, the driver photographs the odometer and sends the photo to WadoTax in a chat, which replies that it is saved to the vehicle record. After a year of driving a second photo is sent, and the record shows the start and end of year readings (sample 48,250 and 72,250 km) and 24,000 km driven that year. Business kilometres come from the trip log.",
        )}
      </figcaption>
    </figure>
  );
}
