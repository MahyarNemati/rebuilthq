"use client";

import { Young_Serif } from "next/font/google";
import { useState } from "react";
import { Head, useJump, type ConceptProps } from "./shared";
import s from "./Landscaping.module.css";

const font = Young_Serif({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

const SEASONS = ["Spring", "Summer", "Fall", "Winter"] as const;
const GROUND = ["#a9c97b", "#7fae5a", "#b9ad5f", "#e6ecec"];
const INTRO = [
  "The serviceberry flowers before its leaves are out. Everything under it is just waking up.",
  "The borders fill in and the paths feel narrower. This is the garden most people photograph.",
  "Grasses turn gold and stand taller than you. The serviceberry goes orange, then drops all at once.",
  "Red stems against snow, seed heads for the finches and one green line to hold it together.",
];

type Plant = {
  name: string; latin: string; shape: "tree" | "flower" | "grass" | "stems" | "round"; at: [number, number, number][];
  color: [string, string, string, string]; size: [number, number, number, number]; does: [string, string, string, string]; months: number[];
};
const PLANTS: Plant[] = [
  { name: "Serviceberry", latin: "Amelanchier canadensis", shape: "tree", at: [[196, 196, 92], [806, 172, 84]], color: ["#fdf3f0", "#4f8a45", "#e2762b", "#b9a89a"], size: [1, 1.08, 1, 0.82], does: ["White flowers in April", "Berries in June, shade after", "Turns orange", "Bare grey branches"], months: [4, 6, 10] },
  { name: "Red twig dogwood", latin: "Cornus sericea", shape: "stems", at: [[92, 392, 46], [88, 486, 42], [912, 330, 46], [918, 424, 42]], color: ["#b7c96a", "#5f9350", "#a8553c", "#c4182b"], size: [0.8, 1, 0.95, 1], does: ["New lime leaves", "A quiet green screen", "Leaves redden and fall", "Bright red stems"], months: [1, 2, 3, 11, 12] },
  { name: "Purple coneflower", latin: "Echinacea purpurea", shape: "flower", at: [[300, 330, 25], [346, 360, 24], [290, 384, 24], [336, 410, 22], [690, 340, 25], [650, 372, 24], [704, 392, 24], [660, 424, 22]], color: ["#7fa35a", "#d3539a", "#8a5a4a", "#6b5242"], size: [0.55, 1.1, 0.9, 0.7], does: ["Low green leaves", "Flowers for ten weeks", "Dark seed heads", "Food for finches"], months: [7, 8, 9] },
  { name: "Switchgrass", latin: "Panicum virgatum", shape: "grass", at: [[400, 296, 36], [600, 300, 36], [232, 332, 34], [764, 318, 34], [500, 262, 34]], color: ["#9dbb68", "#76a565", "#e0b14a", "#d8bf86"], size: [0.6, 1, 1.15, 1], does: ["Cut back, then shoots", "Upright and green", "Gold and taller than you", "Stands through snow"], months: [9, 10, 11, 12] },
  { name: "Allium", latin: "Allium aflatunense", shape: "flower", at: [[382, 420, 17], [420, 392, 17], [584, 396, 17], [622, 446, 17], [372, 468, 15], [628, 494, 15]], color: ["#8a55c4", "#b9a06a", "#b39a6c", "#dfe5e2"], size: [1.2, 0.8, 0.6, 0.25], does: ["Purple globes in May", "Dry heads, still handsome", "Fades out", "Bulbs asleep"], months: [5, 6] },
  { name: "Inkberry", latin: "Ilex glabra", shape: "round", at: [[250, 500, 30], [308, 512, 30], [692, 510, 30], [750, 500, 30]], color: ["#3f6d43", "#3b6b3f", "#37633b", "#2f5936"], size: [1, 1, 1, 1], does: ["Evergreen", "Evergreen", "Evergreen", "Evergreen, holds the line"], months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Plan symbols, drawn the way a planting plan draws them: from straight above.
function Symbol({ shape, color, winter }: { shape: Plant["shape"]; color: string; winter: boolean }) {
  const spokes = (n: number) => Array.from({ length: n }, (_, i) => (i * 360) / n);
  if (shape === "tree")
    return <g>{!winter && <><circle r="1" fill={color} fillOpacity=".88" />{spokes(9).map((a) => <circle key={a} cx=".78" r=".34" transform={`rotate(${a})`} fill={color} />)}</>}
      {spokes(9).map((a) => <path key={a} d="M0 0L.5 .05L.92 -.12M.5 .05L.86 .24" transform={`rotate(${a + 12})`} stroke={winter ? "#6d5a4c" : "#2c4a33"} strokeOpacity={winter ? 1 : 0.35} strokeWidth=".035" fill="none" />)}<circle r=".09" fill="#5a4334" /></g>;
  if (shape === "stems")
    return <g>{spokes(20).map((a, i) => <path key={a} d={`M0 0L${i % 2 ? 1 : 0.78} 0`} transform={`rotate(${a})`} stroke={color} strokeWidth=".085" strokeLinecap="round" />)}{!winter && spokes(8).map((a) => <circle key={a} cx=".6" r=".3" transform={`rotate(${a})`} fill={color} fillOpacity=".7" />)}</g>;
  if (shape === "grass")
    return <g>{spokes(28).map((a, i) => <path key={a} d={`M0 0Q.5 .16 ${i % 3 ? 1 : 0.7} 0`} transform={`rotate(${a})`} stroke={color} strokeWidth=".075" fill="none" strokeLinecap="round" />)}</g>;
  if (shape === "flower")
    return <g>{spokes(11).map((a) => <ellipse key={a} cx=".62" rx=".42" ry=".19" transform={`rotate(${a})`} fill={color} />)}<circle r=".3" fill="#3a2a22" fillOpacity=".75" /></g>;
  return <g><circle r="1" fill={color} /><circle r=".66" cx="-.12" cy="-.12" fill="#fff" fillOpacity=".1" />{winter && <path d="M-.8 -.5A.95 .95 0 0 1 .5 -.82L.3 -.5A.6 .6 0 0 0 -.5 -.3Z" fill="#fff" />}</g>;
}

export default function Landscaping({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const [season, setSeason] = useState(2);
  const [plant, setPlant] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  return (
    <div ref={root} className={`${s.root} ${font.className}`}>
      <div className={s.page}>
        <header className={s.top}>
          <p className={s.name}>{name}</p>
          <nav className={s.nav} aria-label={`${name} sections`}><button onClick={() => jump("list")}>Plant list</button><button onClick={() => jump("spring")}>Spring list</button></nav>
        </header>
        <div className={s.hero}>
          <Head full={full} level={1} className={s.h1}>One garden, four times a year.</Head>
          <div className={s.seasons} role="group" aria-label="Season">
            {SEASONS.map((x, i) => <button key={x} aria-pressed={season === i} onClick={() => setSeason(i)}>{x}</button>)}
          </div>
          <p className={s.intro} aria-live="polite">{INTRO[season]}</p>
        </div>

        <svg viewBox="40 60 920 580" className={s.plan} role="img" aria-label={`Planting plan in ${SEASONS[season].toLowerCase()}`}>
          <rect x="40" y="60" width="920" height="580" fill={GROUND[season]} className={s.ease} />
          <path d="M40 60H960V108C800 130 640 96 500 112S220 128 40 104Z" fill="#2f5936" fillOpacity={season === 3 ? 0.75 : 0.9} />
          {/* beds */}
          <path d="M60 300C120 120 330 130 420 240S640 200 700 220S930 120 944 320C950 440 900 530 760 536C690 540 700 470 590 520L560 640H440L410 520C300 470 310 540 240 536C100 530 40 440 60 300Z" fill={season === 3 ? "#d5dcda" : "#6b4f3a"} fillOpacity={season === 3 ? 1 : 0.55} className={s.ease} />
          {/* terrace and path */}
          <path d="M500 330A78 78 0 1 1 499 330Z" fill="#d9d2c5" /><path d="M462 470C470 520 452 590 446 640H556C552 590 532 520 540 470Z" fill="#d9d2c5" />
          <g stroke="#a59c8b" strokeWidth="2" fill="none"><circle cx="500" cy="408" r="78" /><circle cx="500" cy="408" r="50" /><circle cx="500" cy="408" r="22" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M500 386V330" transform={`rotate(${a} 500 408)`} />)}<path d="M464 512H540M458 548H546M452 584H550M448 618H554M500 486V512M486 512V548M516 548V584M492 584V618" /></g>
          <circle cx="500" cy="408" r="17" fill={season === 3 ? "#eef4f5" : "#6fa3b5"} className={s.ease} />
          {PLANTS.map((p, pi) => p.at.map(([x, y, r]) => (
            <g key={`${pi} ${x}`} transform={`translate(${x} ${y})`} className={s.plant} data-dim={plant !== null && plant !== pi} onClick={() => setPlant(plant === pi ? null : pi)}>
              <g className={s.grow} style={{ transform: `scale(${r * p.size[season]})` }}><Symbol shape={p.shape} color={p.color[season]} winter={season === 3} /></g>
            </g>
          )))}
        </svg>

        <section className={s.list} data-sec="list">
          <Head full={full} level={2} className={s.h2}>What is doing the work in {SEASONS[season].toLowerCase()}</Head>
          <p className={s.key}>The bars run from January to December. Yellow marks the months each plant looks its best.</p>
          <ul>
            {PLANTS.map((p, i) => (
              <li key={p.name}>
                <button aria-pressed={plant === i} onClick={() => setPlant(plant === i ? null : i)}>
                  <svg viewBox="-1.3 -1.3 2.6 2.6" aria-hidden="true"><Symbol shape={p.shape} color={p.color[season]} winter={season === 3} /></svg>
                  <span className={s.plantName}>{p.name}<i>{p.latin}</i></span>
                  <span className={s.does}>{p.does[season]}</span>
                  <span className={s.months} role="img" aria-label={`Best in ${p.months.length === 12 ? "every month" : p.months.map((m) => MONTHS[m - 1]).join(", ")}`}>{MONTHS.map((m, k) => <b key={m} data-on={p.months.includes(k + 1)} />)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className={s.split}>
          <div><Head full={full} level={2} className={s.h2}>Design</Head><p>You get a drawing like this one, a plant list and a price for our crew to build it. You can also take the drawing and build it yourself.</p></div>
          <div><Head full={full} level={2} className={s.h2}>Care</Head><p>Same two people, same day every week, April to November. Priced by the size of the garden, never by the hour.</p></div>
        </section>
        <section className={s.spring} data-sec="spring">
          <Head full={full} level={2} className={s.h2}>The spring list opens in January.</Head>
          {sent ? <p role="status">You would now have a place in line and a call to look forward to. This is a concept project, so nothing was sent.</p>
            : <><p>We plant twelve gardens each spring, in the order people write to us.</p><button className={s.solid} onClick={() => setSent(true)}>Put my garden on the list</button></>}
        </section>
        <footer className={s.foot}><p>{name}. Garden design and planting.</p></footer>
      </div>
    </div>
  );
}
