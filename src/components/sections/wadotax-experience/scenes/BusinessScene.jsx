import { useCopy } from "@/i18n/copy";
import { Card, Check, Lines, Orbit } from "./parts";
import SceneSvg from "./SceneSvg";
import s from "./Scenes.module.css";

const KPIS = [
  { label: "Revenue", value: 84200 },
  { label: "Expenses", value: 31650 },
  { label: "GST/HST", value: 4210 },
];
const BARS = [44, 62, 52, 80, 72, 100];
const BASE = 346;

const money = (n) => `$${n.toLocaleString("en-CA")}`;

/** Scene 4: invoices, expenses, bookkeeping and GST/HST assemble into a dashboard. */
export default function BusinessScene({ compact }) {
  const copy = useCopy();

  const trend = BARS.map((h, i) => `${i ? "L" : "M"}${161 + i * 36} ${BASE - h - 14}`).join(" ");
  return (
    <SceneSvg
      compact={compact}
      label={copy(
        "Illustration: invoices, expenses, bookkeeping and GST/HST records come together in a business overview dashboard with sample figures",
      )}
    >
      <Orbit />

      <g data-depth="1.5" className={s.wideOnly}>
        <g data-wtx="float" data-from="-1">
          <g transform="rotate(-8 74 306)">
            <Card x={18} y={236} w={112} h={140} r={12} />
            <text x={32} y={262} fontSize="14" className={s.tb}>
              {copy("Invoice")}
            </text>
            <text x={32} y={278} fontSize="10" className={s.tm}>
              {copy("No. 1042")}
            </text>
            <Lines x={32} y={292} widths={[80, 62, 72, 50]} />
            <rect x={32} y={348} width={46} height={8} rx={4} className={s.yellow} />
          </g>
        </g>
        <g data-wtx="float" data-from="1">
          <g transform="rotate(8 576 106)">
            <rect x={520} y={70} width={112} height={72} rx={12} className={s.navy} />
            <rect x={534} y={84} width={22} height={16} rx={4} className={s.yellow} />
            <text x={534} y={120} fontSize="11" className={s.twb}>
              {copy("Expense card")}
            </text>
            <text x={534} y={134} fontSize="10" className={s.tl}>
              •••• 4821
            </text>
          </g>
        </g>
      </g>

      <g data-depth="1">
        <g data-wtx="window">
          <Card x={112} y={40} w={416} h={340} r={20} />
          {[134, 148, 162].map((cx) => (
            <circle key={cx} cx={cx} cy={62} r={4} className={s.faint} />
          ))}
          <text x={134} y={96} fontSize="18" className={s.tb}>
            {copy("Business overview")}
          </text>
          <rect x={426} y={80} width={84} height={24} rx={12} className={s.alt} />
          <text x={468} y={96} fontSize="10" textAnchor="middle" className={s.t}>
            {copy("Sample data")}
          </text>
          <rect x={134} y={112} width={374} height={1.5} className={s.faint} />
        </g>

        {KPIS.map((kpi, i) => {
          const x = 134 + i * 130;
          return (
            <g key={kpi.label} data-wtx="tile" data-from={i - 1}>
              <rect x={x} y={124} width={118} height={62} rx={12} className={s.surface} />
              <text x={x + 12} y={144} fontSize="10" className={s.tm}>
                {copy(kpi.label)}
              </text>
              <text
                data-wtx="kpi"
                data-value={kpi.value}
                x={x + 12}
                y={170}
                fontSize="17"
                className={s.tb}
              >
                {money(kpi.value)}
              </text>
            </g>
          );
        })}

        <g data-wtx="tile" data-from="-1">
          <rect x={134} y={202} width={240} height={160} rx={12} className={s.surface} />
          <text x={146} y={222} fontSize="11" className={s.tm}>
            {copy("Monthly income")}
          </text>
          <rect x={146} y={BASE} width={216} height={1.5} className={s.faint} />
          {BARS.map((h, i) => (
            <rect
              key={i}
              data-wtx="bar"
              x={150 + i * 36}
              y={BASE - h}
              width={22}
              height={h}
              rx={4}
              className={i === BARS.length - 1 ? s.yellow : s.navy}
            />
          ))}
          <path data-wtx="trend" d={trend} className={s.trend} />
        </g>

        <g data-wtx="tile" data-from="1">
          <rect x={386} y={202} width={122} height={160} rx={12} className={s.surface} />
          <text x={398} y={222} fontSize="12" className={s.tb}>
            {copy("Bookkeeping")}
          </text>
          {[copy("Invoices"), "Expenses", copy("GST/HST")].map((row, i) => (
            <g key={row} data-wtx="row">
              <text x={398} y={256 + i * 34} fontSize="11" className={s.t}>
                {copy(row)}
              </text>
              <Check data-wtx="tick" cx={490} cy={252 + i * 34} r={9} />
            </g>
          ))}
        </g>
      </g>
    </SceneSvg>
  );
}
