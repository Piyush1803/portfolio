/**
 * The face of a CCS2 charging inlet: seven Type 2 pins above two DC pins.
 * Pins light in handshake order (earth, proximity, pilot, phases, then DC).
 */
const pins = [
  { x: 180, y: 158, r: 19, order: 0 },
  { x: 212, y: 98, r: 11, order: 1 },
  { x: 148, y: 98, r: 11, order: 2 },
  { x: 118, y: 150, r: 19, order: 3 },
  { x: 242, y: 150, r: 19, order: 3 },
  { x: 148, y: 212, r: 19, order: 4 },
  { x: 212, y: 212, r: 19, order: 4 },
  { x: 124, y: 336, r: 32, order: 6 },
  { x: 236, y: 336, r: 32, order: 6 },
];

const housing =
  "M92 46H268A128 128 0 0 1 292 236C322 252 338 290 338 336A72 72 0 0 1 266 408H94A72 72 0 0 1 22 336C22 290 38 252 68 236A128 128 0 0 1 92 46Z";

export function Connector({
  faulted = false,
  className = "",
}: {
  faulted?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 360 415" className={className} fill="none" aria-hidden="true">
      <path d={housing} fill="var(--panel)" stroke="var(--line)" strokeWidth="14" />
      <path
        d={housing}
        className={faulted ? undefined : "shell-charge"}
        stroke={faulted ? "var(--pending)" : undefined}
        strokeWidth="4"
        pathLength="1"
        strokeDasharray={faulted ? "0.02 0.03" : "1"}
      />
      <path
        d="M112 70H248A106 106 0 1 1 112 70Z"
        fill="var(--ground)"
        stroke="var(--line)"
        strokeWidth="3"
      />
      <rect
        x="70"
        y="286"
        width="220"
        height="100"
        rx="50"
        fill="var(--ground)"
        stroke="var(--line)"
        strokeWidth="3"
      />
      {pins.map(({ x, y, r, order }) => (
        <g key={`${x}-${y}`}>
          <circle className="pin" cx={x} cy={y} r={r} />
          {!faulted && (
            <circle
              className="pin-core"
              cx={x}
              cy={y}
              r={r * 0.5}
              style={{ "--i": order } as React.CSSProperties}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
