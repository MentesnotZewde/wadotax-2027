import { useLocale } from "next-intl";
import { useCopy } from "@/i18n/copy";
import { Card, Icon, Orbit } from "./parts";
import SceneSvg from "./SceneSvg";
import s from "./Scenes.module.css";

// Names as used on canada.ca; confirm current terminology before launch.
const CARDS = [
  { icon: "child", lines: ["Canada child", "benefit"] },
  { icon: "percent", lines: ["GST/HST", "credit"] },
  { icon: "briefcase", lines: ["Canada workers", "benefit"] },
  { icon: "cap", lines: ["Tuition", "tax credit"] },
];
const FRENCH_LINES = [
  ["Allocation canadienne", "pour enfants"],
  ["Crédit pour la", "TPS/TVH"],
  ["Allocation canadienne", "pour les travailleurs"],
  ["Crédit pour frais", "de scolarité"],
];
const W = 210;
const H = 136;

/** Scene 5: four credit and benefit cards fan out of one stack and are each reviewed. */
export default function BenefitsScene({ compact }) {
  const copy = useCopy();
  const fr = useLocale() === "fr";

  return (
    <SceneSvg
      compact={compact}
      label={copy(
        "Illustration: cards for the Canada child benefit, GST/HST credit, Canada workers benefit and tuition tax credit, each marked eligibility varies",
      )}
    >
      <Orbit />
      <g data-depth="0.8">
        <g data-wtx="pill">
          <rect x={180} y={34} width={280} height={46} rx={23} className={s.navy} />
          <text x={320} y={62} fontSize="14" textAnchor="middle" className={s.tw}>
            {copy("Credits & benefits we review")}
          </text>
        </g>
      </g>
      <g data-depth="1.2">
        {CARDS.map((card, i) => {
          const lines = fr ? FRENCH_LINES[i] : card.lines;
          const x = 100 + (i % 2) * 230;
          const y = 104 + Math.floor(i / 2) * 158;
          return (
            <g
              key={card.icon}
              data-wtx="benefit"
              data-dx={320 - (x + W / 2)}
              data-dy={250 - (y + H / 2)}
            >
              <rect
                data-wtx="glow"
                x={x - 5}
                y={y - 5}
                width={W + 10}
                height={H + 10}
                rx={20}
                className={s.glow}
              />
              <Card x={x} y={y} w={W} h={H} r={16} />
              <g data-wtx="icon">
                <rect x={x + 18} y={y + 18} width={46} height={46} rx={12} className={s.yellow} />
                <Icon name={card.icon} x={x + 28} y={y + 28} size={26} />
              </g>
              <rect x={x + 76} y={y + 28} width={116} height={26} rx={13} className={s.alt} />
              <text x={x + 134} y={y + 45} fontSize="10" textAnchor="middle" className={s.t}>
                {copy("Eligibility varies")}
              </text>
              <text fontSize={fr ? 14 : 16} className={s.tb}>
                <tspan x={x + 18} y={y + 96}>
                  {lines[0]}
                </tspan>
                <tspan x={x + 18} y={y + 117}>
                  {lines[1]}
                </tspan>
              </text>
            </g>
          );
        })}
      </g>
    </SceneSvg>
  );
}
