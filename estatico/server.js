/* Servidor estático mínimo para desenvolvimento local. */
import { resolve, sep } from "node:path";

const raiz = import.meta.dir;
const porta = 8123;

Bun.serve({
  port: porta,
  hostname: "127.0.0.1",
  async fetch(req) {
    const url = new URL(req.url);
    let caminho = decodeURIComponent(url.pathname);
    if (caminho === "/") caminho = "/index.html";

    // Resolve o caminho dentro da raiz e recusa qualquer coisa fora dela
    // (ex.: "/../package.json"), para não servir arquivos do resto do repo.
    const alvo = resolve(raiz, `.${caminho}`);
    if (alvo !== raiz && !alvo.startsWith(raiz + sep)) {
      return new Response("Não encontrado", { status: 404 });
    }

    const arquivo = Bun.file(alvo);
    if (!(await arquivo.exists())) return new Response("Não encontrado", { status: 404 });
    return new Response(arquivo);
  }
});

console.log(`Servidor em http://127.0.0.1:${porta}`);
