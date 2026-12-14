import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import DriveHeroAnimator from "./DriveHeroAnimator";
import DriveStreet from "./DriveStreet";
import styles from "./DriveHero.module.css";

/*
 * DriveTax hero (owner request 2026-12-11): a parked car's dashboard, the
 * driver photographs the odometer and sends it to WadoTax in a chat, and the
 * reading is saved to a vehicle record. Our addition, from canada.ca (motor
 * vehicle records): note the odometer at the start and end of the year, so the
 * car "drives a year" and a second photo completes the record with the year's
 * total kilometres. Business kilometres still come from the trip log, which
 * the card says. All readings are samples. Server markup holds the finished
 * state (both readings saved), which no-JS and reduced motion keep.
 */

const SWEEP = 270;
const START = 135;
const START_KM = 48250;
const END_KM = 72250;
const fmt = (n) => n.toLocaleString("en-CA");

function point(cx, cy, r, deg) {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function Gauge({ cx, cy, r, labels, unit, readout, zone, needle }) {
  const copy = useCopy();

  const steps = (labels.length - 1) * 2;
  const [z1, z2] = zone ? zone.map((f) => START + SWEEP * f) : [];
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 10} className={styles.deep} />
      <circle cx={cx} cy={cy} r={r} className={styles.ring} />
      {Array.from({ length: steps + 1 }, (_, i) => {
        const deg = START + (SWEEP * i) / steps;
        const major = i % 2 === 0;
        const [x1, y1] = point(cx, cy, r - (major ? 12 : 8), deg);
        const [x2, y2] = point(cx, cy, r - 3, deg);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            className={major ? styles.tickMajor : styles.tick}
          />
        );
      })}
      {labels.map((label, i) => {
        const [x, y] = point(cx, cy, r - 25, START + (SWEEP * i) / (labels.length - 1));
        return (
          <text key={label} x={x} y={y + 4} className={styles.dial} textAnchor="middle">
            {copy(label)}
          </text>
        );
      })}
      {zone ? (
        <path
          d={`M${point(cx, cy, r + 5, z1).join(" ")}A${r + 5} ${r + 5} 0 0 1 ${point(cx, cy, r + 5, z2).join(" ")}`}
          className={styles.zone}
        />
      ) : null}
      <text
        x={cx}
        y={cy + 40}
        className={styles.readout}
        textAnchor="middle"
        data-dh-readout={needle}
      >
        {readout}
      </text>
      <text x={cx} y={cy + 54} className={styles.dial} textAnchor="middle">
        {copy(unit)}
      </text>
      <g transform={`rotate(-135 ${cx} ${cy})`}>
        <line
          x1={cx}
          y1={cy}
          x2={cx}
          y2={cy - r + 14}
          className={styles.needle}
          data-dh-needle={needle}
          data-cx={cx}
          data-cy={cy}
        />
      </g>
      <circle cx={cx} cy={cy} r="6" className={styles.yellow} />
    </g>
  );
}

/* A small navy photo of the odometer, as it appears in the record. */
function Thumb({ x, y, km, ...rest }) {
  return (
    <g {...rest}>
      <rect x={x} y={y} width="78" height="48" rx="8" className={styles.dash} />
      <text x={x + 39} y={y + 25} className={styles.thumbNum} textAnchor="middle">
        {fmt(km)}
      </text>
      <text x={x + 39} y={y + 38} className={styles.thumbUnit} textAnchor="middle">
        km
      </text>
    </g>
  );
}

function Check({ cx, cy, ...rest }) {
  return (
    <g {...rest}>
      <circle cx={cx} cy={cy} r="11" className={styles.yellowPanel} />
      <path d={`M${cx - 5} ${cy}l3.5 3.5 6.5-7`} className={styles.checkInk} />
    </g>
  );
}

export default function DriveHero() {
  const copy = useCopy();

  return (
    <DriveHeroAnimator startKm={START_KM} endKm={END_KM}>
      <svg viewBox="0 0 560 476" className={styles.art} aria-hidden="true">
        <g data-dh-scene>
          {/* Instrument cluster, parked */}
          <g data-dh-cluster>
            <rect x="16" y="12" width="528" height="196" rx="28" className={styles.navy} />
            <rect x="23" y="19" width="514" height="182" rx="22" className={styles.dash} />
            <Gauge
              cx={118}
              cy={108}
              r={66}
              labels={["0", "40", "80", "120", "160"]}
              unit="km/h"
              readout="0"
              needle="speed"
            />
            <Gauge
              cx={442}
              cy={108}
              r={66}
              labels={["0", "2", "4", "6", "8"]}
              unit="× 1000 rpm"
              readout="0.0"
              zone={[0.75, 1]}
              needle="rpm"
            />
            <rect x="214" y="32" width="132" height="156" rx="14" className={styles.deep} />
            <text x="280" y="86" className={styles.gear} textAnchor="middle" data-dh-gear="P">
              P
            </text>
            <text
              x="280"
              y="86"
              className={styles.gear}
              textAnchor="middle"
              data-dh-gear="D"
              style={{ opacity: 0 }}
            >
              D
            </text>
            <text
              x="280"
              y="104"
              className={styles.dial}
              textAnchor="middle"
              data-dh-state="parked"
            >
              {copy("PARKED")}
            </text>
            <text
              x="280"
              y="104"
              className={styles.dial}
              textAnchor="middle"
              data-dh-state="driving"
              style={{ opacity: 0 }}
            >
              {copy("ONE YEAR OF DRIVING")}
            </text>
            <rect x="232" y="116" width="96" height="1.5" className={styles.faintLight} />
            <text x="280" y="136" className={styles.dial} textAnchor="middle">
              ODO
            </text>
            <text x="280" y="160" className={styles.odo} textAnchor="middle" data-dh-odo=" km">
              {fmt(END_KM)} km
            </text>
            <text x="280" y="178" className={styles.dial} textAnchor="middle">
              {copy("PHOTO WHILE PARKED")}
            </text>
            <Decor slot="drive.mirror" />
          </g>

          {/* Vehicle record */}
          <g data-dh-record>
            <rect x="22" y="228" width="344" height="238" rx="18" className={styles.navy} />
            <rect x="16" y="222" width="344" height="238" rx="18" className={styles.card} />
            <text x="36" y="252" className={styles.title}>
              {copy("Vehicle record")}
            </text>
            <rect x="286" y="237" width="56" height="20" rx="10" className={styles.pill} />
            <text x="314" y="251" className={styles.small} textAnchor="middle">
              {copy("Sample")}
            </text>
            <text x="36" y="270" className={styles.muted}>
              {copy("Odometer at the start and end of the year")}
            </text>

            <rect x="36" y="282" width="78" height="48" rx="8" className={styles.slot} />
            <Thumb x={36} y={282} km={START_KM} data-dh-thumb="0" />
            <text x="128" y="298" className={styles.muted}>
              {copy("Jan 1 · start of year")}
            </text>
            <text x="128" y="320" className={styles.value} data-dh-value="0">
              {fmt(START_KM)} km
            </text>
            <Check cx={336} cy={306} data-dh-check="0" />

            <rect x="36" y="342" width="78" height="48" rx="8" className={styles.slot} />
            <Thumb x={36} y={342} km={END_KM} data-dh-thumb="1" />
            <text x="128" y="358" className={styles.muted}>
              {copy("Dec 31 · end of year")}
            </text>
            <text x="128" y="380" className={styles.value} data-dh-value="1">
              {fmt(END_KM)} km
            </text>
            <text x="128" y="380" className={styles.pending} data-dh-pending style={{ opacity: 0 }}>
              {copy("Photo to come")}
            </text>
            <Check cx={336} cy={366} data-dh-check="1" />

            <rect x="36" y="402" width="304" height="1.5" className={styles.faint} />
            <text x="36" y="426" className={styles.label}>
              {copy("Kilometres this year")}
            </text>
            <text x="340" y="427" className={styles.total} textAnchor="end" data-dh-total>
              {fmt(END_KM - START_KM)} km
            </text>
            <path d="M37 446l8-8 3 3-8 8h-3z" className={styles.pencil} />
            <text x="56" y="449" className={styles.muted}>
              {copy("Business km come from your trip log")}
            </text>
          </g>

          {/* Phone: camera, then the chat with WadoTax */}
          <g data-dh-phone>
            <rect x="382" y="150" width="156" height="310" rx="24" className={styles.navy} />
            <rect x="389" y="157" width="142" height="296" rx="18" className={styles.deep} />

            <g data-dh-camera style={{ opacity: 0 }}>
              <text x="460" y="181" className={styles.light} textAnchor="middle">
                {copy("Odometer photo")}
              </text>
              <rect x="397" y="194" width="126" height="118" rx="10" className={styles.dash} />
              <text x="460" y="228" className={styles.dial} textAnchor="middle">
                ODO
              </text>
              <text x="460" y="260" className={styles.phoneOdo} textAnchor="middle" data-dh-odo="">
                {fmt(END_KM)}
              </text>
              <text x="460" y="278" className={styles.dial} textAnchor="middle">
                km
              </text>
              <path
                d="M405 214v-12h12M503 202h12v12M405 292v12h12M503 304h12v-12"
                className={styles.bracket}
                data-dh-bracket
              />
              <line x1="403" y1="208" x2="517" y2="208" className={styles.scan} data-dh-scan />
              <circle cx="460" cy="392" r="21" className={styles.ring} />
              <circle cx="460" cy="392" r="15" className={styles.white} data-dh-shutter />
            </g>

            <g data-dh-chat>
              <circle cx="408" cy="180" r="12" className={styles.white} />
              <image href="/brand/wadotax-logo.svg" x="398" y="170" width="20" height="20" />
              <text x="426" y="179" className={styles.chatName}>
                WadoTax
              </text>
              <text x="426" y="191" className={styles.dialSmall}>
                {copy("Your tax team")}
              </text>
              <rect x="389" y="200" width="142" height="1.2" className={styles.faintLight} />
              <g data-dh-bubble>
                <rect x="430" y="212" width="92" height="66" rx="10" className={styles.dash} />
                <path
                  d="M436 222v-4h4M516 218h-4M436 268v4h4M516 272v-4h-4"
                  className={styles.bracketSmall}
                />
                <text x="476" y="236" className={styles.dialSmall} textAnchor="middle">
                  ODO
                </text>
                <text
                  x="476"
                  y="256"
                  className={styles.bubbleOdo}
                  textAnchor="middle"
                  data-dh-odo=" km"
                >
                  {fmt(END_KM)} km
                </text>
              </g>
              <text x="522" y="292" className={styles.dialSmall} textAnchor="end" data-dh-sent>
                {copy("Sent ✓✓")}
              </text>
              <g data-dh-reply>
                <rect x="397" y="302" width="126" height="56" rx="10" className={styles.white} />
                <text x="406" y="324" className={styles.reply}>
                  {copy("Got it! Saved to")}
                </text>
                <text x="406" y="341" className={styles.reply}>
                  {copy("your vehicle record.")}
                </text>
              </g>
              <rect x="397" y="414" width="126" height="26" rx="13" className={styles.dash} />
              <text x="410" y="431" className={styles.dialSmall}>
                Message
              </text>
              <circle cx="510" cy="427" r="9" className={styles.yellow} />
              <path d="M506 427h7M510 423.5l3.5 3.5-3.5 3.5" className={styles.sendInk} />
            </g>

            <rect
              x="389"
              y="157"
              width="142"
              height="296"
              rx="18"
              className={styles.flash}
              data-dh-flash
            />
          </g>
        </g>

        <DriveStreet />
      </svg>
    </DriveHeroAnimator>
  );
}
