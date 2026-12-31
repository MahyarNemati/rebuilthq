"use client";

import { Familjen_Grotesk } from "next/font/google";
import { useId, useState } from "react";
import { Head, Reach, money, useJump, type ConceptProps } from "./shared";
import s from "./Renovation.module.css";

const font = Familjen_Grotesk({ subsets: ["latin"], display: "swap", preload: false });

type Choice = { label: string; cost: number; color: string };
const CABINETS: Choice[] = [
  { label: "Bottle green, painted", cost: 9000, color: "#1f4a3c" },
  { label: "White oak, oiled", cost: 14000, color: "#c79c66" },
  { label: "Oxblood, painted", cost: 9500, color: "#6d1f22" },
  { label: "Chalk, painted", cost: 8000, color: "#ece8e1" },
];
const COUNTERS: Choice[] = [
  { label: "Soapstone", cost: 7200, color: "#3c4443" },
  { label: "Pale marble", cost: 9800, color: "#f1efec" },
  { label: "Maple block", cost: 3400, color: "#d9a868" },
];
const TILES: (Choice & { shape: "brick" | "stack" | "square" })[] = [
  { label: "Brick bond, cream", cost: 1800, color: "#fbf3e4", shape: "brick" },
  { label: "Stacked, sea blue", cost: 2600, color: "#7fb0b8", shape: "stack" },
  { label: "Handmade squares, clay", cost: 4200, color: "#d98a62", shape: "square" },
];
const ROOMS = [
  { label: "Along one wall", base: 21000 },
  { label: "With a pantry", base: 31000 },
  { label: "With an island", base: 44000 },
];
const WEEKS = [
  { t: "Drawings and permit", from: 1, to: 4 }, { t: "Demolition", from: 5, to: 5 }, { t: "Pipes, wires, inspection", from: 6, to: 8 },
  { t: "Walls and floor", from: 8, to: 10 }, { t: "Cabinets and counter", from: 10, to: 12 }, { t: "Tile, paint, final list", from: 12, to: 13 },
];

function Door({ x, y, w, h, fill, knob }: { x: number; y: number; w: number; h: number; fill: string; knob: "l" | "r" | "t" }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} style={{ fill }} className={s.paint} stroke="#2b1a17" strokeOpacity=".55" strokeWidth="2" />
      <rect x={x + 11} y={y + 11} width={w - 22} height={h - 22} fill="#000" fillOpacity=".07" stroke="#000" strokeOpacity=".2" strokeWidth="1.5" />
      {knob === "t" ? <rect x={x + w / 2 - 15} y={y + 20} width="30" height="5" fill="#b98b3e" /> : <circle cx={knob === "r" ? x + w - 6 : x + 6} cy={y > 250 ? y + 26 : y + h - 26} r="4.5" fill="#b98b3e" />}
    </g>
  );
}

function Kitchen({ cab, top, tile, room }: { cab: string; top: string; tile: (typeof TILES)[number]; room: number }) {
  const id = useId();
  const [tw, th] = tile.shape === "brick" ? [52, 44] : tile.shape === "stack" ? [18, 62] : [34, 34];
  return (
    <svg viewBox="0 0 1200 600" className={s.drawing} role="img" aria-label="Drawing of the kitchen with your choices">
      <defs>
        <pattern id={id} width={tw} height={th} patternUnits="userSpaceOnUse" x="0" y="236">
          <rect width={tw} height={th} fill={tile.color} />
          {tile.shape === "brick" && <path d={`M0 0H52M0 22H52M0 0V22M26 22V44`} stroke="#8c7a63" strokeOpacity=".6" strokeWidth="1.6" fill="none" />}
          {tile.shape === "stack" && <path d="M0 0V62M0 0H18" stroke="#fff" strokeOpacity=".75" strokeWidth="2" />}
          {tile.shape === "square" && <><path d="M0 0H34M0 0V34" stroke="#f6d9c6" strokeWidth="3" /><rect x="6" y="6" width="22" height="22" fill="#fff" fillOpacity=".08" /></>}
        </pattern>
      </defs>
      <rect width="1200" height="520" fill="#f6e3dc" />
      <rect y="518" width="1200" height="82" fill="#b98f6a" />
      <path d="M0 518H1200M0 545H1200M0 572H1200M140 518V545M420 518V545M760 518V545M1060 518V545M260 545V572M600 545V572M930 545V572M90 572V600M480 572V600M820 572V600" stroke="#8a6545" strokeWidth="1.6" />
      <rect x="230" y="236" width="730" height="106" fill={`url(#${id})`} />
      {/* window */}
      <rect x="470" y="60" width="200" height="176" fill="#cfe3ea" stroke="#fffaf6" strokeWidth="12" />
      <path d="M476 196C520 160 560 210 600 178S650 190 664 176V230H476Z" fill="#7d9b72" />
      <path d="M570 60V236M470 140H670" stroke="#fffaf6" strokeWidth="7" />
      <rect x="456" y="236" width="228" height="11" fill="#fffaf6" />
      {/* uppers */}
      <Door x={230} y={52} w={112} h={184} fill={cab} knob="r" /><Door x={342} y={52} w={112} h={184} fill={cab} knob="l" />
      <path d="M708 52H852L828 150V206H732V150Z" fill="#fffaf6" stroke="#2b1a17" strokeOpacity=".5" strokeWidth="2" /><path d="M732 206H828V216H732Z" fill="#b98b3e" />
      <Door x={864} y={52} w={96} h={184} fill={cab} knob="l" />
      {/* tap and sink */}
      <path d="M570 342V292C570 268 604 268 604 292V300" fill="none" stroke="#b98b3e" strokeWidth="8" strokeLinecap="round" />
      <path d="M546 340H594" stroke="#b98b3e" strokeWidth="7" />
      {/* things on the counter */}
      <path d="M268 342V308H298V342Z" fill="#8d3b2a" /><path d="M283 308C274 280 262 276 256 262M283 308C283 276 290 270 288 250M283 308C292 284 306 282 312 268" stroke="#4f7a4b" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M882 342C882 318 922 318 922 342Z" fill="#fffaf6" stroke="#2b1a17" strokeOpacity=".4" strokeWidth="1.5" />
      {/* lowers */}
      <Door x={230} y={360} w={108} h={150} fill={cab} knob="t" /><Door x={338} y={360} w={132} h={150} fill={cab} knob="t" />
      <Door x={470} y={360} w={100} h={150} fill={cab} knob="r" /><Door x={570} y={360} w={100} h={150} fill={cab} knob="l" />
      <Door x={870} y={360} w={90} h={150} fill={cab} knob="t" />
      <rect x="670" y="346" width="200" height="166" fill="#23211f" /><rect x="692" y="400" width="156" height="84" fill="#0d0c0b" stroke="#5a5550" strokeWidth="2" />
      <path d="M692 388H848" stroke="#b98b3e" strokeWidth="6" />{[700, 735, 770, 805, 840].map((x) => <circle key={x} cx={x} cy="368" r="6.5" fill="#d8cfc6" />)}
      <path d="M690 342H760M780 342H850" stroke="#0d0c0b" strokeWidth="7" />
      <rect x="222" y="342" width="448" height="20" style={{ fill: top }} className={s.paint} stroke="#2b1a17" strokeOpacity=".5" strokeWidth="1.5" />
      <rect x="870" y="342" width="98" height="20" style={{ fill: top }} className={s.paint} stroke="#2b1a17" strokeOpacity=".5" strokeWidth="1.5" />
      <rect x="230" y="510" width="730" height="10" fill="#2b1a17" />
      {/* pantry or fridge side */}
      {room >= 1 ? (
        <><Door x={968} y={52} w={94} h={230} fill={cab} knob="r" /><Door x={1062} y={52} w={94} h={230} fill={cab} knob="l" /><Door x={968} y={282} w={94} h={228} fill={cab} knob="r" /><Door x={1062} y={282} w={94} h={228} fill={cab} knob="l" /><rect x="968" y="510" width="188" height="10" fill="#2b1a17" /></>
      ) : (
        <><path d="M1040 520L1056 372H1112L1128 520" fill="none" stroke="#8a6545" strokeWidth="9" /><rect x="1036" y="364" width="96" height="13" fill="#8a6545" /></>
      )}
      {/* doorway on the left */}
      <path d="M44 520V120H176V520Z" fill="#e2c3b7" stroke="#fffaf6" strokeWidth="13" /><circle cx="158" cy="330" r="6" fill="#b98b3e" />
      <path d="M66 146H154V300H66ZM66 330H154V498H66Z" fill="none" stroke="#fffaf6" strokeWidth="4" />
      {room === 2 && (
        <g>
          {[430, 560, 690].map((x) => <path key={x} d={`M${x} 0V112M${x - 30} 146C${x - 30} 100 ${x + 30} 100 ${x + 30} 146Z`} stroke="#2b1a17" strokeWidth="3" fill="#b98b3e" />)}
          <rect x="356" y="446" width="412" height="124" style={{ fill: cab }} className={s.paint} stroke="#2b1a17" strokeOpacity=".6" strokeWidth="2" />
          {[370, 505, 640].map((x) => <rect key={x} x={x} y="470" width="114" height="86" fill="#000" fillOpacity=".08" stroke="#000" strokeOpacity=".22" strokeWidth="1.5" />)}
          <rect x="330" y="426" width="464" height="24" style={{ fill: top }} className={s.paint} stroke="#2b1a17" strokeOpacity=".5" strokeWidth="1.5" />
          <path d="M520 426C520 398 610 398 610 426Z" fill="#fffaf6" stroke="#2b1a17" strokeOpacity=".4" strokeWidth="1.5" /><circle cx="548" cy="402" r="11" fill="#d9a13a" /><circle cx="570" cy="398" r="11" fill="#c4622d" /><circle cx="588" cy="404" r="10" fill="#d9a13a" />
        </g>
      )}
    </svg>
  );
}

function Swatches({ legend, items, value, onPick }: { legend: string; items: Choice[]; value: number; onPick: (i: number) => void }) {
  const group = useId();
  return (
    <fieldset className={s.group}>
      <legend>{legend}</legend>
      <div className={s.swatches}>
        {items.map((c, i) => (
          <label key={c.label} title={c.label}>
            <input type="radio" name={group} checked={value === i} onChange={() => onPick(i)} />
            <span className={s.swatch} style={{ background: c.color }} />
            <span className={s.srOnly}>{c.label}</span>
          </label>
        ))}
      </div>
      <p className={s.chosen}>{items[value].label}</p>
    </fieldset>
  );
}

export default function Renovation({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const [cab, setCab] = useState(0);
  const [top, setTop] = useState(1);
  const [tile, setTile] = useState(2);
  const [room, setRoom] = useState(1);
  const [sent, setSent] = useState(false);
  const roomGroup = useId();

  const scale = [0.8, 1.15, 1.5][room];
  const total = ROOMS[room].base + (CABINETS[cab].cost + COUNTERS[top].cost) * scale + TILES[tile].cost;
  const low = Math.round((total * 0.92) / 500) * 500;
  const high = Math.round((total * 1.18) / 500) * 500;

  return (
    <div ref={root} className={`${s.root} ${font.className}`}>
      <div className={s.page}>
        <header className={s.top}>
          <p className={s.name}>{name}</p>
          <nav className={s.nav} aria-label={`${name} sections`}>
            <button onClick={() => jump("included")}>Included</button>
            <button onClick={() => jump("weeks")}>Schedule</button>
          </nav>
        </header>
        <Head full={full} level={1} className={s.h1}>Put your kitchen together. See what it costs.</Head>

        <Kitchen cab={CABINETS[cab].color} top={COUNTERS[top].color} tile={TILES[tile]} room={room} />

        <div className={s.board}>
          <div className={s.controls}>
            <Swatches legend="Cabinets" items={CABINETS} value={cab} onPick={setCab} />
            <Swatches legend="Counter" items={COUNTERS} value={top} onPick={setTop} />
            <Swatches legend="Wall tile" items={TILES} value={tile} onPick={setTile} />
            <fieldset className={s.group}>
              <legend>Layout</legend>
              <div className={s.rooms}>
                {ROOMS.map((r, i) => (
                  <label key={r.label}><input type="radio" name={roomGroup} checked={room === i} onChange={() => setRoom(i)} /><span>{r.label}</span></label>
                ))}
              </div>
            </fieldset>
          </div>
          <div className={s.price} aria-live="polite">
            <p>This kitchen, installed</p>
            <p className={s.range}>{money(low)} <span>to</span> {money(high)}</p>
            {sent
              ? <p className={s.note}>The renovator would now have your drawing and this range. This is a demo, so nothing was sent.</p>
              : <Reach className={s.solid} button={`Send this kitchen to ${name.length > 22 ? "us" : name}`} onSend={() => setSent(true)} />}
          </div>
        </div>

        <section className={s.included} data-sec="included">
          <Head full={full} level={2} className={s.h2}>What the number covers</Head>
          <ul>
            {["Drawings and the city permit", "Demolition and the bin", "Plumbing and electrical, inspected", "Cabinets, counter and tile as chosen", "Paint, trim and a final walk through", "Daily cleaning while you live there"].map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className={s.not}>Appliances and moving walls are quoted separately. Old houses hide things, so we open one wall before the price is final.</p>
        </section>

        <section className={s.weeks} data-sec="weeks">
          <Head full={full} level={2} className={s.h2}>Thirteen weeks, start to finish</Head>
          <ol>
            {WEEKS.map((w) => (
              <li key={w.t}>
                <span>{w.t}</span>
                <span className={s.track}><span style={{ left: `${((w.from - 1) / 13) * 100}%`, width: `${((w.to - w.from + 1) / 13) * 100}%` }} /></span>
                <span className={s.when}>{w.from === w.to ? `Week ${w.from}` : `Weeks ${w.from} to ${w.to}`}</span>
              </li>
            ))}
          </ol>
        </section>
        <footer className={s.foot}><p>{name}. Kitchens and bathrooms in older homes.</p><p>Prices on this page are sample figures.</p></footer>
      </div>
    </div>
  );
}
