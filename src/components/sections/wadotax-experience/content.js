// Section copy from the owner's brief (2026-12-09). Scene wording adapts the
// owner-supplied motion kit (scenes.json). All illustrated data is fictional.
// DRAFT: the client must confirm every service claim, and tax terminology
// (benefit and credit names) must be checked against canada.ca before launch.

export const EXPERIENCE_HEADING = {
  eyebrow: "The WadoTax experience",
  title: ["Your taxes.", "Simplified."],
  description: "From a simple message to your completed tax return. We make every step easier.",
};

// duration: seconds each scene stays on screen while the story plays.
export const SCENES = [
  {
    id: "chat",
    label: "Message",
    title: "It starts with a message",
    description: "Contact WadoTax and tell us what kind of tax help you need.",
    duration: 5.5,
  },
  {
    id: "drive",
    label: "Drivers",
    title: "A photo of your odometer",
    description:
      "Rideshare or delivery driver? Send a photo of your odometer while parked as a supporting record. Keep a separate log of your business trips and kilometres.",
    duration: 9,
  },
  {
    id: "personal",
    label: "Personal",
    title: "Your tax slips, organized",
    description:
      "Share T4 slips, tuition forms and receipts through a secure upload, and we keep everything in one place.",
    duration: 6.5,
  },
  {
    id: "business",
    label: "Business",
    title: "Business finances in focus",
    description:
      "Invoices, expenses, bookkeeping and GST/HST records come together for your business or corporate return.",
    duration: 6,
  },
  {
    id: "benefits",
    label: "Benefits",
    title: "Credits and benefits, reviewed",
    description:
      "We help identify credits and benefits that may apply to your situation. Eligibility depends on your circumstances.",
    duration: 5.5,
  },
  {
    id: "ready",
    label: "Ready",
    title: "Ready for your review",
    description:
      "When your return is prepared, we let you know. You review and approve it before anything is filed.",
    duration: 6.5,
  },
];

export const EXPERIENCE_CTA = "Chat with WadoTax";

export const EXPERIENCE_NOTE =
  "Illustrative examples with sample data. Eligibility and filing requirements vary. Please share sensitive documents only through the secure method our team provides.";
