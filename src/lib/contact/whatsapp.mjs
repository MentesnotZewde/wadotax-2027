import { WHATSAPP } from "../../components/sections/hero/content.js";

// Opens a chat with WadoTax with the enquiry already written. WhatsApp never
// sends it by itself: the visitor presses send.
export function whatsappLink(details, copy = (text) => text) {
  const lines = [
    [copy("Full name"), details.name],
    [copy("Email address"), details.email],
    [copy("Phone"), details.phone],
    [copy("Service"), copy(details.service)],
    [copy("SMS consent"), `${copy(details.smsConsent ? "Yes" : "No")} (${details.consentVersion})`],
    [copy("Message"), details.message],
  ];
  const text = [
    copy("New message from wadotax.ca"),
    ...lines.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
  ].join("\n");
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`;
}
