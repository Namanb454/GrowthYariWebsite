import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "GrowthYari: hire salespeople who can sell, not just interview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview for WhatsApp, LinkedIn and X, in the style of the homepage hero. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "src/app/icon.svg"), "utf8");
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#07090a", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px", width: 1000 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src={logoSrc} width={52} height={52} alt="" />
            <span style={{ fontSize: 34, fontWeight: 600, color: "#ffffff", letterSpacing: -1.2 }}>GrowthYari</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 60, fontSize: 72, lineHeight: 1.04, fontWeight: 600, color: "#ffffff", letterSpacing: -3 }}>
            Screen 500 sales applicants&nbsp;<span style={{ color: "#7ff0c6" }}>without</span>&nbsp;500 phone calls.
          </div>
          <div style={{ marginTop: 28, fontSize: 27, color: "rgba(255,255,255,0.6)", lineHeight: 1.35 }}>
            Voice AI interviews in English, Hindi and Hinglish, scored against your rubric.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
