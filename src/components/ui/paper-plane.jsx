"use client";

import { useState, useRef, useEffect } from "react";
import { Send, ArrowUpRight, Copy } from "lucide-react";
import s from "./paper-plane.module.css";

export default function PaperPlane({ to }) {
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
    const subject = "WadoTax enquiry – " + data.service;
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
            <span>To · {to}</span>
            <h2>{draft ? "Your draft is ready" : "Write to us"}</h2>
          </div>
          <div className={s.stamp} aria-hidden="true">
            <Send size={28} />
            <b>CANADA</b>
          </div>
        </div>
        <form onSubmit={prepare} hidden={!!draft} inert={folding} method="post">
          <div className={s.fields}>
            <label>
              Full name
              <input
                ref={edit}
                required
                name="name"
                autoComplete="name"
                maxLength={80}
                pattern=".*\S.*"
                placeholder="Your name"
              />
            </label>
            <label>
              Email address
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                maxLength={120}
                placeholder="you@example.ca"
              />
            </label>
            <label>
              Phone (optional)
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
                placeholder="Your number"
              />
            </label>
            <label>
              Service
              <select required name="service" defaultValue="">
                <option value="" disabled>
                  Choose a service
                </option>
                {[
                  "Personal tax",
                  "Business tax",
                  "Corporate tax",
                  "Bookkeeping",
                  "DriveTax",
                  "CRA support",
                  "GST/HST",
                  "General question",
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
              placeholder="How can we help?"
              aria-describedby="privacy"
              onChange={(e) =>
                e.target.setCustomValidity(e.target.value.trim() ? "" : "Enter a message.")
              }
            />
          </label>
          <p id="privacy">Leave out your SIN, banking details and tax documents.</p>
          <button className={s.action} type="submit">
            Prepare email <Send size={18} />
          </button>
          <p>Review your draft, then send it from your email app.</p>
        </form>
        {draft && (
          <div className={s.review}>
            <p ref={review} tabIndex={-1}>
              Open your email app and press Send to deliver your message to {to}.
            </p>
            <strong>{draft.subject}</strong>
            <pre tabIndex={0}>{draft.body}</pre>
            <a
              className={s.action}
              href={`mailto:${to}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
            >
              Open email app <ArrowUpRight size={20} />
            </a>
            <div className={s.tools}>
              <button
                onClick={() => {
                  setCopied(false);
                  setDraft(null);
                  requestAnimationFrame(() => edit.current?.focus());
                }}
              >
                Edit message
              </button>
              <button
                aria-live="polite"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(draft.body);
                    setCopied("Copied");
                  } catch {
                    setCopied("Select text to copy");
                  }
                }}
              >
                <Copy size={15} />
                {copied || "Copy message"}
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
          Cancel animation
        </button>
      )}
    </div>
  );
}
