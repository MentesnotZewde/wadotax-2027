"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Send } from "lucide-react";
import { useCopy } from "@/i18n/copy";
import { consentVersion, consentWording, services } from "@/lib/contact/consent.mjs";
import s from "./paper-plane.module.css";

const empty = { name: "", email: "", phone: "", service: "", message: "", smsConsent: false };

export default function PaperPlane(props) {
  const [sequence, setSequence] = useState(0);
  return (
    <ContactLetter
      key={sequence}
      {...props}
      again={() => setSequence(sequence + 1)}
      focusName={sequence > 0}
    />
  );
}

function ContactLetter({ to, locale, action, again, focusName }) {
  const copy = useCopy();
  const [result, formAction, pending] = useActionState(action, {}, copy("/contact-us"));
  const [values, setValues] = useState(result.values ?? empty);
  const [folding, setFolding] = useState(false);
  const form = useRef(null);
  const nameInput = useRef(null);
  const confirm = useRef(null);
  const card = useRef(null);
  const letter = useRef(null);
  const submissionKey = useRef(null);
  const cancel = useRef(null);
  const chat = useRef(null);

  useEffect(() => {
    if (focusName) nameInput.current?.focus();
  }, [focusName]);
  // Send the tab opened by capture() to WhatsApp, or close it if the form needs a fix.
  useEffect(() => {
    if (!chat.current || (!result.whatsapp && !result.error)) return;
    if (result.whatsapp) chat.current.location.replace(result.whatsapp);
    else chat.current.close();
    chat.current = null;
  }, [result]);
  useEffect(() => {
    if (result.error) {
      const field = form.current?.elements.namedItem(result.field);
      (field || form.current?.querySelector('[role="alert"]'))?.focus();
    }
  }, [result]);

  useEffect(() => {
    if (!result.whatsapp) return;
    const finish = () => {
      setFolding(false);
      requestAnimationFrame(() => confirm.current?.focus());
    };
    if (!letter.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      confirm.current?.focus();
      return;
    }
    let active = true;
    let stop;
    cancel.current = () => {
      active = false;
      stop?.();
      finish();
    };
    const frame = requestAnimationFrame(async () => {
      try {
        const { drawLetter, fly } = await import("./paper-flight");
        if (!active) return;
        const { rect, data } = letter.current;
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
        setFolding(true);
        stop = fly(rect, texture, finish);
      } catch {
        if (active) finish();
      }
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      stop?.();
    };
  }, [result.whatsapp]);

  function capture(event) {
    const key = event.currentTarget.elements.submissionKey;
    submissionKey.current ??= crypto.randomUUID();
    key.value = submissionKey.current;
    // Extensions and autofill can fill the hidden spam trap. Empty it for anyone who
    // submits through the page; bots that post the form directly are still caught.
    event.currentTarget.elements.leaveEmpty.value = "";
    letter.current = {
      rect: card.current.getBoundingClientRect(),
      data: { name: values.name, message: values.message },
    };
    // Browsers block tabs opened after a server reply, so open it on the click.
    chat.current = window.open("", "_blank");
    if (chat.current) {
      chat.current.opener = null;
      chat.current.document.title = "WhatsApp";
      chat.current.document.body.textContent = copy("Opening WhatsApp…");
    }
  }
  function change(event) {
    const { name, type, checked, value } = event.target;
    setValues((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  }
  function fieldProps(name) {
    const invalid = result.field === name;
    return {
      name,
      value: values[name],
      onChange: change,
      "aria-invalid": invalid || undefined,
      "aria-describedby": invalid ? "contact-error" : undefined,
    };
  }

  return (
    <div className={s.stage}>
      <div className={s.paper} ref={card} data-folding={folding}>
        <div className={s.head}>
          <div>
            <span>
              {copy("To ·")} {to}
            </span>
            <h2 ref={confirm} tabIndex={result.whatsapp ? -1 : undefined}>
              {copy(result.whatsapp ? "Press send in WhatsApp" : "Write to us")}
            </h2>
          </div>
          <div className={s.stamp} aria-hidden="true">
            <Send size={28} />
            <b>CANADA</b>
          </div>
        </div>
        {result.whatsapp ? (
          <div>
            <p>
              {copy(
                "Your message is written and ready. Press send in WhatsApp to deliver it to our team. If WhatsApp didn’t open, use the button below.",
              )}
            </p>
            <a
              className={s.action}
              href={result.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy("Open WhatsApp")}
              <span className="sr-only"> {copy("(opens in a new tab)")}</span>
            </a>
            <button type="button" className={s.again} onClick={again}>
              {copy("Write another message")}
            </button>
          </div>
        ) : (
          // React resets a form after its action runs. That would clear the SMS box
          // and the service on screen while their state still holds the visitor's
          // choice, so cancel the reset: what is shown is always what is sent.
          <form
            ref={form}
            action={formAction}
            onSubmit={capture}
            onReset={(event) => event.preventDefault()}
            aria-busy={pending}
          >
            <input type="hidden" name="consentVersion" value={consentVersion} />
            <input type="hidden" name="submissionKey" />
            {/* Spam trap, emptied by capture() for real visitors. */}
            <div className={s.trap} aria-hidden="true">
              <label>
                Leave empty
                <input name="leaveEmpty" tabIndex={-1} autoComplete="off" readOnly />
              </label>
            </div>
            <div className={s.fields}>
              <label>
                {copy("Full name")}
                <input
                  {...fieldProps("name")}
                  ref={nameInput}
                  required
                  autoComplete="name"
                  maxLength={80}
                  pattern=".*\S.*"
                  placeholder={copy("Your name")}
                />
              </label>
              <label>
                {copy("Email address")}
                <input
                  {...fieldProps("email")}
                  required
                  type="email"
                  autoComplete="email"
                  maxLength={120}
                  placeholder={copy("you@example.ca")}
                />
              </label>
              <label>
                {copy(values.smsConsent ? "Phone (required for SMS)" : "Phone (optional)")}
                <input
                  {...fieldProps("phone")}
                  required={values.smsConsent}
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  placeholder={copy("Your number")}
                />
              </label>
              <div className={s.sms}>
                <label>
                  <input
                    type="checkbox"
                    name="smsConsent"
                    value="yes"
                    checked={values.smsConsent}
                    onChange={change}
                    aria-invalid={result.field === "smsConsent" || undefined}
                    aria-describedby={result.field === "smsConsent" ? "contact-error" : undefined}
                  />
                  <span>{consentWording[locale]}</span>
                </label>
                <div className={s.policies}>
                  <Link href={copy("/privacy-policy")}>{copy("Privacy Policy")}</Link>
                  <Link href={copy("/terms-of-service")}>{copy("Terms of Service")}</Link>
                </div>
              </div>
              <label className={s.service}>
                {copy("Service")}
                <select {...fieldProps("service")} required>
                  <option value="" disabled>
                    {copy("Choose a service")}
                  </option>
                  {services.map((item) => (
                    <option key={item} value={item}>
                      {copy(item)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              {copy("Message")}
              <textarea
                {...fieldProps("message")}
                required
                maxLength={650}
                rows={3}
                aria-describedby={result.field === "message" ? "privacy contact-error" : "privacy"}
                placeholder={copy("How can we help?")}
              />
            </label>
            <p id="privacy">{copy("Leave out your SIN, banking details and tax documents.")}</p>
            {result.error && (
              <p id="contact-error" className={s.error} role="alert" tabIndex={-1}>
                {copy(result.error)}
              </p>
            )}
            <button className={s.action} type="submit" disabled={pending}>
              {copy(pending ? "Opening WhatsApp…" : "Send on WhatsApp")} <Send size={18} />
            </button>
          </form>
        )}
      </div>
      {folding && (
        <button className={s.skip} onClick={() => cancel.current?.()}>
          {copy("Skip animation")}
        </button>
      )}
    </div>
  );
}
