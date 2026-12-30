// A city skyline at dusk, drawn in SVG (monotone with gold window light).
// Deterministic, so server and client render the same picture.

function rand(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

const BUILDINGS: [number, number, number][] = [
  // x, width, height (viewBox 400 x 300, ground at 300)
  [0, 46, 150], [40, 38, 205], [74, 52, 120], [120, 34, 240], [150, 58, 175],
  [204, 40, 262], [240, 50, 190], [286, 36, 225], [318, 48, 140], [360, 40, 200],
];

export default function Skyline({ id = "sky" }: { id?: string }) {
  const r = rand(7);
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="w-full h-full block" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A3631" />
          <stop offset="0.55" stopColor="#1F1D1B" />
          <stop offset="1" stopColor="#121212" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.72" cy="0.18" r="0.5">
          <stop offset="0" stopColor="#CBA463" stopOpacity="0.35" />
          <stop offset="1" stopColor="#CBA463" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-bldg`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2A2A2A" />
          <stop offset="1" stopColor="#1A1A1A" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-sky)`} />
      <rect width="400" height="300" fill={`url(#${id}-glow)`} />
      <circle cx="290" cy="56" r="13" fill="#E9D8B4" opacity="0.85" />
      {/* far skyline */}
      <path d="M0 210 L20 210 L20 180 L44 180 L44 200 L70 200 L70 168 L96 168 L96 196 L130 196 L130 160 L150 160 L150 190 L190 190 L190 172 L230 172 L230 150 L250 150 L250 186 L300 186 L300 166 L332 166 L332 192 L370 192 L370 176 L400 176 L400 300 L0 300 Z" fill="#242322" opacity="0.8" />
      {BUILDINGS.map(([x, w, h], i) => {
        const top = 300 - h;
        const lights: JSX.Element[] = [];
        for (let yy = top + 12; yy < 292; yy += 11) {
          for (let xx = x + 6; xx < x + w - 6; xx += 9) {
            if (r() > 0.72) lights.push(<rect key={`${xx}-${yy}`} x={xx} y={yy} width="4" height="5" fill="#CBA463" opacity={0.45 + r() * 0.5} />);
          }
        }
        return (
          <g key={i}>
            <rect x={x} y={top} width={w} height={h} fill={`url(#${id}-bldg)`} />
            {i === 5 && <rect x={x + w / 2 - 1} y={top - 26} width="2" height="26" fill="#2A2A2A" />}
            {lights}
          </g>
        );
      })}
      <rect y="290" width="400" height="10" fill="#0E0E0E" />
    </svg>
  );
}
