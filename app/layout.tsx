import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PADRAO-OD — Relatório de Ordem de Serviço",
  description:
    "Relatório de ordem de serviço de fiscalização de trânsito na SC-405 e Ponte Hercílio Luz.",
  icons: { icon: "/favicon.svg" }
};

export const viewport: Viewport = {
  themeColor: "#14457a"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
