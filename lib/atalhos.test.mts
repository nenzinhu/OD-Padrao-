import test from "node:test";
import assert from "node:assert/strict";
import { ATALHOS_TIPO, atalhoDaUrl, tipoDoAtalho, urlDoAtalho } from "./atalhos.ts";
import { TIPOS } from "./tipos.ts";

test("atalhos apontam para tipos existentes, nomes sem repetir", () => {
  const nomes = ATALHOS_TIPO.map((a) => a.nome);
  assert.equal(new Set(nomes).size, nomes.length);
  for (const atalho of ATALHOS_TIPO) {
    const tipo = TIPOS.find((t) => t.id === atalho.tipoId);
    assert.ok(tipo, atalho.tipoId);
    if (atalho.sentido) assert.ok(tipo.sentidos?.includes(atalho.sentido));
  }
});

test("tipoDoAtalho lê o ?tipo= da URL e ignora valor inválido", () => {
  assert.equal(tipoDoAtalho("?tipo=sinistro-transito"), "sinistro-transito");
  assert.equal(tipoDoAtalho("?tipo=ronda-aeroporto"), "ronda-aeroporto");
  assert.equal(
    tipoDoAtalho("?tipo=ponte-fechamento-pedestres"),
    "ponte-fechamento-pedestres"
  );
  assert.equal(tipoDoAtalho("?tipo=nao-existe"), null);
  assert.equal(tipoDoAtalho(""), null);
});

test("atalhos fixos incluem as três opções da Ponte Hercílio Luz", () => {
  const ids = ATALHOS_TIPO.map((a) => a.tipoId);
  for (const id of [
    "ponte-fechamento-pedestres",
    "ponte-abertura",
    "ponte-fechamento-manutencao"
  ]) {
    assert.ok(ids.includes(id), id);
  }
});

test("reversão dos dois lados é atalho fixo, com sentido e KM do lado", () => {
  const reversoes = ATALHOS_TIPO.filter((a) => a.tipoId === "reversao-sc405");
  assert.deepEqual(
    reversoes.map((a) => a.nome),
    ["Reversão Centro", "Reversão Bairro"]
  );
  for (const atalho of reversoes) {
    assert.deepEqual(atalhoDaUrl(urlDoAtalho(atalho).slice(1)), {
      tipoId: "reversao-sc405",
      sentido: atalho.sentido
    });
  }
  // Sentido inválido na URL é ignorado, o tipo continua valendo.
  assert.deepEqual(atalhoDaUrl("?tipo=reversao-sc405&sentido=errado"), {
    tipoId: "reversao-sc405",
    sentido: ""
  });
});

test("apoio é card fixo com nome manual", () => {
  assert.ok(ATALHOS_TIPO.some((a) => a.tipoId === "apoio" && a.nome === "Apoio"));
  assert.equal(tipoDoAtalho("?tipo=apoio"), "apoio");
});

test("operação é card fixo com nome manual", () => {
  assert.ok(ATALHOS_TIPO.some((a) => a.tipoId === "operacao" && a.nome === "Operação"));
  assert.equal(tipoDoAtalho("?tipo=operacao"), "operacao");
});
