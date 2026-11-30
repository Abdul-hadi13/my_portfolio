import { ImageResponse } from "next/og";
import { profile } from "@/lib/site";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #07070d 0%, #161032 60%, #07303a 100%)",
          color: "#f4f4f8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#22d3ee", letterSpacing: 4, textTransform: "uppercase" }}>
          Portfolio
        </div>
        <div style={{ display: "flex", fontSize: 128, fontWeight: 700, marginTop: 24, lineHeight: 1 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 28, color: "#a78bfa" }}>{profile.title}</div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 16, color: "#a3a7b8" }}>{profile.stack}</div>
        <div style={{ display: "flex", fontSize: 24, marginTop: 56, color: "#a3a7b8" }}>{profile.location}</div>
      </div>
    ),
    { ...size },
  );
}
