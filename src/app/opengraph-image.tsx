import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { pieces } from "@/lib/evidence";

export const alt = "GrowthYari: proof your next salesperson can sell";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const shown = [pieces[3], pieces[0], pieces[5]];
const colors = { call: "#ff8094", voice: "#b5a3e6", writing: "#f4f0f7" };

/** Link preview for WhatsApp, LinkedIn and X: the headline, and three pieces of one applicant's evidence. */
export default async function OpengraphImage() {
  const logo = (await readFile(join(process.cwd(), "src/app/icon.svg"), "utf8")).replace(/#fff(?:fff)?/g, "#150c1b").replace("#1b1024", "#ffffff");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#150c1b", padding: "54px 64px", color: "#ffffff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34, letterSpacing: -1 }}>
          <img src={`data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`} width={50} height={50} alt="" />
          GrowthYari
        </div>
        <div style={{ display: "flex", fontSize: 92, lineHeight: 1, letterSpacing: -4, maxWidth: 940 }}>Proof your next salesperson can sell.</div>
        <div style={{ display: "flex", gap: 20 }}>
          {shown.map((p) => (
            <div key={p.task} style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between", height: 212, padding: "22px 24px", borderRadius: 26, background: colors[p.kind], color: "#1b1024" }}>
              <div style={{ display: "flex", fontSize: 21 }}>{p.label}</div>
              <div style={{ display: "flex", fontSize: 26, lineHeight: 1.25, letterSpacing: -0.6 }}>{p.quote}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 20 }}>
                {p.shows}
                <div style={{ display: "flex", padding: "4px 14px", borderRadius: 30, background: "#1b1024", color: "#ffffff" }}>{p.level}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
