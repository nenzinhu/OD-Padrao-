import { ImageResponse } from "next/og";

/* Ícone do app (PWA) gerado em PNG, sem arquivo binário no repo. */
export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0b2c52, #14457a 55%, #1a5aa0)",
          color: "#fff",
          fontSize: 230,
          fontWeight: 800,
          letterSpacing: 4
        }}
      >
        OD
      </div>
    ),
    size
  );
}
