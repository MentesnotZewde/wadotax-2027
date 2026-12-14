import { useCopy } from "@/i18n/copy";
import { Card, Check, Icon } from "./parts";
import SceneSvg from "./SceneSvg";
import s from "./Scenes.module.css";

const SWEEP = 270;
const START = 135; // degrees, SVG coordinates (clockwise from the positive x axis)

function point(cx, cy, r, deg) {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

/** One analogue gauge with ticks, labels, an optional yellow zone and a needle at rest. */
function Gauge({ cx, cy, r, labels, unit, readout, zone }) {
  const copy = useCopy();

  const steps = (labels.length - 1) * 2;
  const ticks = Array.from({ length: steps + 1 }, (_, i) => {
    const deg = START + (SWEEP * i) / steps;
    const major = i % 2 === 0;
    const [x1, y1] = point(cx, cy, r - (major ? 14 : 9), deg);
    const [x2, y2] = point(cx, cy, r - 3, deg);
    return (
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        className={major ? s.gaugeTickMajor : s.gaugeTick}
      />
    );
  });
  const text = labels.map((label, i) => {
    const [x, y] = point(cx, cy, r - 30, START + (SWEEP * i) / (labels.length - 1));
    return (
      <text key={label} x={x} y={y + 4} fontSize="11" textAnchor="middle" className={s.tl}>
        {copy(label)}
      </text>
    );
  });
  let arc = null;
  if (zone) {
    const [a, b] = zone.map((f) => START + SWEEP * f);
    const [x1, y1] = point(cx, cy, r + 6, a);
    const [x2, y2] = point(cx, cy, r + 6, b);
    arc = (
      <path
        d={`M${x1} ${y1} A${r + 6} ${r + 6} 0 0 1 ${x2} ${y2}`}
        className={s.gaugeArc}
        data-wtx="zone"
      />
    );
  }
  return (
    <g data-wtx="gauge">
      <circle cx={cx} cy={cy} r={r + 12} className={s.deep} />
      <circle cx={cx} cy={cy} r={r} className={s.gaugeRing} />
      {ticks}
      {text}
      {arc}
      <text x={cx} y={cy + 48} fontSize="22" textAnchor="middle" className={s.twb}>
        {readout}
      </text>
      <text x={cx} y={cy + 64} fontSize="10" textAnchor="middle" className={s.tl}>
        {copy(unit)}
      </text>
      <g transform={`rotate(-135 ${cx} ${cy})`}>
        <line
          data-wtx="needle"
          data-cx={cx}
          data-cy={cy}
          x1={cx}
          y1={cy}
          x2={cx}
          y2={cy - r + 18}
          className={s.needle}
        />
      </g>
      <circle cx={cx} cy={cy} r={7} className={s.yellow} />
    </g>
  );
}

/**
 * Scene 2: a parked car's instrument cluster. A phone captures the odometer and
 * the photo becomes one supporting line of a vehicle record, next to a separate
 * trip log and vehicle expenses (it does not establish business kilometres).
 */
export default function DriveScene({ compact }) {
  const copy = useCopy();

  return (
    <SceneSvg
      compact={compact}
      mobileBox="40 0 560 460"
      label={copy(
        "Illustration: a phone photographs a parked car's odometer, reading 48,250 km, and the photo is added to a vehicle record with a separate trip log and vehicle expenses",
      )}
    >
      <g data-depth="0.5">
        <g data-wtx="cluster">
          <rect x={40} y={20} width={560} height={240} rx={30} className={s.navy} />
          <rect x={48} y={28} width={544} height={224} rx={24} className={s.dash} />
          <Gauge
            cx={168}
            cy={136}
            r={86}
            labels={["0", "40", "80", "120", "160"]}
            unit="km/h"
            readout="0"
          />
          <Gauge
            cx={472}
            cy={136}
            r={86}
            labels={["0", "2", "4", "6", "8"]}
            unit="× 1000 rpm"
            readout="0.0"
            zone={[0.75, 1]}
          />
          <g data-wtx="display">
            <rect x={262} y={46} width={116} height={188} rx={16} className={s.deep} />
            <text
              data-wtx="gear"
              x={320}
              y={104}
              fontSize="44"
              textAnchor="middle"
              className={s.ty}
            >
              P
            </text>
            <text x={320} y={126} fontSize="10" textAnchor="middle" className={s.tl}>
              {copy("PARKED")}
            </text>
            <rect x={278} y={140} width={84} height={1.5} className={s.faintLight} />
            <text x={320} y={164} fontSize="10" textAnchor="middle" className={s.tl}>
              ODO
            </text>
            <text
              data-wtx="odo"
              x={320}
              y={190}
              fontSize="20"
              textAnchor="middle"
              className={s.twb}
            >
              48,250 km
            </text>
            <text x={320} y={214} fontSize="10" textAnchor="middle" className={s.tl}>
              {copy("TRIP A 0.0 km")}
            </text>
          </g>
        </g>
      </g>

      <g data-depth="1">
        <g data-wtx="record">
          <Card x={52} y={262} w={336} h={190} r={18} />
          <text x={72} y={290} fontSize="16" className={s.tb}>
            {copy("Vehicle record")}
          </text>
          <rect x={314} y={274} width={58} height={22} rx={11} className={s.alt} />
          <text x={343} y={289} fontSize="10" textAnchor="middle" className={s.t}>
            {copy("Sample")}
          </text>
          <text x={72} y={308} fontSize="11" className={s.tm}>
            {copy("Start of year · photo taken while parked")}
          </text>
          <rect x={72} y={320} width={96} height={58} rx={10} className={s.surface} />
          <g data-wtx="reading">
            <text x={184} y={338} fontSize="11" className={s.tm}>
              {copy("Odometer reading")}
            </text>
            <text x={184} y={360} fontSize="17" className={s.tb}>
              48,250 km
            </text>
            <text x={184} y={376} fontSize="11" className={s.t}>
              {copy("Supporting record")}
            </text>
          </g>
          <rect x={72} y={390} width={296} height={1.5} className={s.faint} />
          <g data-wtx="log">
            <Icon name="pencil" x={72} y={398} size={16} />
            <text x={94} y={411} fontSize="11" className={s.t}>
              {copy("Plus a separate log of business trips")}
            </text>
          </g>
          {
            [
              { icon: "fuel", label: "Fuel", w: 58 },
              { icon: "shield", label: "Insurance", w: 88 },
              { icon: "wrench", label: "Maintenance", w: 104 },
              { icon: "car", label: "", w: 30 },
            ].reduce(
              (acc, item) => {
                const x = acc.x;
                acc.x += item.w + 4;
                acc.items.push(
                  <g key={item.icon} data-wtx="expense">
                    <rect x={x} y={420} width={item.w} height={26} rx={13} className={s.surface} />
                    <Icon name={item.icon} x={x + 8} y={426} size={14} />
                    {item.label ? (
                      <text x={x + 27} y={437} fontSize="10" className={s.t}>
                        {copy(item.label)}
                      </text>
                    ) : null}
                  </g>,
                );
                return acc;
              },
              { x: 72, items: [] },
            ).items
          }
          <g data-wtx="thumb">
            <rect x={72} y={320} width={96} height={58} rx={10} className={s.dash} />
            <text x={120} y={352} fontSize="15" textAnchor="middle" className={s.twb}>
              48,250
            </text>
            <text x={120} y={367} fontSize="9" textAnchor="middle" className={s.tl}>
              km
            </text>
          </g>
          <Check data-wtx="captured" cx={166} cy={322} r={11} />
        </g>
      </g>

      <g data-depth="1.6">
        <g data-wtx="phone">
          <rect x={410} y={172} width={156} height={270} rx={26} className={s.navy} />
          <rect x={417} y={179} width={142} height={256} rx={20} className={s.deep} />
          <text x={488} y={204} fontSize="11" textAnchor="middle" className={s.tw}>
            {copy("Odometer photo")}
          </text>
          <rect x={425} y={216} width={126} height={120} rx={10} className={s.dash} />
          <text x={488} y={254} fontSize="10" textAnchor="middle" className={s.tl}>
            ODO
          </text>
          <text x={488} y={286} fontSize="26" textAnchor="middle" className={s.twb}>
            48,250
          </text>
          <text x={488} y={304} fontSize="11" textAnchor="middle" className={s.tl}>
            km
          </text>
          <path
            data-wtx="bracket"
            d="M433 236v-12h12 M531 224h12v12 M433 316v12h12 M531 328h12v-12"
            className={s.bracket}
          />
          <line
            data-wtx="scan"
            x1={431}
            y1={230}
            x2={545}
            y2={230}
            className={s.scan}
            opacity="0"
          />
          <circle cx={488} cy={390} r={22} className={s.gaugeRing} />
          <circle data-wtx="shutter" cx={488} cy={390} r={16} className={s.white} />
          <rect
            data-wtx="flash"
            x={417}
            y={179}
            width={142}
            height={256}
            rx={20}
            className={s.flash}
          />
        </g>
      </g>
    </SceneSvg>
  );
}
