"use client";
import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";

import { useState } from "react";
import { MapPin, Maximize2, Minimize2 } from "lucide-react";
import s from "./OfficeMap.module.css";

function Danforth() {
  return (
    <svg viewBox="0 0 600 430" className={s.streets} aria-hidden="true">
      <defs>
        <pattern id="lots" width="72" height="64" patternUnits="userSpaceOnUse">
          <path
            d="M3 3h20v32H3zM28 3h39v15H28zM29 23h27v13H29zM4 41h33v17H4zM42 41h25v17H42z"
            fill="#d8dfec"
          />
        </pattern>
        <g id="tree">
          <circle cy="3" r="8" fill="#82b9a0" />
          <circle r="7" fill="#5f9d80" />
          <circle cx="-2" cy="-2" r="3" fill="#9bcfaf" />
        </g>
      </defs>
      <g transform="rotate(-14 300 215)">
        <rect x="-90" y="-100" width="800" height="650" fill="url(#lots)" />
        <path fill="#b3e1c7" d="M122 283H263V455H112Z" />
        <g fill="none" stroke="white" strokeWidth="13">
          <path d="M-80 30H740M-80 119H740M-80 272H740M-80 396H108L118 459M485 371H720" />
          <path d="M-8-80V465M78-80V190M145-80V120M232-80V120M317-80V120M388-80V190M568-80V190M660-80V480M112 192V282M272 192V495M365 272V510M577 190V521" />
          <path d="M471-100V600" strokeWidth="30" />
          <path d="M-60 190H750" strokeWidth="42" />
          <path d="M-60 190H750" stroke="var(--accent)" strokeWidth="30" />
        </g>
        <g fill="var(--primary)" fontWeight="500" fontSize="16">
          <text x="60" y="196" fontSize="19" letterSpacing="1">
            DANFORTH AVE
          </text>
          <text transform="translate(465 244) rotate(90)">Woodbine Ave</text>
          <text
            transform="translate(268 314) rotate(90)"
            stroke="white"
            strokeWidth="5"
            paintOrder="stroke"
          >
            Moberly Ave
          </text>
          <text x="188" y="340" textAnchor="middle" fill="#285a45">
            East Lynn
            <tspan x="188" dy="19">
              Park
            </tspan>
          </text>
          <g transform="translate(470 120)">
            <circle r="18" fill="var(--primary)" stroke="white" strokeWidth="3" />
            <text y="6" fill="white" textAnchor="middle" fontWeight="700">
              M
            </text>
            <text x="24" y="6" stroke="white" strokeWidth="6" paintOrder="stroke">
              Woodbine
            </text>
          </g>
        </g>
        {[
          [140, 303],
          [154, 298],
          [234, 309],
          [228, 383],
          [151, 379],
          [182, 399],
          [247, 365],
          [80, 247],
          [57, 245],
          [548, 304],
          [534, 299],
          [87, 86],
          [107, 87],
          [405, 45],
        ].map(([x, y]) => (
          <use key={x} href="#tree" x={x} y={y} />
        ))}
      </g>
    </svg>
  );
}

export default function OfficeMap({ children }) {
  const copy = useCopy();

  const [live, setLive] = useState(false);
  return (
    <div className={s.map} data-live={live}>
      <button
        type="button"
        className={s.toggle}
        onClick={() => setLive(!live)}
        aria-expanded={live}
        aria-controls="office-google-map"
      >
        {!live && (
          <>
            <span className={s.sheet}>
              <Danforth />
              <Decor slot="contact.map" />
              <span className={s.point} />
            </span>
            <span className={s.pin} aria-hidden="true">
              <MapPin size={20} fill="var(--accent)" stroke="var(--primary)" />
              WadoTax
            </span>
          </>
        )}
        <span className={s.action}>
          {live ? (
            <>
              <Minimize2 size={17} />
              {copy("Back to overview")}
            </>
          ) : (
            <>
              <Maximize2 size={17} />
              {copy("Explore map")}
            </>
          )}
        </span>
      </button>
      <div id="office-google-map" hidden={!live} className={s.live}>
        {live && children}
      </div>
    </div>
  );
}
