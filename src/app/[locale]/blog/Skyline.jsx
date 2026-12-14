import { Decor } from "@/components/seasonal/Seasonal";
import styles from "./blog.module.css";
export default function Skyline() {
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 800 465"
      preserveAspectRatio="xMaxYMax meet"
      aria-hidden="true"
    >
      <defs>
        <pattern id="wtBlogw" width="10" height="12" patternUnits="userSpaceOnUse">
          <path fill="#fff" opacity=".48" d="M2 2h4v7H2z" />
        </pattern>
        <path id="wtBlogc" d="M0 0q0-15 24-15a26 26 0 0 1 51-4q23-8 30 10Q125-10 128 0Z" />
        <linearGradient id="wtBlogf">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id="wtBlogm">
          <rect width="220" height="465" fill="url(#wtBlogf)" />
          <rect x="220" width="580" height="465" fill="white" />
        </mask>
      </defs>
      <circle cx="561" cy="197" r="125" fill="#ffcc00" />
      <g data-cloud="" fill="white" opacity=".87">
        <use href="#wtBlogc" x="228" y="155" />
        <use href="#wtBlogc" x="655" y="112" />
        <use href="#wtBlogc" transform="translate(405 92) scale(.56)" />
      </g>
      <path
        d="M324 70q12-3 18 7q3-12 18-14M293 103q10-2 16 6q3-9 13-11M594 135q10-4 15 5q4-10 14-10"
        fill="none"
        stroke="#0c1b38"
        strokeWidth="3"
      />
      <g mask="url(#wtBlogm)">
        <g transform="translate(10 364.42199501811825)">
          <rect width="38" height="3.5780049818817545" fill="#c4cad7" />
          <rect width="27.36" height="3.5780049818817545" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M28.12 0H38v3.5780049818817545h-9.88Z" />
        </g>
        <g transform="translate(54 349.6455280161813)">
          <rect width="37" height="18.35447198381869" fill="#c4cad7" />
          <rect width="26.64" height="18.35447198381869" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M27.38 0H37v18.35447198381869h-9.620000000000001Z"
          />
        </g>
        <g transform="translate(97 308.17903101295434)">
          <rect width="55" height="59.82096898704564" fill="#c4cad7" />
          <rect width="39.6" height="59.82096898704564" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M40.7 0H55v59.82096898704564h-14.3Z" />
        </g>
        <g transform="translate(158 262.4413942735121)">
          <rect width="59" height="105.55860572648787" fill="#c4cad7" />
          <rect width="42.48" height="105.55860572648787" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M43.66 0H59v105.55860572648787h-15.34Z" />
        </g>
        <g transform="translate(223 243.0143833165409)">
          <rect width="52" height="124.9856166834591" fill="#c4cad7" />
          <rect width="37.44" height="124.9856166834591" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M38.48 0H52v124.9856166834591h-13.52Z" />
        </g>
        <g transform="translate(281 262.32000882843323)">
          <rect width="39" height="105.67999117156678" fill="#c4cad7" />
          <rect width="28.08" height="105.67999117156678" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M28.86 0H39v105.67999117156678h-10.14Z" />
        </g>
        <g transform="translate(326 286.9668685523893)">
          <rect width="31" height="81.03313144761069" fill="#c4cad7" />
          <rect width="22.32" height="81.03313144761069" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M22.94 0H31v81.03313144761069h-8.06Z" />
        </g>
        <g transform="translate(363 153.00081651256892)">
          <rect width="60" height="214.99918348743108" fill="#c4cad7" />
          <rect width="43.199999999999996" height="214.99918348743108" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M44.4 0H60v214.99918348743108h-15.600000000000001Z"
          />
        </g>
        <g transform="translate(429 251.81350425745686)">
          <rect width="39" height="116.18649574254314" fill="#c4cad7" />
          <rect width="28.08" height="116.18649574254314" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M28.86 0H39v116.18649574254314h-10.14Z" />
        </g>
        <g transform="translate(474 219.69434318673723)">
          <rect width="46" height="148.30565681326277" fill="#c4cad7" />
          <rect width="33.12" height="148.30565681326277" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M34.04 0H46v148.30565681326277h-11.96Z" />
        </g>
        <g transform="translate(526 153.91307729901035)">
          <rect width="60" height="214.08692270098965" fill="#c4cad7" />
          <rect width="43.199999999999996" height="214.08692270098965" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M44.4 0H60v214.08692270098965h-15.600000000000001Z"
          />
        </g>
        <g transform="translate(592 268.67368290677587)">
          <rect width="35" height="99.32631709322416" fill="#c4cad7" />
          <rect width="25.2" height="99.32631709322416" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M25.9 0H35v99.32631709322416h-9.1Z" />
        </g>
        <g transform="translate(633 282.38429169011306)">
          <rect width="32" height="85.61570830988691" fill="#c4cad7" />
          <rect width="23.04" height="85.61570830988691" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M23.68 0H32v85.61570830988691h-8.32Z" />
        </g>
        <g transform="translate(671 225.18529615452877)">
          <rect width="45" height="142.81470384547123" fill="#c4cad7" />
          <rect width="32.4" height="142.81470384547123" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M33.3 0H45v142.81470384547123h-11.700000000000001Z"
          />
        </g>
        <g transform="translate(722 203.27375336455725)">
          <rect width="50" height="164.72624663544275" fill="#c4cad7" />
          <rect width="36" height="164.72624663544275" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M37 0H50v164.72624663544275h-13Z" />
        </g>
        <g transform="translate(778 198.68571745209994)">
          <rect width="51" height="169.31428254790006" fill="#c4cad7" />
          <rect width="36.72" height="169.31428254790006" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M37.74 0H51v169.31428254790006h-13.26Z" />
        </g>
        <g transform="translate(10 364.6739664045171)">
          <rect width="44" height="3.3260335954828952" fill="#808da6" />
          <rect width="31.68" height="3.3260335954828952" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M32.56 0H44v3.3260335954828952h-11.440000000000001Z"
          />
        </g>
        <g transform="translate(60 338.0177074192703)">
          <rect width="60" height="29.982292580729695" fill="#808da6" />
          <rect width="43.199999999999996" height="29.982292580729695" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M44.4 0H60v29.982292580729695h-15.600000000000001Z"
          />
        </g>
        <g transform="translate(126 342.2995083596034)">
          <rect width="33" height="25.700491640396596" fill="#808da6" />
          <rect width="23.759999999999998" height="25.700491640396596" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M24.419999999999998 0H33v25.700491640396596h-8.58Z"
          />
        </g>
        <g transform="translate(165 300.5521153621934)">
          <rect width="51" height="67.4478846378066" fill="#808da6" />
          <rect width="36.72" height="67.4478846378066" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M37.74 0H51v67.4478846378066h-13.26Z" />
        </g>
        <g transform="translate(222 318.20549915935277)">
          <rect width="34" height="49.79450084064724" fill="#808da6" />
          <rect width="24.48" height="49.79450084064724" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M25.16 0H34v49.79450084064724h-8.84Z" />
        </g>
        <g transform="translate(262 240.74426893653322)">
          <rect width="59" height="127.2557310634668" fill="#808da6" />
          <rect width="42.48" height="127.2557310634668" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M43.66 0H59v127.2557310634668h-15.34Z" />
        </g>
        <g transform="translate(327 306.7030417239034)">
          <rect width="32" height="61.2969582760966" fill="#808da6" />
          <rect width="23.04" height="61.2969582760966" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M23.68 0H32v61.2969582760966h-8.32Z" />
        </g>
        <g transform="translate(365 264.7604189720737)">
          <rect width="44" height="103.23958102792628" fill="#808da6" />
          <rect width="31.68" height="103.23958102792628" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M32.56 0H44v103.23958102792628h-11.440000000000001Z"
          />
        </g>
        <g transform="translate(415 213.12064816660188)">
          <rect width="60" height="154.87935183339812" fill="#808da6" />
          <rect width="43.199999999999996" height="154.87935183339812" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M44.4 0H60v154.87935183339812h-15.600000000000001Z"
          />
        </g>
        <g transform="translate(481 304.9246215474122)">
          <rect width="33" height="63.07537845258782" fill="#808da6" />
          <rect width="23.759999999999998" height="63.07537845258782" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M24.419999999999998 0H33v63.07537845258782h-8.58Z"
          />
        </g>
        <g transform="translate(520 241.38502876063927)">
          <rect width="51" height="126.61497123936071" fill="#808da6" />
          <rect width="36.72" height="126.61497123936071" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M37.74 0H51v126.61497123936071h-13.26Z" />
        </g>
        <g transform="translate(577 298.6208404798208)">
          <rect width="34" height="69.37915952017923" fill="#808da6" />
          <rect width="24.48" height="69.37915952017923" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M25.16 0H34v69.37915952017923h-8.84Z" />
        </g>
        <g transform="translate(617 217.37942658328996)">
          <rect width="59" height="150.62057341671004" fill="#808da6" />
          <rect width="42.48" height="150.62057341671004" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M43.66 0H59v150.62057341671004h-15.34Z" />
        </g>
        <g transform="translate(682 306.54648952032807)">
          <rect width="32" height="61.45351047967191" fill="#808da6" />
          <rect width="23.04" height="61.45351047967191" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M23.68 0H32v61.45351047967191h-8.32Z" />
        </g>
        <g transform="translate(720 264.6279976693728)">
          <rect width="45" height="103.3720023306272" fill="#808da6" />
          <rect width="32.4" height="103.3720023306272" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M33.3 0H45v103.3720023306272h-11.700000000000001Z"
          />
        </g>
        <g transform="translate(771 248.51701217535947)">
          <rect width="49" height="119.48298782464052" fill="#808da6" />
          <rect width="35.28" height="119.48298782464052" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M36.26 0H49v119.48298782464052h-12.74Z" />
        </g>
        <g transform="translate(10 364.8108902145672)">
          <rect width="60" height="3.1891097854327985" fill="#354560" />
          <rect width="43.199999999999996" height="3.1891097854327985" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M44.4 0H60v3.1891097854327985h-15.600000000000001Z"
          />
        </g>
        <g transform="translate(76 355.49555641102745)">
          <rect width="38" height="12.504443588972546" fill="#354560" />
          <rect width="27.36" height="12.504443588972546" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M28.12 0H38v12.504443588972546h-9.88Z" />
        </g>
        <g transform="translate(120 349.2308269568745)">
          <rect width="37" height="18.769173043125477" fill="#354560" />
          <rect width="26.64" height="18.769173043125477" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M27.38 0H37v18.769173043125477h-9.620000000000001Z"
          />
        </g>
        <g transform="translate(163 321.76407062032024)">
          <rect width="55" height="46.23592937967976" fill="#354560" />
          <rect width="39.6" height="46.23592937967976" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M40.7 0H55v46.23592937967976h-14.3Z" />
        </g>
        <g transform="translate(224 299.16385992622224)">
          <rect width="59" height="68.83614007377776" fill="#354560" />
          <rect width="42.48" height="68.83614007377776" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M43.66 0H59v68.83614007377776h-15.34Z" />
        </g>
        <g transform="translate(289 293.47915815552676)">
          <rect width="52" height="74.52084184447325" fill="#354560" />
          <rect width="37.44" height="74.52084184447325" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M38.48 0H52v74.52084184447325h-13.52Z" />
        </g>
        <g transform="translate(347 314.3531212980312)">
          <rect width="39" height="53.64687870196878" fill="#354560" />
          <rect width="28.08" height="53.64687870196878" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M28.86 0H39v53.64687870196878h-10.14Z" />
        </g>
        <g transform="translate(392 330.7063301991421)">
          <rect width="31" height="37.29366980085792" fill="#354560" />
          <rect width="22.32" height="37.29366980085792" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M22.94 0H31v37.29366980085792h-8.06Z" />
        </g>
        <g transform="translate(429 269.1003194210503)">
          <rect width="60" height="98.8996805789497" fill="#354560" />
          <rect width="43.199999999999996" height="98.8996805789497" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M44.4 0H60v98.8996805789497h-15.600000000000001Z" />
        </g>
        <g transform="translate(495 314.57133822017875)">
          <rect width="39" height="53.42866177982127" fill="#354560" />
          <rect width="28.08" height="53.42866177982127" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M28.86 0H39v53.42866177982127h-10.14Z" />
        </g>
        <g transform="translate(540 299.7943761706919)">
          <rect width="46" height="68.20562382930808" fill="#354560" />
          <rect width="33.12" height="68.20562382930808" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M34.04 0H46v68.20562382930808h-11.96Z" />
        </g>
        <g transform="translate(592 269.5219697440078)">
          <rect width="60" height="98.47803025599224" fill="#354560" />
          <rect width="43.199999999999996" height="98.47803025599224" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M44.4 0H60v98.47803025599224h-15.600000000000001Z"
          />
        </g>
        <g transform="translate(658 322.3277643135972)">
          <rect width="35" height="45.672235686402814" fill="#354560" />
          <rect width="25.2" height="45.672235686402814" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M25.9 0H35v45.672235686402814h-9.1Z" />
        </g>
        <g transform="translate(699 328.5984625451984)">
          <rect width="32" height="39.40153745480159" fill="#354560" />
          <rect width="23.04" height="39.40153745480159" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M23.68 0H32v39.40153745480159h-8.32Z" />
        </g>
        <g transform="translate(737 302.28981359803186)">
          <rect width="45" height="65.71018640196813" fill="#354560" />
          <rect width="32.4" height="65.71018640196813" fill="url(#wtBlogw)" />
          <path
            fill="#0c1b38"
            opacity=".25"
            d="M33.3 0H45v65.71018640196813h-11.700000000000001Z"
          />
        </g>
        <g transform="translate(788 292.2125400671885)">
          <rect width="50" height="75.78745993281147" fill="#354560" />
          <rect width="36" height="75.78745993281147" fill="url(#wtBlogw)" />
          <path fill="#0c1b38" opacity=".25" d="M37 0H50v75.78745993281147h-13Z" />
        </g>
        <path fill="#0c1b38" d="M393 380Q425 315 425 161h12q1 154 32 219" />
        <path fill="#ffffff" d="M407 380Q428 302 428 161h6q0 164 10 219" />
        <path fill="#0c1b38" d="M426 145l3-120h4l4 120" />
        <path stroke="#ffcc00" strokeWidth="5" strokeDasharray="10 7" d="M431 29v70" />
        <path fill="#0c1b38" d="M396 143h70l-10 19-16 11h-18l-16-11zM413 141l6-12h24l6 12" />
        <path stroke="#fff" strokeWidth="5" d="M397 146h68m-63 9h58" />
        <path stroke="#ffcc00" strokeWidth="6" d="M400 151h62" />
        <path fill="#555f74" d="M219 365q95-117 196 0" />
        <path fill="#ffffff" d="M210 365q100-116 180 0m-151 0q60-99 133 0" />
        <path
          fill="none"
          stroke="#9ea6b7"
          strokeWidth="4"
          d="M258 362q48-98 105 0M295 363q27-90 52 0"
        />
        <path fill="#0c1b38" d="M0 365H800v20H0z" />
        <path fill="#bcc5d7" d="M0 379H800v86H0z" />
        <g data-wave="">
          <rect x="0" y="381" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="133" y="418" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="266" y="455" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="399" y="408" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="532" y="445" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="665" y="398" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="798" y="435" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="11" y="388" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="144" y="425" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="277" y="462" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="410" y="415" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="543" y="452" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="676" y="405" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="809" y="442" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="22" y="395" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="155" y="432" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="288" y="385" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="421" y="422" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="554" y="459" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="687" y="412" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="820" y="449" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="33" y="402" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="166" y="439" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="299" y="392" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="432" y="429" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="565" y="382" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="698" y="419" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="831" y="456" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="44" y="409" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="177" y="446" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="310" y="399" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="443" y="436" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="576" y="389" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="709" y="426" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="842" y="463" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="55" y="416" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="188" y="453" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="321" y="406" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="454" y="443" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="587" y="396" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="720" y="433" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="853" y="386" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="66" y="423" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="199" y="460" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="332" y="413" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="465" y="450" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="598" y="403" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="731" y="440" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="864" y="393" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="77" y="430" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="210" y="383" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="343" y="420" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="476" y="457" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="609" y="410" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="742" y="447" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="875" y="400" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="88" y="437" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="221" y="390" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="354" y="427" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="487" y="464" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="620" y="417" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="753" y="454" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="886" y="407" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="99" y="444" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="232" y="397" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="365" y="434" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="498" y="387" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="631" y="424" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="764" y="461" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="897" y="414" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="110" y="451" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="243" y="404" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="376" y="441" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="509" y="394" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="642" y="431" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="775" y="384" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="908" y="421" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="121" y="458" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="254" y="411" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="387" y="448" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="520" y="401" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="653" y="438" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="786" y="391" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="919" y="428" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="132" y="381" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="265" y="418" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="398" y="455" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="531" y="408" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="664" y="445" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="797" y="398" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="10" y="435" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="143" y="388" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="276" y="425" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="409" y="462" width="37" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="542" y="415" width="46" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="675" y="452" width="55" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="808" y="405" width="10" height="3" rx="2" fill="white" opacity=".51" />
          <rect x="21" y="442" width="19" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="154" y="395" width="28" height="3" rx="2" fill="#78849c" opacity=".51" />
          <rect x="287" y="432" width="37" height="3" rx="2" fill="white" opacity=".51" />
        </g>
        <g data-boat="" transform="translate(578 403)">
          <path fill="white" d="M0 0l45-90V0M50 0v-63L80 0" />
          <path fill="#ffcc00" d="M50 0v-63L80 0" />
          <path fill="#0c1b38" d="M-8 5h98L76 17H6Z" />
          <Decor slot="blog.mast" />
        </g>
      </g>
    </svg>
  );
}
