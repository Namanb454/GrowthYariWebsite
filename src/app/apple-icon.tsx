import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon, made from the same drawing as the browser tab icon. */
export default async function AppleIcon() {
  const logo = await readFile(join(process.cwd(), "src/app/icon.svg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
        <img src={`data:image/svg+xml;base64,${logo}`} width={148} height={148} alt="" />
      </div>
    ),
    size,
  );
}
