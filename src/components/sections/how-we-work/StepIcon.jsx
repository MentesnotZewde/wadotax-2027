import { Check, MessageCircle, PenLine, Phone, ScanText, Send, Upload } from "lucide-react";

const ICONS = {
  phone: Phone,
  chat: MessageCircle,
  upload: Upload,
  scan: ScanText,
  pen: PenLine,
  send: Send,
  check: Check,
};

/** Yellow, tilted "sticker" holding a step icon. */
export default function StepIcon({ name, tilt = -6, className = "" }) {
  const Icon = ICONS[name];
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-[0.22em] border-[0.05em] border-primary bg-accent text-accent-foreground shadow-[0.06em_0.06em_0_var(--brand-navy)] ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {Icon ? <Icon className="size-[55%]" strokeWidth={2.25} /> : null}
    </span>
  );
}
