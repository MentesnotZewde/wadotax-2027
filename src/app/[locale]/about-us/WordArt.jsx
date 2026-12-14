import styles from "./about.module.css";
const shapes = [
  "M0 0H56L69 119L87 36H128L146 119L159 0H215L184 206Q181 225 163 225H133Q117 225 113 202L107 162L99 202Q95 225 79 225H49Q32 225 29 205Z",
  "M0 225V86A85 85 0 0 1 170 86V225H111V178H59V225Z",
  "M0 0H68Q175 0 175 112Q175 225 68 225H0Z",
  "M0 89A89 89 0 0 1 178 89V136A89 89 0 0 1 0 136Z",
  "M0 0H169V76H121V225H48V76H0Z",
  "",
  "M0 0H74L91 56L110 0H182L134 111L184 225H109L91 166L74 225H0L48 111Z",
];
const offsets = [0, 220, 398, 581, 790, 965, 1141];
// Each photo is pre-cropped to its letter's box (see docs/about-media.md).
const portraits = {
  1: { href: "/about/letter-a-green.webp", width: 170, height: 225 },
  3: { href: "/about/letter-o-pinstripe.webp", width: 178, height: 225 },
  5: { href: "/about/letter-a-blue.webp", width: 170, height: 225 },
};
export default function WordArt() {
  return (
    <>
      {Object.values(portraits).map(({ href }) => (
        <link key={href} rel="preload" as="image" href={href} fetchPriority="high" />
      ))}
      <svg viewBox="0 0 1326 255" className={styles.word} role="img" aria-label="WadoTax">
        {offsets.map((x, i) => {
          const shape = shapes[i] || shapes[1];
          const id = "wt-about-letter-" + i;
          return (
            <g key={x} transform={`translate(${x} 15)`}>
              <defs>
                <clipPath id={id}>
                  <path d={shape} />
                </clipPath>
              </defs>
              <g
                clipPath={`url(#${id})`}
                className={styles.letter}
                style={{ animationDelay: i * 80 + "ms" }}
              >
                <path
                  d={shape}
                  fill={i === 0 ? "var(--wt-yellow)" : i === 4 ? "var(--wt-white)" : "currentColor"}
                />
                {portraits[i] && (
                  <image
                    {...portraits[i]}
                    className={styles.photo}
                    style={{ animationDelay: i * 80 + 160 + "ms" }}
                  />
                )}
                {i === 2 && <path fill="var(--wt-light)" d="M63 66Q112 66 112 112T63 158Z" />}
                {i === 3 && <path d={shape} stroke="currentColor" strokeWidth="7" fill="none" />}
                {i === 4 && (
                  <>
                    <g fill="#d52b1e">
                      <rect width="44" height="76" />
                      <rect x="125" width="44" height="76" />
                      <path
                        transform="translate(84 38)"
                        d="M0 -32L6 -20L12 -23L9 -4L18 -13L20 -8L30 -10L27 1L31 3L14 16L16 21L1 19L2 30H-2L-1 19L-16 21L-14 16L-31 3L-27 1L-30 -10L-20 -8L-18 -13L-9 -4L-12 -23L-6 -20Z"
                      />
                    </g>
                    <rect x="48" y="76" width="73" height="149" fill="currentColor" />
                  </>
                )}
              </g>
            </g>
          );
        })}
      </svg>
    </>
  );
}
