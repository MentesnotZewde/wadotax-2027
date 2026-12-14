import { useCopy } from "@/i18n/copy";
import { Card, Icon, Orbit } from "./parts";
import SceneSvg from "./SceneSvg";
import s from "./Scenes.module.css";

/** Scene 1: a customer message, a typing indicator and the WadoTax reply. */
export default function ChatScene({ compact }) {
  const copy = useCopy();

  return (
    <SceneSvg
      compact={compact}
      label={copy("Illustration: a customer messages WadoTax and gets a reply")}
    >
      <Orbit />

      <g data-depth="0.7" className={s.wideOnly}>
        <g data-wtx="side">
          <Card x={24} y={246} w={156} h={104} />
          <rect x={40} y={262} width={36} height={36} rx={10} className={s.yellow} />
          <Icon name="chat" x={47} y={269} size={22} />
          <text fontSize="14" className={s.tb}>
            <tspan x={40} y={318}>
              {copy("Tell us what")}
            </tspan>
            <tspan x={40} y={336}>
              {copy("you need")}
            </tspan>
          </text>
        </g>
        {[copy("Personal tax"), copy("Business tax"), "DriveTax"].map((tag, i) => (
          <g key={tag} data-wtx="tag">
            <rect x={466} y={132 + i * 46} width={150} height={34} rx={17} className={s.card} />
            <circle cx={486} cy={149 + i * 46} r={5} className={s.yellow} />
            <text x={500} y={154 + i * 46} fontSize="13" className={s.t}>
              {copy(tag)}
            </text>
          </g>
        ))}
      </g>

      <g data-depth="1.2">
        <g data-wtx="phone">
          <rect x={200} y={26} width={240} height={410} rx={34} className={s.navy} />
          <rect x={208} y={34} width={224} height={394} rx={27} className={s.white} />
          <clipPath id="wtx-chat-screen">
            <rect x={208} y={34} width={224} height={394} rx={27} />
          </clipPath>
          <g clipPath="url(#wtx-chat-screen)">
            <rect x={208} y={34} width={224} height={86} className={s.surface} />
            <rect x={208} y={119} width={224} height={1.5} className={s.faint} />
          </g>
          <rect x={290} y={42} width={60} height={14} rx={7} className={s.navy} />
          <g data-wtx="head">
            <image href="/brand/wadotax-logo.svg" x={222} y={64} width={44} height={42} />
            <text x={276} y={84} fontSize="17" className={s.tb}>
              WadoTax
            </text>
            <text x={276} y={103} fontSize="12" className={s.tm}>
              {copy("Tax support team")}
            </text>
          </g>

          <g data-wtx="msg1">
            <rect x={224} y={136} width={196} height={78} rx={16} className={s.navy} />
            <text fontSize="14" className={s.tw}>
              <tspan x={238} y={161}>
                {copy("Hi! I’m a rideshare")}
              </tspan>
              <tspan x={238} y={180}>
                {copy("driver. Can you help")}
              </tspan>
              <tspan x={238} y={199}>
                {copy("with my taxes?")}
              </tspan>
            </text>
          </g>

          <g data-wtx="typing" className={s.startHidden}>
            <rect x={220} y={230} width={72} height={36} rx={18} className={s.alt} />
            {[240, 256, 272].map((cx) => (
              <circle key={cx} data-wtx="dot" cx={cx} cy={248} r={5} className={s.navy} />
            ))}
          </g>

          <g data-wtx="msg2">
            <rect x={220} y={230} width={196} height={98} rx={16} className={s.alt} />
            <text fontSize="14" className={s.t}>
              <tspan x={234} y={256}>
                {copy("Absolutely. We help")}
              </tspan>
              <tspan x={234} y={275}>
                {copy("drivers sort out")}
              </tspan>
              <tspan x={234} y={294}>
                {copy("income and expenses.")}
              </tspan>
            </text>
            <text x={234} y={315} fontSize="10" className={s.tm}>
              {copy("WadoTax · just now")}
            </text>
          </g>

          <g data-wtx="input">
            <rect x={220} y={374} width={200} height={40} rx={20} className={s.surface} />
            <text x={238} y={399} fontSize="13" className={s.tm}>
              Message…
            </text>
            <g data-wtx="send">
              <circle cx={400} cy={394} r={15} className={s.yellow} />
              <Icon name="send" x={392} y={386} size={16} />
            </g>
          </g>
        </g>
      </g>
    </SceneSvg>
  );
}
