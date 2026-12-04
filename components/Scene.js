"use client";
import { useEffect, useState } from "react";
import Sprite from "./Sprite";

// The whole page sits in front of a dig site: surface scene at the top, then rock layers
// (from the Grand Canyon) going down, each with its own fossils.

const DARK_FOSSIL = { f: "#f4e8c8", e: "#e0cc9a" }; // pale fossils for dark rock
const LIGHT_FOSSIL = { f: "#a88b5e", e: "#5a4128" }; // dark fossils for pale rock

// depth = approximate metres below the canyon rim. age = approximate.
// Fossil positions: l/r = distance from left/right edge, y = distance from top of the layer.
const LAYERS = [
  { name: "Kaibab Limestone", depth: 0, age: "about 270 million years old", c: ["#d9d2b8", "#cbc3a6", "#e8e2cc"], fossil: LIGHT_FOSSIL,
    fossils: [
      { s: "shell", t: "Brachiopod", l: "5%", y: "18%", scale: 5 },
      { s: "star", t: "Crinoid", r: "6%", y: "46%", scale: 5 },
      { s: "shell", t: "Brachiopod", l: "14%", y: "66%", scale: 4 },
    ] },
  { name: "Coconino Sandstone", depth: 150, age: "about 280 million years old", c: ["#efe2c2", "#e2d3ac", "#f7edd3"], fossil: LIGHT_FOSSIL, cross: true,
    fossils: [
      { s: "tracks", t: "Reptile tracks", l: "4%", y: "22%", scale: 5 },
      { s: "tracks", t: "Reptile tracks", r: "5%", y: "58%", scale: 4 },
      { s: "tracks", t: "Footprints", l: "46%", y: "76%", scale: 4 },
    ] },
  { name: "Hermit Formation", depth: 225, age: "about 285 million years old", c: ["#b5523a", "#a14631", "#c4624a"], fossil: DARK_FOSSIL,
    fossils: [
      { s: "fern", t: "Fossil fern", l: "6%", y: "14%", scale: 5 },
      { s: "tracks", t: "Amphibian tracks", r: "5%", y: "40%", scale: 4 },
      { s: "fern", t: "Fossil fern", r: "16%", y: "64%", scale: 4 },
    ] },
  { name: "Supai Group", depth: 340, age: "about 300 million years old", c: ["#cc6a3a", "#b85a2c", "#dd8050"], fossil: DARK_FOSSIL,
    fossils: [
      { s: "tracks", t: "Footprints", l: "5%", y: "30%", scale: 5 },
      { s: "fern", t: "Plant fossil", r: "7%", y: "18%", scale: 5 },
      { s: "tracks", t: "Footprints", r: "14%", y: "68%", scale: 4 },
    ] },
  { name: "Redwall Limestone", depth: 600, age: "about 340 million years old", c: ["#a8382a", "#932f23", "#bd4a38"], fossil: DARK_FOSSIL,
    fossils: [
      { s: "nautiloid", t: "Nautiloid", l: "4%", y: "22%", scale: 5 },
      { s: "nautiloid", t: "Nautiloid", r: "6%", y: "52%", scale: 6 },
      { s: "shell", t: "Brachiopod", l: "14%", y: "72%", scale: 4 },
      { s: "star", t: "Crinoid", r: "30%", y: "18%", scale: 4 },
    ] },
  { name: "Temple Butte Formation", depth: 750, age: "about 385 million years old", c: ["#9a6b5e", "#8a5c50", "#ad7b6c"], fossil: DARK_FOSSIL,
    fossils: [
      { s: "fish", t: "Early fish", l: "5%", y: "32%", scale: 5 },
      { s: "fish", t: "Early fish", r: "8%", y: "62%", scale: 4 },
    ] },
  { name: "Muav Limestone", depth: 800, age: "about 505 million years old", c: ["#8c9588", "#7d8679", "#9ba597"], fossil: DARK_FOSSIL,
    fossils: [
      { s: "trilobite", t: "Trilobite", l: "6%", y: "18%", scale: 5 },
      { s: "shell", t: "Brachiopod", r: "6%", y: "55%", scale: 5 },
      { s: "trilobite", t: "Trilobite", r: "22%", y: "14%", scale: 4 },
    ] },
  { name: "Bright Angel Shale", depth: 900, age: "about 510 million years old", c: ["#6f8a5b", "#61794f", "#7f9b6b"], fossil: DARK_FOSSIL,
    fossils: [
      { s: "trilobite", t: "Trilobite", l: "5%", y: "26%", scale: 6 },
      { s: "trilobite", t: "Trilobite", r: "7%", y: "46%", scale: 5 },
      { s: "shell", t: "Brachiopod", l: "18%", y: "70%", scale: 4 },
    ] },
  { name: "Tapeats Sandstone", depth: 1000, age: "about 525 million years old", c: ["#7a5a43", "#6b4d38", "#8c6a50"], fossil: DARK_FOSSIL,
    fossils: [
      { s: "trilobite", t: "Trilobite", r: "5%", y: "22%", scale: 5 },
      { s: "tracks", t: "Trilobite trails", l: "6%", y: "54%", scale: 4 },
      { s: "shell", t: "Brachiopod", r: "14%", y: "70%", scale: 4 },
    ] },
  { name: "Vishnu Schist", depth: 1100, age: "about 1.7 billion years old", c: ["#2f3340", "#262a35", "#3b4050"], fossil: DARK_FOSSIL, granite: true,
    fossils: [],
    note: "No fossils here: older than animal life" },
];

export default function Scene() {
  const [idx, setIdx] = useState(-1);

  // Work out which rock layer is in the middle of the screen, for the depth gauge.
  useEffect(() => {
    const update = () => {
      const mid = window.innerHeight * 0.55;
      let found = -1;
      document.querySelectorAll(".dig .layer").forEach((el, i) => {
        if (el.getBoundingClientRect().top <= mid) found = i;
      });
      setIdx((prev) => (prev === found ? prev : found));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const info = idx < 0 ? { name: "Canyon rim", depth: 0, age: "the present day" } : LAYERS[idx];

  return (
    <>
      <div className="dig" aria-hidden="true">
        {/* ----- surface ----- */}
        <div className="surface">
          <div className="sun"><Sprite name="sun" scale={8} /></div>
          <div className="cloud" style={{ top: "9%", left: "38%", "--dur": "110s", "--delay": "-30s" }}><Sprite name="cloud" scale={7} /></div>
          <div className="cloud" style={{ top: "24%", left: "70%", "--dur": "150s", "--delay": "-90s" }}><Sprite name="cloud" scale={5} /></div>
          <div className="condor"><Sprite name="condor" scale={5} /></div>

          <div className="butte" style={{ left: "52%" }}><Sprite name="butte" scale={9} /></div>
          <div className="butte" style={{ left: "70%" }}><Sprite name="butte" scale={6} /></div>

          <div className="ground"><div className="pit" /></div>

          <div className="thing" style={{ left: "5%" }}><Sprite name="tent" scale={7} /></div>
          <div className="sign"><span>DIG SITE</span><i /></div>
          <div className="thing" style={{ left: "31%" }}><div className="work"><Sprite name="digger" scale={6} /></div></div>
          <div className="thing" style={{ left: "37%" }}><div className="work slow"><Sprite name="brusher" scale={6} /></div></div>
          <div className="thing" style={{ left: "60%" }}><Sprite name="surveyor" scale={6} /></div>
          <div className="thing" style={{ left: "82%" }}><Sprite name="cactus" scale={6} /></div>
          <div className="thing" style={{ left: "93%" }}><Sprite name="cactus" scale={5} /></div>
        </div>

        {/* ----- rock layers ----- */}
        {LAYERS.map((l) => (
          <div
            key={l.name}
            className={`layer${l.cross ? " cross" : ""}`}
            style={{ "--c1": l.c[0], "--c2": l.c[1], "--c3": l.c[2] }}
          >
            {l.granite && <div className="veins" />}
            {l.fossils.map((f, i) => (
              <div key={i} className="fossil" style={{ left: f.l, right: f.r, top: f.y }}>
                <Sprite name={f.s} scale={f.scale} palette={l.fossil} />
                <span className="tag">{f.t}</span>
              </div>
            ))}
            {l.note && (
              <div className="fossil" style={{ left: "8%", top: "42%" }}>
                <span className="tag">{l.note}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="gauge" aria-hidden="true">
        <strong>{info.name}</strong>
        <span>{info.depth === 0 ? "At the rim" : `About ${info.depth.toLocaleString("en-US")} m down`}</span>
        <span className="age">{info.age === "the present day" ? "Present day" : `Roughly ${info.age.replace("about ", "")}`}</span>
      </div>
    </>
  );
}
