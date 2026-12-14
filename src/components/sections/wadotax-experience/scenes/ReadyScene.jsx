import { useCopy } from "@/i18n/copy";
import { Card, Lines, Orbit } from "./parts";
import SceneSvg from "./SceneSvg";
import s from "./Scenes.module.css";

const LOCK = [320, 130];

function Mini({ x, y, title, dark }) {
  return (
    <g
      data-wtx="mini"
      data-dx={LOCK[0] - (x + 36)}
      data-dy={LOCK[1] - (y + 44)}
      className={s.startHidden}
    >
      <rect
        x={x}
        y={y}
        width={72}
        height={88}
        rx={10}
        className={dark ? s.navy : s.card}
        filter="url(#wtx-soft)"
      />
      <text x={x + 10} y={y + 22} fontSize="12" className={dark ? s.twb : s.tb}>
        {title}
      </text>
      {dark ? null : <Lines x={x + 10} y={y + 34} widths={[50, 38, 44]} gap={10} />}
      <rect x={x + 10} y={y + 70} width={26} height={6} rx={3} className={s.yellow} />
    </g>
  );
}

/**
 * Scene 6: the collected documents become one secured package, a completion ring
 * draws and a notification says the return is ready for review and approval.
 */
export default function ReadyScene({ compact }) {
  const copy = useCopy();

  return (
    <SceneSvg
      compact={compact}
      label={copy(
        "Illustration: documents are gathered into a locked package marked your return is ready, with a notification asking you to review and approve it before filing",
      )}
    >
      <Orbit cx={320} cy={210} />
      <Mini x={60} y={54} title="T4" />
      <Mini x={508} y={70} title={copy("Invoice")} />
      <Mini x={96} y={236} title="48,250" dark />
      <Mini x={480} y={226} title={copy("Receipt")} />

      <g data-depth="1">
        <g data-wtx="package">
          <Card x={196} y={36} w={248} h={284} r={22} />
          <circle
            data-wtx="ring"
            cx={LOCK[0]}
            cy={LOCK[1]}
            r={58}
            transform={`rotate(-90 ${LOCK[0]} ${LOCK[1]})`}
            className={s.ring}
          />
          <circle cx={LOCK[0]} cy={LOCK[1]} r={46} className={s.navy} />
          <path data-wtx="shackle" d="M306 126v-14a14 14 0 0 1 28 0v14" className={s.bracket} />
          <rect x={298} y={124} width={44} height={34} rx={7} className={s.yellow} />
          <circle cx={320} cy={137} r={4} className={s.navy} />
          <rect x={318.5} y={138} width={3} height={10} rx={1.5} className={s.navy} />
          <g data-wtx="copy">
            <text x={320} y={222} fontSize="20" textAnchor="middle" className={s.tb}>
              {copy("Your return is ready")}
            </text>
            <text x={320} y={244} fontSize="13" textAnchor="middle" className={s.tm}>
              {copy("Prepared for your review")}
            </text>
          </g>
          <g data-wtx="button">
            <rect x={228} y={264} width={184} height={38} rx={19} className={s.navy} />
            <text x={320} y={288} fontSize="13" textAnchor="middle" className={s.tw}>
              {copy("Review and approve")}
            </text>
          </g>
        </g>
      </g>

      <g data-depth="1.5">
        <g data-wtx="notice">
          <Card x={136} y={336} w={368} h={86} r={20} />
          <image href="/brand/wadotax-logo.svg" x={154} y={358} width={44} height={42} />
          <text x={212} y={368} fontSize="13" className={s.tb}>
            WadoTax
          </text>
          <text x={486} y={368} fontSize="11" textAnchor="end" className={s.tm}>
            {copy("now")}
          </text>
          <text x={212} y={389} fontSize="13" className={s.t}>
            {copy("Your tax return is ready for review.")}
          </text>
          <text x={212} y={407} fontSize="11" className={s.tm}>
            {copy("Please review and approve it before filing.")}
          </text>
        </g>
      </g>
    </SceneSvg>
  );
}
