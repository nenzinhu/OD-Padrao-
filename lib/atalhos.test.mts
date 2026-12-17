import test from "node:test";
import assert from "node:assert/strict";
import { ATALHOS_TIPO, tipoDoAtalho } from "./atalhos.ts";
import { TIPOS } from "./tipos.ts";

test("atalhos apontam para tipos existentes, sem repetir", () => {
  const ids = ATALHOS_TIPO.map((a) => a.tipoId);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.ok(TIPOS.some((t) => t.id === id), id);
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
