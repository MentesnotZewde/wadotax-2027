"use client";
import { useCopy } from "@/i18n/copy";

import { useState, useRef, useEffect } from "react";
import { Send, ArrowUpRight, Copy } from "lucide-react";
import s from "./paper-plane.module.css";

export default function PaperPlane({ to }) {
  const copy = useCopy();

  const [draft, setDraft] = useState(null);
  const [folding, setFolding] = useState(false);
  const [copied, setCopied] = useState(false);
  const card = useRef(null);
  const stop = useRef(null);
  const review = useRef(null);
  const edit = useRef(null);
  useEffect(() => () => stop.current?.(), []);
  useEffect(() => {
    if (draft) review.current?.focus();
  }, [draft]);

  async function prepare(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const subject = copy("WadoTax enquiry") + " - " + data.service;
    const body = [data.message.trim(), "", data.name.trim(), data.email, data.phone.trim()]
      .join("\r\n")
      .trim();
    const finish = () => {
      setFolding(false);
      setDraft({ subject, body });
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    stop.current?.();
    let cancelled = false;
    stop.current = () => {
      cancelled = true;
    };
    setFolding(true);
    try {
      const { drawLetter, fly } = await import("./paper-flight");
      if (cancelled || !card.current) return;
      const rect = card.current.getBoundingClientRect();
      const texture = document.createElement("canvas");
      drawLetter(
        texture,
        rect.width,
        rect.height,
        Math.min(window.devicePixelRatio || 1, 2),
        data,
        "WadoTax",
        "#ffcc00",
      );
      stop.current = fly(rect, texture, finish);
    } catch {
      if (!cancelled) finish();
    }
  }

  return (
    <div className={s.stage}>
      <div className={s.paper} ref={card} data-folding={folding}>
        <div className={s.head}>
          <div>
            <span>
              {copy("To ·")} {to}
            </span>
            <h2>{draft ? copy("Your draft is ready") : copy("Write to us")}</h2>
          </div>
          <div className={s.stamp} aria-hidden="true">
            <Send size={28} />
            <b>CANADA</b>
          </div>
        </div>
        <form onSubmit={prepare} hidden={!!draft} inert={folding} method="post">
          <div className={s.fields}>
            <label>
              {copy("Full name")}
              <input
                ref={edit}
                required
                name="name"
                autoComplete="name"
                maxLength={80}
                pattern=".*\S.*"
                placeholder={copy("Your name")}
              />
            </label>
            <label>
              {copy("Email address")}
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                maxLength={120}
                placeholder={copy("you@example.ca")}
              />
            </label>
            <label>
              {copy("Phone (optional)")}
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
                placeholder={copy("Your number")}
              />
            </label>
            <label>
              Service
              <select required name="service" defaultValue="">
                <option value="" disabled>
                  {copy("Choose a service")}
                </option>
                {[
                  copy("Personal tax"),
                  copy("Business tax"),
                  copy("Corporate tax"),
                  copy("Bookkeeping"),
                  "DriveTax",
                  copy("CRA support"),
                  copy("GST/HST"),
                  copy("General question"),
                ].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Message
            <textarea
              name="message"
              required
              maxLength={650}
              rows={3}
              placeholder={copy("How can we help?")}
              aria-describedby="privacy"
              onChange={(e) =>
                e.target.setCustomValidity(e.target.value.trim() ? "" : copy("Enter a message."))
              }
            />
          </label>
          <p id="privacy">{copy("Leave out your SIN, banking details and tax documents.")}</p>
          <button className={s.action} type="submit">
            {copy("Prepare email")} <Send size={18} />
          </button>
          <p>{copy("Review your draft, then send it from your email app.")}</p>
        </form>
        {draft && (
          <div className={s.review}>
            <p ref={review} tabIndex={-1}>
              {copy("Open your email app and press Send to deliver your message to")} {to}.
            </p>
            <strong>{draft.subject}</strong>
            <pre tabIndex={0}>{draft.body}</pre>
            <a
              className={s.action}
              href={`mailto:${to}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
            >
              {copy("Open email app")} <ArrowUpRight size={20} />
            </a>
            <div className={s.tools}>
              <button
                onClick={() => {
                  setCopied(false);
                  setDraft(null);
                  requestAnimationFrame(() => edit.current?.focus());
                }}
              >
                {copy("Edit message")}
              </button>
              <button
                aria-live="polite"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(draft.body);
                    setCopied(copy("Copied"));
                  } catch {
                    setCopied(copy("Select text to copy"));
                  }
                }}
              >
                <Copy size={15} />
                {copied || copy("Copy message")}
              </button>
            </div>
          </div>
        )}
      </div>
      {folding && (
        <button
          className={s.skip}
          onClick={() => {
            stop.current?.();
            setFolding(false);
            requestAnimationFrame(() => edit.current?.focus());
          }}
        >
          {copy("Cancel animation")}
        </button>
      )}
    </div>
  );
}
