"use server";

import { translate } from "@/i18n/copy";
import { saveContact } from "@/lib/contact/inbox.mjs";
import { receiveContact } from "@/lib/contact/submission.mjs";
import { whatsappLink } from "@/lib/contact/whatsapp.mjs";

export async function submitContact(locale, previousState, formData) {
  const { details, ...result } = await receiveContact(locale, formData, saveContact);
  if (!details) return result;
  return {
    ...result,
    whatsapp: whatsappLink(details, locale === "fr" ? (text) => translate(text) : undefined),
  };
}
