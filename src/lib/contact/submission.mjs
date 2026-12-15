import { createHash, randomUUID } from "node:crypto";
import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import { consentVersion, consentWording, services } from "./consent.mjs";

const limits = { name: 80, email: 120, phone: 30, service: 40, message: 650 };

export async function receiveContact(locale, form, save) {
  if (!Object.hasOwn(consentWording, locale) || form.get("leaveEmpty")) {
    return { error: "We couldn’t submit this form. Please reload the page and try again." };
  }
  const values = {};
  for (const [field, limit] of Object.entries(limits)) {
    const entries = form.getAll(field);
    const raw = entries[0] ?? "";
    if (entries.length > 1 || typeof raw !== "string" || raw.length > limit) {
      return { field, error: "Please check this field and try again." };
    }
    values[field] = raw.trim();
  }

  const choices = form.getAll("smsConsent");
  if (choices.length && (choices.length !== 1 || choices[0] !== "yes")) {
    return { field: "smsConsent", error: "Please check your SMS choice and try again." };
  }
  values.smsConsent = choices.length === 1;
  const invalid = (field, error) => ({ field, error, values });
  if (!values.name) return invalid("name", "Enter your full name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return invalid("email", "Enter a valid email address.");
  }
  if (form.get("consentVersion") !== consentVersion) {
    return { error: "The SMS wording has changed. Reload the page to review it before sending." };
  }
  let phone = values.phone;
  if (values.smsConsent) {
    const number = parsePhoneNumberFromString(phone, { defaultCountry: "CA", extract: false });
    if (!number?.isValid() || number.ext) {
      return invalid(
        "phone",
        "Enter a valid phone number for SMS, including the country code outside Canada or the US.",
      );
    }
    phone = number.number;
  }
  if (!services.includes(values.service)) return invalid("service", "Choose a service.");
  if (!values.message) return invalid("message", "Enter a message.");

  const details = {
    name: values.name,
    email: values.email,
    phone,
    service: values.service,
    message: values.message,
    smsConsent: values.smsConsent,
    consentVersion,
    consentText: consentWording[locale],
    sourcePage: locale === "fr" ? "/fr/contact-us" : "/contact-us",
    locale,
  };
  // A retry of the same form can safely reach the inbox after a lost response.
  const nonce = form.get("submissionKey");
  const key = typeof nonce === "string" && /^[\da-f-]{36}$/i.test(nonce) ? nonce : randomUUID();
  const id = createHash("sha256")
    .update(JSON.stringify([key, details]))
    .digest("hex")
    .slice(0, 32);
  try {
    await save({ id, receivedAt: new Date().toISOString(), ...details });
    return { receipt: id, details };
  } catch {
    // The visitor still sends the enquiry on WhatsApp, so a missing or
    // unavailable inbox must not stop them. No receipt: nothing was stored.
    console.error("Contact inbox did not store enquiry " + id);
    return { details };
  }
}
