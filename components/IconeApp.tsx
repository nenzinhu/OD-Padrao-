import { ImageResponse } from "next/og";

/*
 * Ícone PNG do PWA gerado em rota (sem arquivo binário no repo).
 * O Chrome pede ícones de 192 e 512 para liberar a instalação;
 * o maskable tem respiro extra para o recorte do Android.
 */
export function gerarIcone(tamanho: number, maskable = false) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0b2c52, #14457a 55%, #1a5aa0)",
          color: "#fff",
          fontSize: tamanho * (maskable ? 0.3 : 0.38),
          fontWeight: 800,
          letterSpacing: tamanho * 0.01
        }}
      >
        <div style={{ display: "flex" }}>OD</div>
        <div
          style={{
            display: "flex",
            marginTop: tamanho * 0.05,
            width: tamanho * (maskable ? 0.42 : 0.55),
            height: tamanho * 0.055,
            borderRadius: tamanho * 0.03,
            background: "#facc15"
          }}
        />
      </div>
    ),
    { width: tamanho, height: tamanho }
  );
}
