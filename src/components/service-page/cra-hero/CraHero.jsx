import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import CraHeroAnimator from "./CraHeroAnimator";
import styles from "./CraHero.module.css";

const steps = ["Review notice", "Gather records", "Prepare reply"];

export default function CraHero() {
  const copy = useCopy();

  return (
    <CraHeroAnimator>
      <svg viewBox="0 0 520 470" className={styles.scene} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="cra-board" x2="0.85" y2="1">
            <stop stopColor="#34496e" />
            <stop offset=".55" stopColor="var(--primary)" />
          </linearGradient>
          <linearGradient id="cra-clip" x2="0" y2="1">
            <stop stopColor="#fff" />
            <stop offset=".38" stopColor="#a1afc6" />
            <stop offset=".5" stopColor="#f9fbff" />
            <stop offset=".9" stopColor="#c2cada" />
            <stop offset="1" stopColor="#899ab7" />
          </linearGradient>
          <linearGradient id="cra-gold" x2=".6" y2="1">
            <stop stopColor="#ffed96" />
            <stop offset=".52" stopColor="var(--accent)" />
            <stop offset="1" stopColor="#ffb400" />
          </linearGradient>
          <path
            id="cra-shield"
            d="M0 -101 Q41 -74 87 -68 V-9 Q87 63 0 107 Q-87 63 -87 -9 V-68 Q-41 -74 0 -101Z"
          />
        </defs>

        <g data-board="">
          <g transform="rotate(-7 227 235)">
            <rect x="80" y="47" width="302" height="388" rx="20" className={styles.depth} />
            <rect x="77" y="40" width="302" height="388" rx="20" fill="url(#cra-board)" />
            <rect
              x="84"
              y="47"
              width="288"
              height="374"
              rx="14"
              fill="none"
              stroke="#ffffff"
              strokeOpacity=".24"
              strokeWidth="1"
            />
            <rect
              x="98"
              y="69"
              width="264"
              height="339"
              rx="5"
              fill="#bcc7db"
              transform="rotate(2 230 238)"
            />
            <rect x="96" y="61" width="264" height="339" rx="5" fill="white" />
            <path d="M124 145H331M124 335H331" stroke="#cbd3e0" strokeWidth="1.5" />
            <text x="123" y="129" className={styles.title}>
              {copy("CRA review")}
            </text>
            <path d="M124 144H208" stroke="var(--accent)" strokeWidth="6" />
            {steps.map((step, index) => (
              <g key={step} transform={`translate(123 ${178 + index * 57})`}>
                <rect width="28" height="28" rx="7" fill="white" />
                <rect data-fill="" width="28" height="28" rx="7" fill="var(--accent)" />
                <path data-check="" d="M7 14l5 5 10-11" fill="none" strokeWidth="3.5" />
                <text x="41" y="21" className={styles.label}>
                  {copy(step)}
                </text>
              </g>
            ))}
            <path
              data-signature=""
              d="M123 377c17-7 41-36 28-30-13 6-30 38-13 31 11-5 21-21 21-18s-14 28 3 13 9-3 15 0 19-11 27-7m-61 18 73-10"
              fill="none"
              strokeWidth="2.3"
            />
            <g fill="url(#cra-clip)">
              <path d="M172 56V39Q172 32 179 32H206A22 22 0 0 1 250 32H277Q284 32 284 39V56Z" />
              <circle cx="228" cy="30" r="7" fill="var(--background-secondary)" />
              <rect x="159" y="48" width="138" height="31" rx="8" />
              <path d="M171 70H285" stroke="#fff" />
              <circle cx="173" cy="61" r="3" fill="var(--primary)" />
              <circle cx="283" cy="61" r="3" fill="var(--primary)" />
            </g>
            <Decor slot="cra.board" />
          </g>
        </g>

        <g transform="translate(395 331) rotate(9) scale(.7)">
          <g data-shield="" strokeWidth="3">
            <use href="#cra-shield" x="4" y="7" fill="var(--primary)" />
            <use href="#cra-shield" fill="url(#cra-gold)" />
            <use href="#cra-shield" transform="scale(.85)" fill="none" strokeWidth="2" />
            <path d="M0-83 Q-32-62-72-57V-8Q-72 46 0 88Z" fill="white" opacity=".2" stroke="none" />
            <path data-confirm="" d="M-36-2l25 25 47-53" fill="none" strokeWidth="17" />
          </g>
        </g>
        <g
          transform="translate(395 331) scale(.7) translate(-402 -306)"
          fill="none"
          strokeWidth="4"
        >
          <path data-ray="" d="M420 178l6-24" />
          <path data-ray="" d="M447 187l21-24" />
          <path data-ray="" d="M467 205l22-8" />
        </g>
      </svg>
    </CraHeroAnimator>
  );
}
