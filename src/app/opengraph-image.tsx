import { ImageResponse } from "next/og";

export const alt = "VANILLA — Homemade cakes";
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
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #FFF8EF 0%, #F0D8D6 45%, #D5B89B 100%)",
          color: "#54392D",
        }}
      >
        <div
          style={{
            fontSize: 84,
            letterSpacing: "0.22em",
            color: "#8B6848",
            fontWeight: 700,
          }}
        >
          VANILLA
        </div>
        <div style={{ marginTop: 28, fontSize: 40, fontWeight: 500 }}>
          Homemade cakes & sweet moments
        </div>
        <div style={{ marginTop: 18, fontSize: 26, opacity: 0.7 }}>
          Birthday · Cheesecake · Cupcakes · Desserts
        </div>
      </div>
    ),
    { ...size }
  );
}
