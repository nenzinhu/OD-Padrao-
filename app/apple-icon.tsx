import { ImageResponse } from "next/og";

/* Ícone da tela inicial do iPhone/iPad, gerado em PNG. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          fontSize: 82,
          fontWeight: 800,
          letterSpacing: 2
        }}
      >
        OD
      </div>
    ),
    size
  );
}
