"use client";
import { useCopy } from "@/i18n/copy";
import { Decor } from "@/components/seasonal/Seasonal";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import { videos } from "./videos.mjs";
import s from "./about.module.css";

export default function VideoFan() {
  const copy = useCopy();

  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const playing = open ? videos[index] : null;
  const lastWheel = useRef(0);
  const fan = useRef(null);
  const restore = useRef(null);
  const dialog = useRef(null),
    start = useRef(null),
    ignoreUntil = useRef(0);
  const count = videos.length;
  const move = (step) => setIndex((old) => (old + step + count) % count);
  useEffect(() => {
    if (fan.current.contains(document.activeElement)) {
      fan.current.querySelector('[aria-current="true"]').focus({ preventScroll: true });
    }
  }, [index]);
  function play() {
    document.getElementById("wt-story")?.pause();
    restore.current = document.activeElement;
    setOpen(true);
    dialog.current.showModal();
  }
  return (
    <div
      role="region"
      aria-label={copy("WadoTax videos")}
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        const vertical = dialog.current.open && (e.key === "ArrowUp" || e.key === "ArrowDown");
        if (!vertical && e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        move(e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1);
      }}
    >
      <div
        ref={fan}
        className={s.fan}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          e.target.setPointerCapture(e.pointerId);
          start.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
        onPointerUp={(e) => {
          if (!e.isPrimary || !start.current) return;
          const dx = e.clientX - start.current.x;
          if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(e.clientY - start.current.y)) {
            ignoreUntil.current = Date.now() + 350;
            move(dx < 0 ? 1 : -1);
          }
          start.current = null;
        }}
      >
        <Decor slot="about.hangers" />
        <Decor slot="about.garland" />
        {videos.map(({ id, title, image, width, height, crop }, i) => {
          const pos = ((i - index + count + 3) % count) - 3,
            d = Math.abs(pos);
          const style = crop
            ? {
                width: (width / crop[2]) * 100 + "%",
                left: (-crop[0] / crop[2]) * 100 + "%",
                top: (-crop[1] / crop[3]) * 100 + "%",
                height: "auto",
              }
            : { inset: 0, width: "100%", height: "100%", objectFit: "cover" };
          return (
            <button
              type="button"
              key={id}
              className={s.card}
              style={{
                "--pos": pos,
                "--d": d,
                zIndex: 7 - d,
              }}
              aria-label={(pos ? copy("Select ") : copy("Play ")) + copy(title)}
              aria-current={pos ? undefined : "true"}
              tabIndex={pos ? -1 : 0}
              onClick={(e) => {
                if (e.detail && Date.now() < ignoreUntil.current) return;
                if (pos) setIndex(i);
                else play();
              }}
            >
              <Image
                src={image}
                width={width}
                height={height}
                alt=""
                sizes={crop ? "1200px" : "280px"}
                style={style}
                draggable={false}
              />
              {!pos && (
                <span>
                  <Play fill="currentColor" size={21} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className={s.controls}>
        <button type="button" aria-label={copy("Previous video")} onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <button type="button" aria-live="polite" onClick={play}>
          {copy("Play ·")} {copy(videos[index].title)}
        </button>
        <button type="button" aria-label={copy("Next video")} onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
      <dialog
        ref={dialog}
        className={s.dialog}
        aria-label={copy("TikTok video")}
        data-lenis-prevent=""
        onWheel={(event) => {
          if (event.ctrlKey || Math.abs(event.deltaY) < 4) return;
          const elapsed = event.timeStamp - lastWheel.current;
          lastWheel.current = event.timeStamp;
          if (elapsed > 250) move(Math.sign(event.deltaY));
        }}
        onClose={() => {
          setOpen(false);
          const target = fan.current.contains(restore.current)
            ? fan.current.querySelector('[aria-current="true"]')
            : restore.current;
          target?.focus({ preventScroll: true });
        }}
      >
        <div>
          <a
            href={playing ? "https://www.tiktok.com/@wadotax/video/" + playing.id : undefined}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy("Open on TikTok ↗")}
          </a>
          <button
            type="button"
            autoFocus
            aria-label={copy("Close video")}
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        {playing && (
          <iframe
            key={playing.id}
            title={copy(playing.title)}
            allow="autoplay; fullscreen"
            allowFullScreen
            src={"https://www.tiktok.com/player/v1/" + playing.id + "?autoplay=1&music_info=0"}
          />
        )}
        <div className={s.playerNav}>
          <button type="button" aria-label={copy("Previous video")} onClick={() => move(-1)}>
            <ArrowLeft size={20} /> {copy("Previous")}
          </button>
          <span role="status" aria-atomic="true">
            {index + 1} / {count}
            <span className="sr-only"> {playing?.title}</span>
          </span>
          <button type="button" aria-label={copy("Next video")} onClick={() => move(1)}>
            {copy("Next")} <ArrowRight size={20} />
          </button>
        </div>
      </dialog>
    </div>
  );
}
