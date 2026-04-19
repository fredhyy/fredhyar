import { ImageResponse } from "next/og";

export const size = {
  width: 256,
  height: 256,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at top left, rgba(66,199,184,0.35), transparent 42%), linear-gradient(180deg, #090b0f 0%, #0d1015 100%)",
          color: "white",
          fontSize: 112,
          fontWeight: 700,
          letterSpacing: "-0.06em",
        }}
      >
        F
      </div>
    ),
    size,
  );
}
