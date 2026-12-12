// "How we work" steps, in order.
// `left` and `right` form the full title. `icon` is a key in StepIcon.jsx.
// Layout and copy follow the owner's original Downloads component.
// DRAFT COPY from the owner's reference design. Claims about tools and security
// (WhatsApp, secure upload link, encrypted storage, document scanning) must be
// confirmed by the client before going live.
export const STEPS = [
  {
    left: "Give us",
    right: "a call",
    icon: "phone",
    body: "A quick chat about your situation: job, family, car, business. No forms yet.",
  },
  {
    left: "We",
    right: "text you",
    icon: "chat",
    body: "By SMS or WhatsApp: your booking link and a checklist of exactly what to send.",
  },
  {
    left: "Send",
    right: "your docs",
    icon: "upload",
    body: "Snap photos on WhatsApp or use our secure upload link. Stored encrypted, never emailed around.",
  },
  {
    left: "We read",
    right: "& prepare",
    icon: "scan",
    body: "Smart document scanning pulls the numbers, then a real tax preparer checks every line.",
  },
  {
    left: "Review",
    right: "& sign",
    icon: "pen",
    body: "We walk you through your return and refund, then you sign the e-file authorization.",
  },
  {
    left: "We",
    right: "e-file",
    icon: "send",
    body: "Your return goes straight to the CRA. You get a full copy for your records.",
  },
  {
    left: "We stay",
    right: "on it",
    icon: "check",
    body: "We send your Notice of Assessment, handle CRA letters, and remind you next season.",
  },
];
