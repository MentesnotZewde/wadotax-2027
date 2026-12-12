import s from "./about.module.css";

function Conversation() {
  return (
    <>
      <g transform="rotate(-8 58 49)">
        <path
          d="M29 19h60q11 0 11 11v32q0 11-11 11H58L36 89V73h-7q-11 0-11-11V30q0-11 11-11Z"
          fill="currentColor"
          transform="translate(2 4)"
        />
        <path
          d="M29 19h60q11 0 11 11v32q0 11-11 11H58L36 89V73h-7q-11 0-11-11V30q0-11 11-11Z"
          fill="var(--wt-white)"
        />
        <path d="M33 37h48M33 48h29M33 59h18" />
      </g>
      <g transform="rotate(7 104 72)">
        <path
          d="M79 46h50q11 0 11 11v24q0 10-11 10h-5v13l-18-13H79q-11 0-11-10V57q0-11 11-11Z"
          fill="currentColor"
          transform="translate(2 4)"
        />
        <path
          d="M79 46h50q11 0 11 11v24q0 10-11 10h-5v13l-18-13H79q-11 0-11-10V57q0-11 11-11Z"
          fill="var(--wt-yellow)"
        />
        {[89, 104, 119].map((x) => (
          <circle key={x} cx={x} cy="69" r="3" fill="currentColor" />
        ))}
      </g>
      <path d="m112 29 5-13m4 18 12-9m-4 16 12-2" />
    </>
  );
}

function Records() {
  return (
    <>
      <g transform="rotate(-10 70 60)">
        <path d="M35 14h58l16 16v76H35Z" fill="currentColor" transform="translate(3 4)" />
        <path d="M35 14h58l16 16v76H35Z" fill="var(--wt-white)" />
        <path d="M93 14v17h16M48 48h42M48 60h38M48 72h20M48 84h17" />
        <path d="M47 27h31v9H47Z" fill="var(--wt-yellow)" />
      </g>
      <path d="m114 81 23 23" strokeWidth="14" />
      <path d="m115 81 21 21" stroke="var(--wt-yellow)" strokeWidth="8" />
      <circle cx="99" cy="65" r="26" fill="var(--wt-yellow)" />
      <circle cx="99" cy="65" r="19" fill="var(--wt-white)" />
      <path d="M88 61h21M88 70h15" strokeWidth="4" />
      <path d="m117 29 6-11m3 18 11-6" />
    </>
  );
}

function Approval() {
  return (
    <>
      <g transform="rotate(7 76 60)">
        <rect
          x="37"
          y="15"
          width="78"
          height="92"
          rx="7"
          fill="currentColor"
          transform="translate(3 4)"
        />
        <rect x="37" y="15" width="78" height="92" rx="7" fill="var(--wt-yellow)" />
        <path d="M45 23h62v76H45Z" fill="var(--wt-white)" />
        <rect x="60" y="9" width="32" height="18" rx="4" fill="currentColor" />
        <path d="M69 18h14" stroke="var(--wt-white)" />
        <path d="M55 42h40M55 52h34M55 62h22M54 86c10-6 18-20 12-17s-15 25-2 15 3 8 17-3" />
      </g>
      <circle cx="112" cy="78" r="26" fill="currentColor" transform="translate(2 4)" />
      <circle cx="112" cy="78" r="26" fill="var(--wt-yellow)" />
      <path d="m99 78 9 9 17-19" strokeWidth="6" />
      <path d="m128 39 9-10m-3 18 12-4" />
    </>
  );
}

const drawings = [Conversation, Records, Approval];

export default function ApproachArt({ step }) {
  const Drawing = drawings[step - 1];
  return (
    <div className={s.drawing} aria-hidden="true">
      <svg
        viewBox="0 0 160 120"
        stroke="currentColor"
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Drawing />
      </svg>
      {step < 3 && (
        <svg
          className={s.connector}
          viewBox="0 0 200 50"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 34Q95 -14 193 33" strokeDasharray="5 8" />
          <path d="m184 19 11 15-19 3" />
        </svg>
      )}
    </div>
  );
}
