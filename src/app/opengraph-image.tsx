import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "src/assets/fonts", file));

const color = {
  base: "#181c1b",
  panel: "#202624",
  line: "#3b4540",
  ink: "#edf2ec",
  muted: "#a7b3ac",
  charge: "#b4f22a",
};

const pins = [
  [180, 158, 19],
  [212, 98, 11],
  [148, 98, 11],
  [118, 150, 19],
  [242, 150, 19],
  [148, 212, 19],
  [212, 212, 19],
  [124, 336, 32],
  [236, 336, 32],
];

export default async function Image() {
  const [bold, medium, mono] = await Promise.all([
    font("SpaceGrotesk-Bold.woff"),
    font("SpaceGrotesk-Medium.woff"),
    font("JetBrainsMono-Medium.woff"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "space-between",
        background: color.base,
        color: color.ink,
        fontFamily: "Grotesk",
        padding: "64px 72px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            gap: 16,
            padding: "10px 24px",
            border: `2px solid ${color.line}`,
            borderRadius: 999,
            background: color.panel,
            fontFamily: "Mono",
            fontSize: 24,
          }}
        >
          <span style={{ color: color.muted }}>BootNotification</span>
          <span style={{ color: color.charge }}>Accepted</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {profile.name.split(" ").map((word) => (
            <span
              key={word}
              style={{ fontSize: 148, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95 }}
            >
              {word}
            </span>
          ))}
        </div>
        <span style={{ fontSize: 32, fontWeight: 500, color: color.muted }}>
          {profile.headline}
        </span>
      </div>
      <svg width="360" height="630" viewBox="0 0 360 630" fill="none" style={{ marginTop: -24 }}>
        <path d="M180 400V630" stroke={color.line} strokeWidth="20" />
        <path d="M180 400V630" stroke={color.charge} strokeWidth="4" />
        <path
          d="M92 46H268A128 128 0 0 1 292 236C322 252 338 290 338 336A72 72 0 0 1 266 408H94A72 72 0 0 1 22 336C22 290 38 252 68 236A128 128 0 0 1 92 46Z"
          fill={color.panel}
          stroke={color.charge}
          strokeWidth="5"
        />
        {pins.map(([x, y, r]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={r}
            fill={color.base}
            stroke={color.line}
            strokeWidth="4"
          />
        ))}
        {pins.map(([x, y, r]) => (
          <circle key={`${x}-${y}-core`} cx={x} cy={y} r={r / 2} fill={color.charge} />
        ))}
      </svg>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Grotesk", data: bold, weight: 700, style: "normal" },
        { name: "Grotesk", data: medium, weight: 500, style: "normal" },
        { name: "Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
