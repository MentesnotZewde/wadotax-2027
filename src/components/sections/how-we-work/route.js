// Wado's original route, composed to pass through the icon gaps between titles.
export const DESKTOP = {
  width: 1600,
  height: 1880,
  start: [1570, 25],
  end: [320, 1830],
  spots: [
    [1170, 180],
    [470, 440],
    [950, 700],
    [1120, 960],
    [500, 1220],
    [1050, 1480],
    [650, 1740],
  ],
};
function smooth(pts) {
  let d = `M${pts[0].join(" ")}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1.map((n) => n.toFixed(1)).join(" ")} ${c2.map((n) => n.toFixed(1)).join(" ")} ${p2.join(" ")}`;
  }
  return d;
}
const middle = [
  [1000, 235],
  [750, 300],
  [490, 385],
  [470, 440],
  [500, 505],
  [720, 535],
  [1150, 540],
  [1280, 590],
  [1250, 650],
  [1020, 655],
  [950, 700],
  [900, 755],
  [820, 790],
  [660, 810],
  [650, 870],
  [850, 885],
  [1100, 905],
  [1120, 960],
  [1080, 1015],
  [880, 1060],
  [650, 1085],
  [520, 1165],
  [500, 1220],
  [540, 1280],
  [760, 1315],
  [1100, 1320],
  [1230, 1370],
  [1190, 1430],
  [1080, 1430],
  [1050, 1480],
  [990, 1540],
  [800, 1580],
];
// Explicit cubic handles make the crossings round and continuous, avoiding the
// pinched triangular loops that interpolating a few tightly packed points creates.
const continueFrom = (points) => smooth(points).replace(/^M[^C]+/, "");
DESKTOP.route = [
  smooth([DESKTOP.start, [1370, 65], [1220, 125], [1170, 180]]),
  "C1140 210 1120 260 1100 300",
  "C1080 340 1100 360 1140 360",
  "C1180 360 1200 350 1180 320",
  "C1140 260 1070 220 1000 235",
  continueFrom(middle),
  "C650 1590 480 1580 430 1540",
  "C350 1490 380 1450 430 1470",
  "C520 1500 500 1620 450 1670",
  "C390 1730 650 1630 650 1690",
  continueFrom([[650, 1690], [650, 1740], [600, 1800], DESKTOP.end]),
].join(" ");
// The live reference uses a broad, loop-free serpentine route on phones.
export const MOBILE = {
  width: 400,
  height: 1540,
  start: [375, 25],
  end: [25, 1500],
  spots: [
    [245, 155],
    [150, 355],
    [245, 555],
    [150, 755],
    [245, 955],
    [150, 1155],
    [245, 1355],
  ],
  route:
    "M375 25 C300 45 75 65 75 155 C75 245 330 265 330 355 C330 445 75 465 75 555 C75 645 330 665 330 755 C330 845 75 865 75 955 C75 1045 330 1065 330 1155 C330 1245 75 1265 75 1355 C75 1440 90 1470 25 1500",
};
