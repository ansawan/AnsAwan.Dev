import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card design used by every route's opengraph-image. */
export function renderOg({
  eyebrow,
  title,
  subtitle,
  photo,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Optional portrait as a data: URL, shown on the right. */
  photo?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 56,
          padding: "72px 80px",
          background: "#0c0b0b",
          backgroundImage: "radial-gradient(circle at 80% 30%, rgba(255,31,61,0.45), rgba(12,11,11,0) 55%)",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flex: 1, height: "100%", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "2px solid #2a2a2a",
              background: "#1a1a1a",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            A<span style={{ color: "#ff1f3d" }}>A</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 600 }}>Ans Awan</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 26, color: "#ff1f3d", letterSpacing: 3, textTransform: "uppercase" }}>
            {eyebrow}
          </div>
          <div style={{ display: "flex", fontSize: photo ? 60 : 76, fontWeight: 700, letterSpacing: -2.5, marginTop: 18, lineHeight: 1.05, maxWidth: 1000 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ display: "flex", fontSize: photo ? 28 : 32, marginTop: 24, maxWidth: 950, lineHeight: 1.3, color: "#c4c4c4" }}>
              {subtitle}
            </div>
          )}
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#a3a3a3" }}>ansawan.dev</div>
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
          <img
            src={photo}
            width={360}
            height={360}
            style={{ borderRadius: 40, border: "3px solid rgba(255,31,61,0.7)", objectFit: "cover" }}
          />
        )}
      </div>
    ),
    ogSize,
  );
}
