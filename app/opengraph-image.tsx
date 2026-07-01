import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";

export const alt = `${brand.name} — ${brand.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#24305e",
          padding: "80px",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#ffffff",
            marginBottom: 24,
            letterSpacing: "-0.02em",
          }}
        >
          {brand.name}
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#00b38a",
            marginBottom: 32,
            fontWeight: 600,
          }}
        >
          {brand.descriptor}
        </div>
        <div
          style={{
            fontSize: 26,
            color: "rgba(255,255,255,0.9)",
            lineHeight: 1.4,
            maxWidth: 900,
          }}
        >
          {brand.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
