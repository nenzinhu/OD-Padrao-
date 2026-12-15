import type { MetadataRoute } from "next";

/* Manifesto do PWA: instalar na tela inicial e abrir como app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PADRAO-OD — Relatório de Ordem de Serviço",
    short_name: "PADRAO-OD",
    description:
      "Relatório de ordem de serviço de fiscalização de trânsito na SC-405 e Ponte Hercílio Luz.",
    lang: "pt-BR",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#eef3f9",
    theme_color: "#14457a",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable"
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png"
      }
    ]
  };
}
