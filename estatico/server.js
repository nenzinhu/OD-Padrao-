/* Servidor estático mínimo para desenvolvimento local. */
const raiz = import.meta.dir;
const porta = 8123;

Bun.serve({
  port: porta,
  hostname: "127.0.0.1",
  async fetch(req) {
    const url = new URL(req.url);
    let caminho = decodeURIComponent(url.pathname);
    if (caminho === "/") caminho = "/index.html";
    const arquivo = Bun.file(raiz + caminho);
    if (!(await arquivo.exists())) return new Response("Não encontrado", { status: 404 });
    return new Response(arquivo);
  }
});

console.log(`Servidor em http://127.0.0.1:${porta}`);
