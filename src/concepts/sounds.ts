// Car noises, made on the spot with the Web Audio API. No recordings to download.
export type Noise = "squeal" | "grind" | "hum" | "click" | "knock" | "rattle";

const LAST = 2.6; // seconds

export function playNoise(kind: Noise, ctx: AudioContext): { scope: AnalyserNode; stop: () => void; seconds: number } {
  const t = ctx.currentTime + 0.02, out = ctx.createGain(), scope = ctx.createAnalyser(), nodes: AudioScheduledSourceNode[] = [];
  scope.fftSize = 1024;
  out.connect(scope); scope.connect(ctx.destination);
  out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(0.5, t + 0.08);
  out.gain.setValueAtTime(0.5, t + LAST - 0.3); out.gain.linearRampToValueAtTime(0, t + LAST);

  const gain = (v: number, to: AudioNode = out) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
  const tone = (type: OscillatorType, hz: number, to: AudioNode) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = hz; o.connect(to); o.start(t); o.stop(t + LAST); nodes.push(o); return o; };
  const wobble = (hz: number, depth: number, param: AudioParam, type: OscillatorType = "sine") => tone(type, hz, (() => { const g = ctx.createGain(); g.gain.value = depth; g.connect(param as unknown as AudioParam); return g; })());
  const hiss = (to: AudioNode) => {
    const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = ctx.createBufferSource(); n.buffer = b; n.loop = true; n.connect(to); n.start(t); n.stop(t + LAST); nodes.push(n);
  };
  const filter = (type: BiquadFilterType, hz: number, q: number, to: AudioNode) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = hz; f.Q.value = q; f.connect(to); return f; };
  const hits = (every: number, length: number, level: number, g: GainNode) => { g.gain.value = 0; for (let x = t; x < t + LAST - 0.2; x += every) { g.gain.setValueAtTime(level, x); g.gain.exponentialRampToValueAtTime(0.001, x + length); } };

  if (kind === "squeal") { const g = gain(0.16); const a = tone("triangle", 2850, g); wobble(6, 70, a.frequency); wobble(5, 0.06, g.gain); tone("sine", 4270, gain(0.05)); }
  if (kind === "grind") { const g = gain(0.55); hiss(filter("bandpass", 620, 1.1, g)); wobble(11, 0.35, g.gain, "sawtooth"); hiss(filter("lowpass", 180, 0.8, gain(0.6))); }
  if (kind === "hum") { const g = gain(0.34); const a = tone("sawtooth", 92, filter("lowpass", 420, 1.5, g)); a.frequency.linearRampToValueAtTime(138, t + LAST); wobble(3.4, 0.13, g.gain); }
  if (kind === "click") { const g = gain(0); hits(0.17, 0.03, 1.5, g); hiss(filter("bandpass", 2600, 3.5, g)); }
  if (kind === "knock") { const g = gain(0); hits(0.125, 0.09, 1.5, g); tone("sine", 165, g); hiss(filter("bandpass", 480, 4, g)); }
  if (kind === "rattle") { const g = gain(0); hits(0.052, 0.035, 0.75, g); hiss(filter("bandpass", 3600, 5, g)); tone("square", 910, filter("bandpass", 1900, 4, g)); }

  return { scope, seconds: LAST, stop: () => { nodes.forEach((n) => { try { n.stop(); } catch { /* already stopped */ } }); out.disconnect(); scope.disconnect(); } };
}
