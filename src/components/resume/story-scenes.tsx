import type { StoryScene } from "@/content/profile";

/**
 * One drawing per chapter. The accent line enters and leaves every drawing at
 * y = 130, so side by side they read as a single line. `--d` runs from 0 to 1
 * as a chapter is drawn; `--at` is the point where a detail starts to appear.
 */

const at = (value: number) => ({ "--at": value }) as React.CSSProperties;

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 480 260" className="block w-full" aria-hidden="true">
      {children}
    </svg>
  );
}

const Line = ({ d }: { d: string }) => <path className="story-line" pathLength={1} d={d} />;

const Branch = ({ d, from }: { d: string; from: number }) => (
  <path className="story-branch" pathLength={1} d={d} style={at(from)} />
);

/** A tangle that straightens out. */
function Tangle() {
  return (
    <Frame>
      <circle cx="36" cy="130" r="5" className="fill-accent" />
      <Line d="M36 130C60 20 190 20 176 120S60 236 76 136 206 34 214 122 116 226 132 140 246 66 252 130 184 196 196 140 280 92 298 122 326 130 356 130H480" />
    </Frame>
  );
}

/** A signal with one spike that doesn't belong. */
function Signal() {
  return (
    <Frame>
      <path d="M0 78H480" className="story-mark story-guide" style={at(0.3)} />
      <Line d="M0 130H40L50 118 60 140 72 122 84 136 96 126 110 142 122 116 134 134 148 124 160 138 174 120 186 136 198 126 212 140 226 122 238 134 250 128 266 36 282 176 292 124 304 136 318 120 330 138 344 126 356 134 370 122 382 136 394 126 406 130H480" />
      <circle cx="266" cy="38" r="17" className="story-mark story-ring" style={at(0.62)} />
    </Frame>
  );
}

const nodes = [
  { x: 112, y: 48 },
  { x: 368, y: 48 },
  { x: 112, y: 212 },
  { x: 368, y: 212 },
];

/** One hub talking to the systems around it. */
function Network() {
  return (
    <Frame>
      {nodes.map(({ x, y }) => (
        <Branch key={`${x}-${y}`} from={0.42} d={`M240 130C${x} 130 240 ${y} ${x} ${y}`} />
      ))}
      <Line d="M0 130H480" />
      <circle cx="240" cy="130" r="15" className="story-mark story-node" style={at(0.35)} />
      <circle cx="240" cy="130" r="5" className="story-mark fill-accent" style={at(0.35)} />
      {nodes.map(({ x, y }) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="8" className="story-mark story-node" style={at(0.72)} />
      ))}
    </Frame>
  );
}

/** Looks random, but gives the same number for the same seed on every build. */
const scatter = (seed: number, size: number) => {
  const wave = Math.sin(seed * 127.1) * 43758.5453;
  return Math.round(12 + (wave - Math.floor(wave)) * (size - 24));
};

/** Scattered at first, then in rows. */
const records = Array.from({ length: 65 }, (_, index) => {
  const x = 168 + (index % 13) * 20;
  const y = 90 + Math.floor(index / 13) * 20;
  return {
    x,
    y,
    dx: scatter(index + 1, 480) - x,
    dy: scatter(index + 101, 260) - y,
  };
});

/** Loose records settling into a table. */
function Records() {
  return (
    <Frame>
      <Line d="M0 130H480" />
      {records.map(({ x, y, dx, dy }) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="3.5"
          className="story-record"
          style={{ "--x": dx, "--y": dy } as React.CSSProperties}
        />
      ))}
    </Frame>
  );
}

/** Branches going back into the main line, with one still open. */
function Merges() {
  return (
    <Frame>
      <Branch from={0.2} d="M56 130C88 130 84 62 116 62H176C208 62 204 130 236 130" />
      <Branch from={0.4} d="M156 130C188 130 184 198 216 198H276C308 198 304 130 336 130" />
      <Branch from={0.6} d="M276 130C308 130 304 62 336 62H384" />
      <Line d="M0 130H432" />
      <circle cx="146" cy="62" r="5" className="story-mark fill-foreground" style={at(0.36)} />
      <circle cx="246" cy="198" r="5" className="story-mark fill-foreground" style={at(0.56)} />
      <circle cx="236" cy="130" r="6" className="story-mark fill-accent" style={at(0.52)} />
      <circle cx="336" cy="130" r="6" className="story-mark fill-accent" style={at(0.74)} />
      <circle cx="390" cy="62" r="6" className="story-mark story-node" style={at(0.8)} />
      <circle cx="438" cy="130" r="6" className="story-mark fill-accent" style={at(0.82)} />
      <circle cx="438" cy="130" r="14" className="story-mark story-ring" style={at(0.82)} />
    </Frame>
  );
}

export const scenes: Record<StoryScene, () => React.ReactNode> = {
  tangle: Tangle,
  signal: Signal,
  network: Network,
  records: Records,
  merges: Merges,
};
