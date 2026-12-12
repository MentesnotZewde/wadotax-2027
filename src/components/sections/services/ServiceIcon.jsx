import {
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  CarFront,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";
import styles from "./Services.module.css";

const ICONS = {
  personal: ReceiptText,
  business: BriefcaseBusiness,
  corporate: Building2,
  books: BookOpenCheck,
  drive: CarFront,
  cra: ShieldCheck,
};

/** Navy line icon over an offset yellow block: decoration only. */
export default function ServiceIcon({ name }) {
  const Icon = ICONS[name];
  return (
    <span data-services-icon aria-hidden="true" className={styles.icon}>
      <span data-services-block className={styles.iconBlock} />
      {Icon ? <Icon className={styles.iconGlyph} strokeWidth={1.5} /> : null}
    </span>
  );
}
