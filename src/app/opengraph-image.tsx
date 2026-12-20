import { ImageResponse } from "next/og";

export const alt = "Ravisha Rathod — Developer & AI/ML Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F0EFEB",
          color: "#27221E",
          padding: "72px 84px",
          border: "16px solid #27221E",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#72685F",
          }}
        >
          <span>Portfolio Edition</span>
          <span style={{ color: "#CB997E" }}>RR</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 24,
              fontSize: 112,
              lineHeight: 0.92,
              fontFamily: "Georgia, serif",
              color: "#27221E",
              letterSpacing: "-0.03em",
            }}
          >
            <span>Ravisha</span>
            <span style={{ fontStyle: "italic", color: "#CB997E" }}>Rathod</span>
          </div>
          <div
            style={{
              fontSize: 28,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#27221E",
            }}
          >
            Developer · AI &amp; Machine Learning Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #DDBEA9",
            paddingTop: 24,
            fontSize: 22,
            color: "#5C534B",
          }}
        >
          <span>Developer &amp; AI/ML Engineer</span>
          <span>Chennai, India</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
