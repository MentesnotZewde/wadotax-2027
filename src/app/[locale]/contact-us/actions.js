"use server";

import { saveContact } from "@/lib/contact/inbox.mjs";
import { receiveContact } from "@/lib/contact/submission.mjs";

export async function submitContact(locale, previousState, formData) {
  return receiveContact(locale, formData, saveContact);
}
