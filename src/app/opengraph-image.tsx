import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "GrowthYari: hire salespeople who can sell, not just interview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Link preview for WhatsApp, LinkedIn and X. Uses public/art/og.png as the painted background once it
 * exists (see image-and-video-prompts.md); until then, a sky-to-mustard wash.
 */
export default async function OpengraphImage() {
  let bg: string | null = null;
  try {
    const file = await readFile(join(process.cwd(), "public/art/og.png"));
    bg = `data:image/png;base64,${file.toString("base64")}`;
  } catch {
    bg = null;
  }
  const logo = await readFile(join(process.cwd(), "src/app/icon.svg"), "utf8");
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(180deg, #a9c4dc 0%, #dfe6ea 40%, #f6dcc0 66%, #e3c443 67%, #c9a93a 100%)",
          fontFamily: "sans-serif",
        }}
      >
        {bg && <img src={bg} width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover" }} alt="" />}
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src={logoSrc} width={52} height={52} alt="" />
            <span style={{ fontSize: 34, fontWeight: 600, color: "#111114", letterSpacing: -1.2 }}>GrowthYari</span>
          </div>
          <div style={{ marginTop: 56, fontSize: 70, lineHeight: 1.04, fontWeight: 600, color: "#111114", letterSpacing: -3 }}>
            Hire salespeople who can sell, not just interview.
          </div>
          <div style={{ marginTop: 26, fontSize: 27, color: "#45454d", lineHeight: 1.35 }}>
            Live AI customer calls in English, Hindi and Hinglish.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
