import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: 64, height: 64, borderRadius: 16, background: "#514aff", alignItems: "center", justifyContent: "center", gap: 4 }}>
        <div style={{ width: 6, height: 24, borderRadius: 3, transform: "skewX(18deg)", background: "#ffffff" }} />
        <div style={{ width: 6, height: 24, borderRadius: 3, transform: "skewX(-18deg)", background: "#ffffff" }} />
        <div style={{ width: 6, height: 24, borderRadius: 3, transform: "skewX(-18deg)", background: "#c4c4ff" }} />
      </div>
    ),
    size,
  );
}
