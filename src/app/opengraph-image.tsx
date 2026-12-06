import { ImageResponse } from "next/og";

export const dynamic = "force-static";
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
          backgroundColor: "#3B0A15",
          color: "#F2EDEA",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "24px",
            fontFamily: "sans-serif",
            color: "#B9A9AC",
          }}
        >
          <span>Griffin Ventures</span>
          <span>New Delhi &amp; Siliguri</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "96px", lineHeight: 0.96, fontWeight: 500 }}>
            The floor is open.
          </div>
          <div
            style={{
              fontSize: "28px",
              fontFamily: "sans-serif",
              color: "#F2EDEA",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Student-led Model UN conferences for schools and colleges since 2023.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "100%",
            height: "12px",
            backgroundColor: "#BD1225",
          }}
        />
      </div>
    ),
    size
  );
}
