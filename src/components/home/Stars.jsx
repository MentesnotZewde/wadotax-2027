import { Star } from "lucide-react";
import styles from "./Testimonials.module.css";

/** Five stars, `rating` of them filled. Decorative: callers give the rating as text. */
export default function Stars({ rating, className = "" }) {
  return (
    <span className={`${styles.stars} ${className}`} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={16} strokeWidth={1.75} data-filled={n <= rating} />
      ))}
    </span>
  );
}
