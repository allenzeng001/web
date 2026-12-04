// Pixel art drawn from text grids. "." is transparent; letters map to palette colors.
// Pass a `palette` prop to recolor a sprite (the fossils do this to suit the rock around them).
const SPRITES = {
  shell: {
    palette: { f: "#f4e8c8", e: "#d9c48f" },
    rows: [
      "...eeeee...",
      ".eefefefee.",
      "eefefefefee",
      "efefefefefe",
      ".efefefefe.",
      "..eefefee..",
      "....eee....",
      "....eee....",
    ],
  },
  star: {
    palette: { f: "#f4e8c8", e: "#d9c48f" },
    rows: [
      "....e....",
      "...efe...",
      "...efe...",
      ".eeefeee.",
      "efffffffe",
      ".eeefeee.",
      "...efe...",
      "...efe...",
      "....e....",
    ],
  },
  trilobite: {
    palette: { f: "#f4e8c8", e: "#d9c48f" },
    rows: [
      "..eeeee..",
      ".efffffe.",
      "efefffefe",
      "efffefffe",
      "eeeeeeeee",
      "efffefffe",
      "eeeeeeeee",
      "efffefffe",
      "eeeeeeeee",
      "efffefffe",
      ".effeffe.",
      "..efefe..",
      "...eee...",
    ],
  },
  tracks: {
    palette: { f: "#f4e8c8", e: "#d9c48f" },
    rows: [
      "e.e.e.......e.e.e",
      "e.e.e.......e.e.e",
      ".eee.........eee.",
      ".eee..e.e.e..eee.",
      "......e.e.e......",
      ".......eee.......",
      ".......eee.......",
    ],
  },
  fern: {
    palette: { f: "#f4e8c8", e: "#d9c48f" },
    rows: [
      "....e....",
      "....e....",
      "...fef...",
      ".ef.e.fe.",
      "...fef...",
      ".ef.e.fe.",
      "...fef...",
      ".ef.e.fe.",
      "...fef...",
      "..e.e.e..",
      "....e....",
      "....e....",
      "....e....",
    ],
  },
  nautiloid: {
    palette: { f: "#f4e8c8", e: "#d9c48f" },
    rows: [
      "eeeeee...........",
      "effeffeeeeee.....",
      "effeffeffeffeeeee",
      "effeffeeeeee.....",
      "eeeeee...........",
    ],
  },
  fish: {
    palette: { f: "#f4e8c8", e: "#d9c48f" },
    rows: [
      "...............",
      "e..e.e.e.e.....",
      ".e.e.e.e.e.eeee",
      ".eeeeeeeeeeffee",
      ".e.e.e.e.e.eeee",
      "e..e.e.e.e.....",
      "...............",
    ],
  },
  digger: {
    palette: { h: "#c9a063", H: "#9c7a3c", s: "#e8b98a", k: "#2b1a0a", b: "#c8372d", p: "#8a7a52", t: "#a8733a", m: "#c9ccd6", c: "#fff6dc", f: "#fff6dc" },
    rows: [
      "....hhhh......",
      "...hhhhhhmmmmm",
      "..HHHHHHHH.t.m",
      "....ssss...t..",
      "....ssks...t..",
      "....ssss...t..",
      "...bbbbbb..t..",
      "...bbbbbbbbs..",
      "...bbbbbb..t..",
      "...bbbbbbbbs..",
      "...bbbbbb..t..",
      "....pppp...t..",
      "....pppp......",
      "....pppp......",
      "....pppp......",
      "...kkkkkk.....",
    ],
  },
  surveyor: {
    palette: { h: "#c9a063", H: "#9c7a3c", s: "#e8b98a", k: "#2b1a0a", b: "#c8372d", p: "#8a7a52", t: "#a8733a", m: "#c9ccd6", c: "#fff6dc", f: "#fff6dc" },
    rows: [
      "....hhhh......",
      "...hhhhhh.....",
      "..HHHHHHHH....",
      "....ssss......",
      "....ssks......",
      "....ssss.ccc..",
      "...bbbbbbckc..",
      "...bbbbbbckc..",
      "...bbbbbbckc..",
      "...bbbbbbccc..",
      "...bbbbbbs....",
      "....pppp......",
      "....pppp......",
      "....pppp......",
      "....pppp......",
      "...kkkkkk.....",
    ],
  },
  brusher: {
    palette: { h: "#c9a063", H: "#9c7a3c", s: "#e8b98a", k: "#2b1a0a", b: "#c8372d", p: "#8a7a52", t: "#a8733a", m: "#c9ccd6", c: "#fff6dc", f: "#fff6dc" },
    rows: [
      "...hhhh........",
      "..hhhhhh.......",
      ".HHHHHHHH......",
      "...ssss........",
      "...sssk........",
      "...ssss........",
      "..bbbbb........",
      "..bbbbbbb......",
      "..bbbbb..s.....",
      "..bbbbb...t....",
      "..pppppppp.t...",
      "kkk.....kkk.fff",
    ],
  },
  tent: {
    palette: { t: "#e6d3a0", u: "#c9b27a", d: "#3b2410", m: "#6b4528", f: "#c8372d" },
    rows: [
      "..........mff........",
      "..........m..........",
      "..........u..........",
      ".........tuu.........",
      "........ttuuu........",
      ".......tttuuuu.......",
      "......ttttuuuuu......",
      "......ttttuuuuu......",
      ".....tttttduuuuu.....",
      "....ttttttduuuuuu....",
      "...ttttttddduuuuuu...",
      "..tttttttddduuuuuuu..",
      ".tttttttddddduuuuuuu.",
      "ttttttttddddduuuuuuuu",
    ],
  },
  cactus: {
    palette: { g: "#2f7d4f", l: "#4cc58a" },
    rows: [
      "....lg....",
      "....lg....",
      "....lg.lg.",
      ".lg.lg.lg.",
      ".lg.lg.lg.",
      ".lg.lgglg.",
      ".lg.lgglg.",
      ".lgglg....",
      ".lgglg....",
      "....lg....",
      "....lg....",
      "....lg....",
      "....lg....",
      "....lg....",
    ],
  },
  butte: {
    palette: { r: "#c58f7a", R: "#a8725f", t: "#d7a58f" },
    rows: [
      "........tttttttttt........",
      ".......rrrrrrrRRRRR.......",
      ".......rrrrrrrRRRRR.......",
      "......rrrrrrrrrRRRRR......",
      "......rrrrrrrrrRRRRR......",
      "....rrrrrrrrrrrrrRRRRR....",
      "....rrrrrrrrrrrrrRRRRR....",
      "..rrrrrrrrrrrrrrrrrRRRRR..",
      "..rrrrrrrrrrrrrrrrrRRRRR..",
      "rrrrrrrrrrrrrrrrrrrrrRRRRR",
    ],
  },
  condor: {
    palette: { e: "#3b2410" },
    rows: [
      "ee.........ee",
      ".eee.....eee.",
      "..eeeeeeeee..",
      ".....eee.....",
    ],
  },
  sun: {
    palette: { y: "#ffd24a" },
    rows: [
      "...yyy...",
      ".yyyyyyy.",
      ".yyyyyyy.",
      "yyyyyyyyy",
      "yyyyyyyyy",
      "yyyyyyyyy",
      ".yyyyyyy.",
      ".yyyyyyy.",
      "...yyy...",
    ],
  },
  cloud: {
    palette: { c: "#fff6dc" },
    rows: [
      "...cccc.....",
      ".ccccccccc..",
      "cccccccccccc",
      ".cccccccccc.",
    ],
  },
  pick: {
    palette: { t: "#a8733a", m: "#c9ccd6", M: "#7d8599" },
    rows: [
      ".....m......",
      ".....Mm...t.",
      "......Mm.t..",
      ".......Mm...",
      ".......tMm..",
      "......t..Mm.",
      ".....t....Mm",
      "....t.......",
      "...t........",
      "..t.........",
      ".t..........",
    ],
  },
};

export default function Sprite({ name, scale = 4, palette, label }) {
  const s = SPRITES[name];
  const pal = { ...s.palette, ...palette };
  const w = Math.max(...s.rows.map((r) => r.length));
  const h = s.rows.length;
  const rects = [];
  s.rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      if (c === ".") { x++; continue; }
      let run = 1;
      while (x + run < row.length && row[x + run] === c) run++;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={run} height={1} fill={pal[c]} />);
      x += run;
    }
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w * scale} height={h * scale} shapeRendering="crispEdges"
      role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {rects}
    </svg>
  );
}
