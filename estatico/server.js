/* Servidor estático mínimo para desenvolvimento local. */
import { resolve, sep } from "node:path";
import { ICONES_PNG } from "./icones.js";

const raiz = import.meta.dir;
const porta = 8123;

Bun.serve({
  port: porta,
  hostname: "127.0.0.1",
  async fetch(req) {
    const url = new URL(req.url);
    let caminho = decodeURIComponent(url.pathname);
    if (caminho === "/") caminho = "/index.html";

    // Ícones PNG do PWA ficam em base64 no icones.js (sem binário no repo).
    if (ICONES_PNG[caminho]) {
      return new Response(Buffer.from(ICONES_PNG[caminho], "base64"), {
        headers: { "content-type": "image/png" }
      });
    }

    // Resolve o caminho dentro da raiz e recusa qualquer coisa fora dela
    // (ex.: "/../package.json"), para não servir arquivos do resto do repo.
    const alvo = resolve(raiz, `.${caminho}`);
    if (alvo !== raiz && !alvo.startsWith(raiz + sep)) {
      return new Response("Não encontrado", { status: 404 });
    }

    const arquivo = Bun.file(alvo);
    if (!(await arquivo.exists())) return new Response("Não encontrado", { status: 404 });

    // Tipos que o Bun nem sempre acerta e o navegador exige certos
    // (manifesto do PWA e service worker, principalmente).
    const tipos = {
      ".webmanifest": "application/manifest+json",
      ".js": "text/javascript; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".html": "text/html; charset=utf-8",
      ".svg": "image/svg+xml"
    };
    const extensao = alvo.slice(alvo.lastIndexOf("."));
    const tipo = tipos[extensao];
    return new Response(arquivo, tipo ? { headers: { "content-type": tipo } } : undefined);
  }
});

console.log(`Servidor em http://127.0.0.1:${porta}`);
