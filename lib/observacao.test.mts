import test from "node:test";
import assert from "node:assert/strict";
import {
  alternarFrase,
  contemFrase,
  fraseContadores,
  observacaoFinal
} from "./observacao.ts";

test("alternarFrase: acrescenta no fim preservando o texto digitado", () => {
  assert.equal(alternarFrase("", "Pista liberada."), "Pista liberada.");
  assert.equal(
    alternarFrase("Acidente com dois veículos.", "Guincho acionado."),
    "Acidente com dois veículos. Guincho acionado."
  );
});

test("alternarFrase: tocar de novo remove a frase", () => {
  const com = alternarFrase("Acidente.", "Pista liberada.");
  assert.equal(alternarFrase(com, "Pista liberada."), "Acidente.");
  assert.equal(alternarFrase("Pista liberada.", "Pista liberada."), "");
});

test("alternarFrase: remover o chip preserva as quebras de linha manuais", () => {
  const texto = "Primeira linha.\nSegunda linha. Pista liberada.\nTerceira linha.";
  assert.equal(
    alternarFrase(texto, "Pista liberada."),
    "Primeira linha.\nSegunda linha.\nTerceira linha."
  );
});

test("contemFrase: reconhece a frase no meio do texto", () => {
  assert.ok(contemFrase("Local isolado. Perícia no local. Aguardando.", "Perícia no local."));
  assert.ok(!contemFrase("Local isolado.", "Perícia no local."));
});

test("fraseContadores: plural, singular e zeros", () => {
  assert.equal(fraseContadores(12, 3), "12 abordagens, 3 autos de infração lavrados.");
  assert.equal(fraseContadores(1, 1), "1 abordagem, 1 auto de infração lavrado.");
  assert.equal(fraseContadores(5, 0), "5 abordagens.");
  assert.equal(fraseContadores(0, 2), "2 autos de infração lavrados.");
  assert.equal(fraseContadores(0, 0), "");
});

test("observacaoFinal: junta texto e contadores", () => {
  assert.equal(
    observacaoFinal("Fiscalização no ponto.", 12, 3),
    "Fiscalização no ponto. 12 abordagens, 3 autos de infração lavrados."
  );
  assert.equal(observacaoFinal("", 0, 0), "");
  assert.equal(observacaoFinal("Só texto.", 0, 0), "Só texto.");
});
