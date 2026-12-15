import { gerarIcone } from "@/components/IconeApp";

/* Ícone maskable 512x512 do manifesto do PWA (recorte do Android). */
export function GET() {
  return gerarIcone(512, true);
}
