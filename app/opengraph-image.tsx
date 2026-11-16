import { ImageResponse } from "next/og";

export const alt = "Pitchify — Discover startup ideas and the founders building them";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ee2b69", padding: "48px 64px", color: "white", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 38, fontWeight: 700 }}>Pitchify.</span><span style={{ fontSize: 18, letterSpacing: 4 }}>IDEAS WORTH BUILDING</span></div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 50, padding: "28px 36px", background: "#080808", fontSize: 74, fontWeight: 700, lineHeight: 1.12 }}><span>SMALL BEGINNINGS.</span><span>BIG POSSIBILITIES.</span></div>
      <div style={{ marginTop: 30, fontSize: 26 }}>Discover startup ideas. Share your pitch. Find your people.</div>
      <div style={{ display: "flex", gap: 14, marginTop: 34 }}><span style={{ background: "#fbe843", color: "#080808", padding: "10px 20px", borderRadius: 24, fontSize: 19 }}>Startup pitches</span><span style={{ background: "#ffe8f0", color: "#080808", padding: "10px 20px", borderRadius: 24, fontSize: 19 }}>Fearless founders</span><span style={{ background: "#ffffff", color: "#080808", padding: "10px 20px", borderRadius: 24, fontSize: 19 }}>Fresh ideas</span></div>
    </div>, size,
  );
}
