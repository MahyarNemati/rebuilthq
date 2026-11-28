import { ImageResponse } from "next/og";

export const alt = "RebuiltHQ — Multilingual law firm websites & AI search marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #FAF9F6 0%, #F5F1EB 100%)",
          color: "#16202E",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 12, background: "#16202E", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 700 }}>R</div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>RebuiltHQ</div>
          <div style={{ fontSize: 20, color: "#8E8F93", letterSpacing: 3, marginLeft: 8 }}>FOR LAW FIRMS</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 700, letterSpacing: -2 }}>Your next client is</div>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 700, letterSpacing: -2, display: "flex" }}>
            searching in&nbsp;<span style={{ color: "#A3341F" }}>Spanish.</span>
          </div>
          <div style={{ fontSize: 30, color: "#545A63", marginTop: 28 }}>
            Get found on Google, ChatGPT &amp; AI search — in your clients&apos; language.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["Español", "Português", "Tagalog", "+ more"].map((l) => (
            <div key={l} style={{ fontSize: 22, padding: "10px 22px", borderRadius: 99, border: "2px solid #E8E4DE", background: "#fff", color: "#545A63" }}>{l}</div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
