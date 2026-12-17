import { gerarIcone } from "@/components/IconeApp";

/* Ícone 512x512 do manifesto do PWA. */
export function GET() {
  return gerarIcone(512);
}
