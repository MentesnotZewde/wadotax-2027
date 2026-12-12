// Original, code-native editorial artwork. Colours come from Wado's tokens.
const INK = "var(--primary)";
const PAPER = "var(--background)";
const YELLOW = "var(--accent)";
const LINE = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round", strokeLinecap: "round" };

function Placard({ text, angle }) {
  return (
    <g transform={`translate(-88 -228) rotate(${angle} 88 44)`}>
      <path d="M6 7H181V91H6Z" fill={INK} opacity="0.12" />
      <path d="M0 0H176V84H0Z" fill={PAPER} {...LINE} />
      <path d="M150 0V23H176" fill="var(--background-alt)" {...LINE} />
      <text
        x="88"
        y="59"
        textAnchor="middle"
        fontFamily="var(--font-lexend), sans-serif"
        fontWeight="700"
        fontSize={text === "WADO" ? 43 : 54}
        fill={INK}
        letterSpacing="-2"
      >
        {text}
      </text>
      <ellipse cx="0" cy="50" rx="8" ry="12" fill={PAPER} {...LINE} />
      <ellipse cx="176" cy="47" rx="8" ry="12" fill={PAPER} {...LINE} />
    </g>
  );
}

export function EditorialFigure({ variant }) {
  const advisor = variant === "advisor";
  return (
    <g className="paper-body">
      <g transform="translate(-12 -146)">
        <g className="paper-leg-back">
          <path
            d={
              advisor
                ? "M-26 0H15L-22 105L-75 139L-92 124L-50 80Z"
                : "M-15 0H28L59 100L24 139L1 126L22 88Z"
            }
            fill={advisor ? INK : "var(--primary-hover)"}
            {...LINE}
          />
          <path
            d={
              advisor
                ? "M-91 119L-71 133L-57 138L-58 146H-104L-110 137Z"
                : "M24 126L46 138L67 139L73 146H18L5 137Z"
            }
            fill={INK}
          />
        </g>
      </g>
      <g transform="translate(8 -146)">
        <g className="paper-leg-front">
          <path
            d={
              advisor
                ? "M-8 0H31L46 97L86 126L72 142L17 109Z"
                : "M-26 0H16L-13 110L-58 137L-75 123L-42 91Z"
            }
            fill={advisor ? YELLOW : INK}
            {...LINE}
          />
          <path
            d={
              advisor
                ? "M72 128L87 132L108 134L113 145H67L57 137Z"
                : "M-74 118L-54 132L-35 138L-37 146H-88L-95 137Z"
            }
            fill={INK}
          />
        </g>
      </g>
      <path
        d="M-53-272L-21-292L23-286L57-245L39-143H-50L-61-220Z"
        fill={advisor ? INK : YELLOW}
        {...LINE}
      />
      {advisor ? (
        <>
          <path d="M-21-292L0-247L23-286L11-299Z" fill={PAPER} />
          <path d="M-2-279L5-270L1-232L-7-242Z" fill={YELLOW} />
          <path
            d="M-31-264L-15-238L-26-226M30-266L19-240L28-226"
            fill="none"
            stroke={PAPER}
            strokeWidth="1.5"
            opacity="0.5"
          />
        </>
      ) : (
        <>
          <path d="M-21-292L-4-255L23-286L5-302Z" fill={PAPER} {...LINE} />
          <path d="M7-253L22-145M-38-176H-18" fill="none" {...LINE} />
        </>
      )}
      <g transform="rotate(-7 0 -290)">
        {!advisor && <path d="M-24-322C-70-346-74-312-45-294L-22-306Z" fill={INK} />}
        <path d="M-11-301L-13-277L12-271L17-300Z" fill={PAPER} {...LINE} />
        <path
          d="M-30-337L13-345L32-329L29-309L41-299L28-295L21-279L-8-280L-28-304Z"
          fill={PAPER}
          {...LINE}
        />
        <path
          d={
            advisor
              ? "M-31-326L-40-347L-21-366L1-358L15-364L34-346L31-328L10-333L-5-317L-13-327L-20-308Z"
              : "M-33-313L-39-338L-25-359L4-364L29-346L34-330L9-337L-5-327L-21-320L-19-302Z"
          }
          fill={INK}
        />
        <path d="M15-315L22-313M9-293Q16-289 22-295" fill="none" {...LINE} />
        {advisor && (
          <g fill="none" stroke={INK} strokeWidth="3">
            <path d="M-12-318L8-321L12-306L-8-303ZM13-321L31-319L30-305L14-306ZM8-315H15M-12-314L-25-312" />
          </g>
        )}
      </g>
      <path
        d="M-51-260L-74-223L-57-191L-33-203L-43-224L-22-249"
        fill={advisor ? INK : YELLOW}
        {...LINE}
      />
      <path
        d="M40-264L67-232L50-198L25-211L41-232L20-250"
        fill={advisor ? INK : YELLOW}
        {...LINE}
      />
      <Placard text={advisor ? "WADO" : "TAX"} angle={advisor ? -7 : 7} />
    </g>
  );
}

export function PaperDetails() {
  return (
    <>
      <g data-hero-prop transform="translate(720 182)">
        <g transform="rotate(-12)">
          <path d="M-42-61H25L48-37V65H-42Z" fill={PAPER} {...LINE} />
          <path d="M25-61V-37H48" fill="var(--background-alt)" {...LINE} />
          <path
            d="M-25-26H10M-25-13H28M-25 7H8M-25 20H28"
            fill="none"
            stroke={INK}
            strokeWidth="3"
            opacity="0.35"
          />
          <circle cx="18" cy="49" r="23" fill={YELLOW} {...LINE} />
          <path d="M7 48L15 56L30 40" fill="none" {...LINE} strokeWidth="4" />
        </g>
      </g>
      <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity="0.3">
        <path d="M240 240C126 135 300 116 289 183C278 250 165 285 106 291M109 275L106 291L123 293" />
        <path d="M1175 245C1270 208 1265 122 1205 141C1145 160 1220 242 1330 210M1316 201L1330 210L1317 222" />
      </g>
      <g
        data-hero-prop
        transform="translate(1043 120)"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      >
        <path d="M0-16V16M-16 0H16M-11-11L11 11M-11 11L11-11" />
        <circle cx="-674" cy="-10" r="13" fill={YELLOW} />
      </g>
    </>
  );
}
