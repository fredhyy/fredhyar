import { ImageResponse } from "next/og";

export const alt = "Fredhy | Comunicación estratégica";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "72px",
          background:
            "radial-gradient(circle at top left, rgba(66,199,184,0.25), transparent 28%), radial-gradient(circle at top right, rgba(255,255,255,0.08), transparent 18%), linear-gradient(180deg, #090b0f 0%, #0d1015 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 32,
            padding: 48,
            background: "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 26,
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              color: "#dffbf6",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                background: "#42c7b8",
              }}
            />
            Fredhy
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.04, letterSpacing: "-0.05em" }}>
              Estrategia, narrativa y posicionamiento para comunicar mejor.
            </div>
            <div style={{ fontSize: 30, lineHeight: 1.45, color: "#a6afbd", maxWidth: 900 }}>
              Comunicación estratégica para turismo, política, marcas y formación digital.
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
