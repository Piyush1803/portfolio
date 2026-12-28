import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "src/assets/fonts", file));

const color = {
  base: "#111816",
  line: "#27322e",
  ink: "#e3e6df",
  muted: "#8f9b94",
  accent: "#d9b98f",
};

export default async function Image() {
  const [bold, medium] = await Promise.all([
    font("SpaceGrotesk-Bold.woff"),
    font("SpaceGrotesk-Medium.woff"),
  ]);
  const [first, ...rest] = profile.name.split(" ");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: color.base,
        color: color.ink,
        fontFamily: "Grotesk",
        padding: "72px 80px",
        borderBottom: `12px solid ${color.accent}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: color.muted }}>
        <div style={{ width: 14, height: 14, borderRadius: 999, background: color.accent }} />
        {profile.availability} · {profile.openTo}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 0.95 }}>
          {first}
        </span>
        <span
          style={{
            fontSize: 150,
            fontWeight: 700,
            letterSpacing: -6,
            lineHeight: 0.95,
            color: color.accent,
          }}
        >
          {rest.join(" ")}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: `2px solid ${color.line}`,
          paddingTop: 28,
          fontSize: 30,
          fontWeight: 500,
          color: color.muted,
        }}
      >
        <span>{profile.headline}</span>
        <span style={{ color: color.ink }}>{profile.email}</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Grotesk", data: bold, weight: 700, style: "normal" },
        { name: "Grotesk", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
