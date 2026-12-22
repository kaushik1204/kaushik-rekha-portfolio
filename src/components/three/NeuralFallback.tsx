/**
 * Lightweight static SVG neural lattice fallback shown while the R3F bundle loads
 * or on low-power / reduced-motion / non-WebGL devices.
 */
export function NeuralFallback() {
  const nodes = [
    { x: 160, y: 120, r: 4 },
    { x: 260, y: 78, r: 3.5 },
    { x: 365, y: 145, r: 5 },
    { x: 255, y: 205, r: 4.5 },
    { x: 125, y: 240, r: 3 },
    { x: 425, y: 250, r: 3.5 },
    { x: 325, y: 315, r: 4 },
    { x: 210, y: 340, r: 3.5 },
    { x: 470, y: 140, r: 3 },
    { x: 480, y: 335, r: 4 },
  ];

  const edges: [number, number][] = [
    [0, 1], [1, 2], [0, 3], [1, 3], [2, 3], [0, 4], [3, 4],
    [2, 5], [3, 6], [5, 6], [4, 7], [6, 7], [2, 8], [5, 8], [5, 9], [6, 9],
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 flex w-full items-center justify-end overflow-hidden opacity-45 md:w-[58%] md:opacity-65"
    >
      <svg
        viewBox="0 0 560 440"
        className="h-auto w-[92%] max-w-[620px] translate-x-10"
        fill="none"
      >
        {edges.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="var(--accent)"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
        ))}
        {nodes.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r={n.r * 2.8} fill="var(--accent)" fillOpacity="0.08" />
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={i % 3 === 0 ? 'var(--accent-2)' : 'var(--accent)'}
              fillOpacity="0.85"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
