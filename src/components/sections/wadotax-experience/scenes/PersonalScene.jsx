import { useCopy } from "@/i18n/copy";
import { Card, Check, Icon, Lines, Orbit } from "./parts";
import SceneSvg from "./SceneSvg";
import s from "./Scenes.module.css";

function Box({ x, y, label }) {
  const copy = useCopy();

  return (
    <g>
      <rect x={x} y={y} width={58} height={34} rx={6} className={s.hair} />
      <text x={x + 7} y={y + 13} fontSize="9" className={s.tm}>
        {copy(label)}
      </text>
      <rect x={x + 7} y={y + 20} width={40} height={6} rx={3} className={s.faint} />
    </g>
  );
}

function Slip({ x, y, rot, title, lines, boxes, target }) {
  const copy = useCopy();

  const cx = x + 73;
  const cy = y + 92;
  return (
    <g data-depth="1.1">
      <g data-wtx="doc" data-tx={target[0] - cx} data-ty={target[1] - cy}>
        <g transform={`rotate(${rot} ${cx} ${cy})`}>
          <Card x={x} y={y} w={146} h={184} r={14} />
          <rect x={x + 10} y={y + 10} width={126} height={34} rx={8} className={s.surface} />
          <text x={x + 20} y={y + 34} fontSize="20" className={s.tb}>
            {title}
          </text>
          <text fontSize="10" className={s.tm}>
            <tspan x={x + 12} y={y + 62}>
              {copy(lines[0])}
            </tspan>
            <tspan x={x + 12} y={y + 75}>
              {copy(lines[1])}
            </tspan>
          </text>
          <Box x={x + 12} y={y + 86} label={boxes[0]} />
          <Box x={x + 76} y={y + 86} label={boxes[1]} />
          <Lines x={x + 12} y={y + 134} widths={[116, 88, 100]} />
          <rect x={x + 12} y={y + 166} width={42} height={7} rx={3.5} className={s.yellow} />
        </g>
      </g>
    </g>
  );
}

function receiptPath(x, y, w, h) {
  let d = `M${x} ${y} H${x + w} V${y + h}`;
  const teeth = 6;
  const step = w / teeth;
  for (let i = 0; i < teeth; i++) {
    d += ` L${x + w - step * (i + 0.5)} ${y + h - 8} L${x + w - step * (i + 1)} ${y + h}`;
  }
  return `${d} Z`;
}

const FOLDER = [320, 330];

/** Scene 3: T4, T2202 and a receipt float in, then file into a secure upload. */
export default function PersonalScene({ compact }) {
  const copy = useCopy();

  const rx = 408;
  const ry = 40;
  return (
    <SceneSvg
      compact={compact}
      mobileBox="80 0 480 460"
      label={copy(
        "Illustration: a T4 slip, a T2202 tuition form and a receipt are collected into a secure upload, three of three documents",
      )}
    >
      <Orbit />
      <Slip
        x={96}
        y={34}
        rot={-6}
        title="T4"
        lines={["Statement of", "remuneration paid"]}
        boxes={["Box 14", "Box 22"]}
        target={FOLDER}
      />
      <Slip
        x={250}
        y={20}
        rot={3}
        title="T2202"
        lines={["Tuition and", "enrolment certificate"]}
        boxes={["Fees", "Months"]}
        target={FOLDER}
      />
      <g data-depth="1.1">
        <g data-wtx="doc" data-tx={FOLDER[0] - (rx + 67)} data-ty={FOLDER[1] - (ry + 90)}>
          <g transform={`rotate(7 ${rx + 67} ${ry + 90})`}>
            <path d={receiptPath(rx, ry, 134, 180)} className={s.card} filter="url(#wtx-soft)" />
            <text x={rx + 16} y={ry + 32} fontSize="18" className={s.tb}>
              {copy("Receipt")}
            </text>
            <Lines x={rx + 16} y={ry + 50} widths={[100, 74, 88, 64, 92]} gap={13} />
            <rect x={rx + 16} y={ry + 124} width={102} height={1.5} className={s.faint} />
            <text x={rx + 16} y={ry + 144} fontSize="10" className={s.tm}>
              Total
            </text>
            <rect x={rx + 74} y={ry + 136} width={44} height={9} rx={4.5} className={s.yellow} />
          </g>
        </g>
      </g>

      <g data-depth="0.8">
        <g data-wtx="folder">
          <Card x={150} y={262} w={340} h={170} r={20} />
          <rect x={172} y={284} width={56} height={56} rx={14} className={s.navy} />
          <Icon name="lock" x={185} y={297} size={30} className={s.iconYellow} />
          <text x={244} y={306} fontSize="19" className={s.tb}>
            {copy("Secure upload")}
          </text>
          <text data-wtx="count" x={244} y={328} fontSize="12" className={s.tm}>
            {copy("3 of 3 documents")}
          </text>
          <Check data-wtx="done" cx={460} cy={298} r={14} />
          <rect x={172} y={356} width={296} height={10} rx={5} className={s.alt} />
          <rect
            data-wtx="progress"
            x={172}
            y={356}
            width={296}
            height={10}
            rx={5}
            className={s.yellow}
          />
          {[
            { label: "T4", x: 172, w: 52 },
            { label: "T2202", x: 230, w: 74 },
            { label: "Receipt", x: 310, w: 84 },
          ].map((chip) => (
            <g key={chip.label} data-wtx="chip">
              <rect x={chip.x} y={384} width={chip.w} height={28} rx={14} className={s.surface} />
              <text
                x={chip.x + chip.w / 2}
                y={402}
                fontSize="11"
                textAnchor="middle"
                className={s.t}
              >
                {copy(chip.label)}
              </text>
            </g>
          ))}
        </g>
      </g>
    </SceneSvg>
  );
}
