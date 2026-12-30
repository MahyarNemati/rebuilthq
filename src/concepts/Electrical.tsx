"use client";

import { Big_Shoulders } from "next/font/google";
import { useState } from "react";
import { Head, useJump, type ConceptProps } from "./shared";
import s from "./Electrical.module.css";

const font = Big_Shoulders({ subsets: ["latin"], display: "swap", preload: false });

const CIRCUITS = [
  { key: "lights", label: "Lights", amps: 8 },
  { key: "kitchen", label: "Kitchen range", amps: 28 },
  { key: "heater", label: "Water heater", amps: 18 },
  { key: "ac", label: "Air conditioning", amps: 22 },
  { key: "dryer", label: "Dryer", amps: 20 },
  { key: "tub", label: "Hot tub", amps: 32 },
  { key: "car", label: "Car charger", amps: 38 },
  { key: "porch", label: "Porch and yard", amps: 4 },
];

function NightHouse({ on }: { on: Set<string> }) {
  const lit = (k: string, color = "#ffcf5a") => ({ fill: on.has(k) ? color : "#241f52", className: s.fade });
  const glow = (k: string) => `${s.fade} ${on.has(k) ? "" : s.off}`;
  return (
    <svg viewBox="0 0 1000 620" className={s.scene} role="img" aria-label="A house at night. Lights come on as you switch circuits on.">
      <rect width="1000" height="620" fill="#1a1646" />
      <path d="M842 60A54 54 0 0 1 842 168Z" fill="#f7efcf" /><path d="M842 60A54 54 0 0 0 842 168Z" fill="#2b2565" />
      {[[70, 70], [160, 130], [250, 48], [360, 96], [620, 40], [700, 120], [930, 210], [44, 220], [960, 60], [560, 88]].map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r="2.4" fill="#cfc8ff" />)}
      <path d="M0 500C120 462 220 486 330 470S640 452 760 476S930 470 1000 452V620H0Z" fill="#100d30" />
      {/* light spill on the ground */}
      <path d="M250 520L190 600H520L440 520Z" fill="#ffcf5a" fillOpacity=".16" className={glow("lights")} />
      <path d="M500 520L470 610H640L590 520Z" fill="#ffcf5a" fillOpacity=".3" className={glow("porch")} />
      {/* house */}
      <path d="M206 270L420 130L634 270Z" fill="#3a3380" /><path d="M520 150H556V214L520 190Z" fill="#3a3380" />
      <rect x="228" y="268" width="384" height="252" fill="#2f2970" />
      <path d="M612 520V356H846V520Z" fill="#292361" /><path d="M596 360L728 304L862 360Z" fill="#3a3380" />
      <path d="M228 392H612" stroke="#3f388c" strokeWidth="5" />
      {/* bedroom windows: lights */}
      <g {...lit("lights")}><rect x="262" y="300" width="62" height="68" /><rect x="346" y="300" width="62" height="68" /><path d="M396 232A24 24 0 0 1 444 232V250H396Z" /></g>
      <path d="M293 300V368M377 300V368M262 334H324M346 334H408" stroke="#2f2970" strokeWidth="5" />
      {/* bathroom window: water heater, with steam */}
      <rect x="500" y="300" width="68" height="68" {...lit("heater", "#ff9b6a")} />
      <path d="M516 356C508 344 524 338 516 324M534 356C526 344 542 338 534 324M552 356C544 344 560 338 552 324" stroke="#fff" strokeOpacity=".75" strokeWidth="4" fill="none" strokeLinecap="round" className={glow("heater")} />
      {/* kitchen */}
      <rect x="262" y="420" width="164" height="74" {...lit("kitchen", "#ffb52e")} />
      <g className={glow("kitchen")} fill="#7d3d00"><path d="M286 494V462H330V494ZM348 494V468H410V494Z" /><path d="M292 462V450H324V462Z" /><path d="M262 446H426V440H262Z" fillOpacity=".5" /></g>
      {/* door and porch lamp */}
      <rect x="500" y="418" width="66" height="102" fill="#1a1646" /><circle cx="554" cy="472" r="4" fill="#ffcf5a" />
      <circle cx="584" cy="436" r="42" fill="#ffcf5a" fillOpacity=".22" className={glow("porch")} /><rect x="577" y="424" width="14" height="24" {...lit("porch")} />
      {[660, 720, 780, 840, 900].map((x) => <g key={x}><path d={`M${x} 604V590`} stroke="#4a43a0" strokeWidth="4" /><circle cx={x} cy="586" r="6" {...lit("porch")} /></g>)}
      {/* garage: car on the charger */}
      <rect x="640" y="396" width="180" height="124" fill="#0c0a26" />
      <path d="M660 494V466L682 462L702 436H760L784 462L800 468V494Z" fill={on.has("car") ? "#57e0c0" : "#3d3690"} className={s.fade} />
      <path d="M708 442H730V460H692ZM737 442H757L773 460H737Z" fill="#0c0a26" /><circle cx="688" cy="496" r="15" fill="#0c0a26" stroke="#8d86d8" strokeWidth="5" /><circle cx="772" cy="496" r="15" fill="#0c0a26" stroke="#8d86d8" strokeWidth="5" />
      <rect x="646" y="412" width="20" height="30" fill="#4a43a0" /><circle cx="656" cy="421" r="4.5" fill={on.has("car") ? "#57e0c0" : "#1a1646"} className={s.fade} />
      <path d="M656 442C656 470 646 474 662 480" stroke={on.has("car") ? "#57e0c0" : "#4a43a0"} strokeWidth="4" fill="none" className={s.fade} />
      {/* air conditioner */}
      <rect x="872" y="452" width="82" height="66" fill="#4a43a0" /><circle cx="913" cy="485" r="26" fill="#1a1646" />
      <g className={on.has("ac") ? s.spin : undefined} style={{ transformOrigin: "913px 485px" }}><path d="M913 485L913 462A23 23 0 0 1 930 470ZM913 485L936 485A23 23 0 0 1 928 502ZM913 485L913 508A23 23 0 0 1 896 500ZM913 485L890 485A23 23 0 0 1 898 468Z" fill={on.has("ac") ? "#9fd9ff" : "#4a43a0"} /></g>
      {/* basement: dryer */}
      <rect x="446" y="502" width="40" height="18" {...lit("dryer", "#ff7aa8")} />
      {/* hot tub */}
      <path d="M44 520H176L166 566H54Z" fill="#4a3b78" /><ellipse cx="110" cy="520" rx="66" ry="12" {...lit("tub", "#5fd4ff")} />
      <path d="M76 500C66 482 86 474 76 454M108 498C98 480 118 470 108 448M140 500C130 482 150 474 140 454" stroke="#d9f5ff" strokeOpacity=".8" strokeWidth="5" fill="none" strokeLinecap="round" className={glow("tub")} />
    </svg>
  );
}

export default function Electrical({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const [on, setOn] = useState(() => new Set(["lights", "kitchen", "heater", "porch"]));
  const [size, setSize] = useState<100 | 200>(100);
  const [sent, setSent] = useState(false);
  const load = CIRCUITS.reduce((n, c) => n + (on.has(c.key) ? c.amps : 0), 0);
  const over = load > size;
  const toggle = (k: string) => setOn((prev) => { const next = new Set(prev); if (!next.delete(k)) next.add(k); return next; });

  return (
    <div ref={root} className={`${s.root} ${font.className}`}>
      <div className={s.page}>
        <header className={s.top}>
          <p className={s.name}>{name}</p>
          <button className={s.call} onClick={() => jump("visit")}>Book a visit</button>
        </header>
        <Head full={full} level={1} className={s.h1}>What can your house run at once?</Head>
        <div className={s.stage}>
          <NightHouse on={on} />
          <div className={s.panel}>
            <div className={s.panelHead}>
              <Head full={full} level={2} className={s.h3}>Your panel</Head>
              <div className={s.sizes} role="group" aria-label="Panel size">
                {([100, 200] as const).map((a) => <button key={a} aria-pressed={size === a} onClick={() => setSize(a)}>{a} amps</button>)}
              </div>
            </div>
            <div className={s.breakers}>
              {CIRCUITS.map((c) => (
                <button key={c.key} role="switch" aria-checked={on.has(c.key)} className={s.breaker} onClick={() => toggle(c.key)}>
                  <span>{c.label}</span><span className={s.lever} aria-hidden="true" />
                </button>
              ))}
            </div>
            <div className={`${s.meter} ${over ? s.over : ""}`}>
              <p className={s.amps} aria-live="polite"><strong>{load}</strong> of {size} amps</p>
              <div className={s.bar} aria-hidden="true"><span style={{ width: `${Math.min(100, (load / 200) * 100)}%` }} /><i style={{ left: `${size / 2}%` }} /></div>
              <p className={s.verdict}>
                {over ? <>Too much for this panel. The main breaker would trip and the house would go dark.</>
                  : load > size * 0.8 ? <>Close to the limit. One more big appliance and it trips.</>
                  : size === 200 ? <>Plenty of room, even with the car plugged in.</> : <>Fine for now. Try the hot tub and the car charger.</>}
              </p>
              {over && size === 100 && <button className={s.solid} onClick={() => setSize(200)}>See it with 200 amps</button>}
            </div>
          </div>
        </div>

        <section className={s.explain}>
          <Head full={full} level={2} className={s.h2}>What a panel upgrade really involves</Head>
          <ol>
            <li><strong>We measure.</strong> A proper load calculation at your house. Sometimes the answer is that you don&apos;t need one.</li>
            <li><strong>We file the permit.</strong> And book the utility to cut the power for the day.</li>
            <li><strong>One day without power.</strong> Off around eight, back on by supper. Your fridge will be fine if it stays shut.</li>
            <li><strong>The inspector signs it off.</strong> You get the certificate for your insurer.</li>
          </ol>
        </section>
        <section className={s.visit} data-sec="visit">
          <Head full={full} level={2} className={s.h2}>Bring us the number: {load} amps.</Head>
          {sent ? <p role="status">The electrician would now see which circuits you switched on. This is a concept project, so nothing was sent.</p>
            : <button className={s.dark} onClick={() => setSent(true)}>Book a load check</button>}
        </section>
        <footer className={s.foot}><p>{name}. Panels, chargers and older homes.</p><p>This is an estimate to help you ask the right question, not a code calculation.</p></footer>
      </div>
    </div>
  );
}
