import styles from "./WhoWeHelp.module.css";

/**
 * Original hand-drawn tax team: three people around a desk with a filed
 * return, a calculator, receipts and coins. Navy line, yellow accents.
 * Decorative only.
 */
export default function TeamDoodle() {
  return (
    <svg
      data-doodle
      className={styles.doodle}
      viewBox="0 0 440 250"
      aria-hidden="true"
      focusable="false"
    >
      {/* Sparkle and burst above the middle person */}
      <g data-doodle-sparkle>
        <path
          className={styles.yellow}
          d="M210 1C212 14 216 18 229 20C216 22 212 26 210 39C208 26 204 22 191 20C204 18 208 14 210 1Z"
        />
        <path className={styles.burst} d="M183 7L175 2M237 7L245 2M183 33L175 38M237 33L245 38" />
      </g>

      {/* Left: bun, big eyes, laptop */}
      <g data-doodle-person>
        <path className={styles.paper} d="M52 200C54 156 72 134 95 132C118 134 136 156 138 200" />
        <circle className={styles.ink} cx="74" cy="64" r="14" />
        <circle className={styles.paper} cx="95" cy="96" r="32" />
        <path
          className={styles.ink}
          d="M64 94C64 68 90 56 112 64C122 68 127 77 127 90C112 80 90 78 64 94Z"
        />
        <circle className={styles.paper} cx="85" cy="102" r="9" />
        <circle className={styles.paper} cx="106" cy="102" r="9" />
        <circle className={styles.dot} cx="87" cy="103" r="3.2" />
        <circle className={styles.dot} cx="108" cy="103" r="3.2" />
        <path className={styles.line} d="M88 117Q96 125 104 117" />
        <path className={styles.burst} d="M50 92L41 87M49 104L39 106" />
        <path className={styles.yellow} d="M64 160L126 154L130 200L62 200Z" />
        <circle className={styles.paper} cx="96" cy="178" r="5" />
      </g>

      {/* Middle: spiky hair, pointing at the filed return */}
      <g data-doodle-person>
        <path
          className={styles.paper}
          d="M168 200C170 150 188 128 210 126C232 128 250 150 252 200"
        />
        <path className={styles.line} d="M240 150C254 134 264 124 274 116" />
        <circle className={styles.paper} cx="277" cy="113" r="6" />
        <circle className={styles.paper} cx="210" cy="84" r="34" />
        <path
          className={styles.ink}
          d="M177 76L183 52L194 66L200 44L210 62L220 44L226 64L238 52L243 76C228 62 192 62 177 76Z"
        />
        <circle className={styles.paper} cx="199" cy="88" r="10" />
        <circle className={styles.paper} cx="222" cy="88" r="10" />
        <circle className={styles.dot} cx="202" cy="90" r="3.5" />
        <circle className={styles.dot} cx="225" cy="90" r="3.5" />
        <path className={styles.ink} d="M198 104Q211 122 224 104Z" />
      </g>

      {/* Filed return on a board, with a yellow approval stamp */}
      <g data-doodle-item transform="rotate(6 305 106)">
        <rect className={styles.paper} x="268" y="60" width="74" height="92" rx="3" />
        <rect className={styles.yellow} x="280" y="70" width="28" height="8" rx="2" />
        <path className={styles.line} d="M280 90H330M280 102H322M280 114H328M280 126H306" />
        <circle className={styles.yellow} cx="322" cy="134" r="13" />
        <path className={styles.line} d="M315 134L320 139L329 128" />
      </g>

      {/* Right: bob hair, calculator */}
      <g data-doodle-person>
        <path
          className={styles.paper}
          d="M346 200C348 160 364 142 384 140C404 142 420 160 422 200"
        />
        <circle className={styles.paper} cx="384" cy="104" r="28" />
        <path
          className={styles.ink}
          d="M355 112C350 82 366 70 386 70C406 70 418 84 414 112C410 100 404 92 396 88C386 95 370 97 358 97Z"
        />
        <circle className={styles.paper} cx="375" cy="110" r="8" />
        <circle className={styles.paper} cx="394" cy="110" r="8" />
        <circle className={styles.dot} cx="373" cy="111" r="3" />
        <circle className={styles.dot} cx="392" cy="111" r="3" />
        <path className={styles.line} d="M377 124Q385 131 393 124" />
        <path className={styles.burst} d="M423 96L432 90M425 109L435 109" />
        <g transform="rotate(-8 379 172)">
          <rect className={styles.yellow} x="362" y="150" width="34" height="44" rx="4" />
          <rect className={styles.paper} x="367" y="155" width="24" height="9" rx="1.5" />
          <path
            className={styles.keys}
            d="M370 172h0M379 172h0M388 172h0M370 181h0M379 181h0M388 181h0"
          />
        </g>
      </g>

      {/* Desk and the things on it */}
      <path className={styles.line} d="M22 200C120 198 320 202 420 199" />
      <g data-doodle-item transform="rotate(-6 122 222)">
        <rect className={styles.paper} x="96" y="208" width="52" height="30" rx="2" />
        <path className={styles.thin} d="M104 217H138M104 224H132M104 231H126" />
      </g>
      <path className={styles.pen} data-doodle-item d="M160 228L196 214" />
      <rect
        data-doodle-item
        className={styles.yellow}
        x="206"
        y="212"
        width="20"
        height="16"
        rx="1.5"
        transform="rotate(8 216 220)"
      />
      <g data-doodle-item>
        <path
          className={styles.paper}
          d="M238 206H268V238L263 234L258 238L253 234L248 238L243 234L238 238Z"
        />
        <path className={styles.thin} d="M244 214H262M244 221H258M244 228H262" />
      </g>
      <g data-doodle-item>
        <ellipse className={styles.yellow} cx="304" cy="232" rx="13" ry="5" />
        <ellipse className={styles.yellow} cx="304" cy="225" rx="13" ry="5" />
        <ellipse className={styles.yellow} cx="304" cy="218" rx="13" ry="5" />
      </g>
      <g data-doodle-item>
        <path
          className={styles.paper}
          d="M356 208H380V234C380 238 376 240 372 240H364C360 240 356 238 356 234Z"
        />
        <path className={styles.line} d="M380 214C391 214 391 228 380 228" />
        <path data-doodle-steam className={styles.thin} d="M364 202C360 196 368 192 364 186" />
        <path data-doodle-steam className={styles.thin} d="M372 202C368 196 376 192 372 186" />
      </g>
    </svg>
  );
}
