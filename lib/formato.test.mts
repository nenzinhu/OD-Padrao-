import test from "node:test";
import assert from "node:assert/strict";
import { dataBR, formatarKm, formatarViatura, localComKm, numeroViatura, tituloApoio, tituloOperacao } from "./formato.ts";
import { linkWaMe, limparMarcacao, montarMensagem } from "./whatsapp.ts";
import { TIPOS } from "./tipos.ts";

test("formatarKm: ponto único é decimal", () => {
  assert.equal(formatarKm("12.500", false), "12,500");
  assert.equal(formatarKm("12.500", true), "12,500");
  assert.equal(formatarKm("0.100", true), "0,100");
  assert.equal(formatarKm("12.345", true), "12,345");
});

test("formatarKm: vírgula é decimal e ponto é milhar quando ambos existem", () => {
  // 1.234,5 = 1234,5 km, acima do teto de 99,000
  assert.equal(formatarKm("1.234,5", false), "99,000");
  assert.equal(formatarKm("1.234,5", true), "99,000");
});

test("formatarKm: teto de 99,000", () => {
  assert.equal(formatarKm("99,5", false), "99,000");
  assert.equal(formatarKm("99,999", true), "99,000");
  assert.equal(formatarKm("99,000", true), "99,000");
  assert.equal(formatarKm("100", true), "99,000");
  assert.equal(formatarKm("12345", true), "99,000");
});

test("formatarKm: casos anteriores continuam válidos", () => {
  assert.equal(formatarKm("", false), "");
  assert.equal(formatarKm("0,100", true), "0,100");
  assert.equal(formatarKm("12,5", false), "12,5");
  assert.equal(formatarKm("12,5", true), "12,500");
  assert.equal(formatarKm("12abc,5", true), "12,500");
  assert.equal(formatarKm(".5", true), "0,500");
});

test("formatarViatura: sempre PM-", () => {
  assert.equal(formatarViatura("1234"), "PM-1234");
  assert.equal(formatarViatura("pm-1234"), "PM-1234");
  assert.equal(formatarViatura(" 1234 "), "PM-1234");
  assert.equal(formatarViatura(""), "");
});

test("dataBR", () => {
  assert.equal(dataBR("2026-12-14"), "14/12/2026");
  assert.equal(dataBR(""), "");
  assert.equal(dataBR("inválida"), "inválida");
});

test("localComKm: KM junto do local, numa frase só", () => {
  assert.equal(
    localComKm("Rodovia SC-405, Florianópolis/SC", "12,500"),
    "Rodovia SC-405, KM 12,500, Florianópolis/SC"
  );
  assert.equal(localComKm("Rodovia SC-405", "0,100"), "Rodovia SC-405, KM 0,100");
  assert.equal(localComKm("", "12,500"), "KM 12,500");
  assert.equal(localComKm("Rodovia SC-405, Florianópolis/SC", ""), "Rodovia SC-405, Florianópolis/SC");
  // KM já presente no local não duplica
  assert.equal(
    localComKm("Rodovia SC-405, KM 12,500, Florianópolis/SC", "12,500"),
    "Rodovia SC-405, KM 12,500, Florianópolis/SC"
  );
});

test("montarMensagem: sinistro no formato do exemplo", () => {
  const msg = montarMensagem({
    titulo: "Atendimento de sinistro de trânsito",
    tituloNegrito: true,
    tipoNome: "Atendimento de sinistro de trânsito",
    incluirDataHora: true,
    data: "2026-12-14",
    hora: "21:57",
    viatura: "Não informada",
    km: "12,500",
    sentido: "",
    sinistro: "Danos materiais",
    local: "Rodovia SC-405, Florianópolis/SC",
    observacao: "Relato policial posteriormente.",
    geradoEm: "",
    fotos: []
  });

  assert.equal(
    msg,
    [
      "*ATENDIMENTO DE SINISTRO DE TRÂNSITO — DANOS MATERIAIS*",
      "*DATA:* 14/12/2026",
      "*HORA:* 21:57",
      "*VIATURA:* Não informada",
      "*LOCAL:* Rodovia SC-405, KM 12,500, Florianópolis/SC,",
      "*Relato policial posteriormente.*"
    ].join("\n")
  );
});

test("limparMarcacao: remove * _ ~ ` do texto livre", () => {
  assert.equal(limparMarcacao("custa *muito* _isso_ ~agora~ `x`"), "custa muito isso agora x");
  assert.equal(limparMarcacao(""), "");
});

test("montarMensagem: asterisco digitado não quebra o negrito", () => {
  const msg = montarMensagem({
    titulo: "FISCALIZAÇÃO *ESPECIAL*",
    tituloNegrito: true,
    tipoNome: "Fiscalização de trânsito",
    incluirDataHora: false,
    data: "2026-12-14",
    hora: "",
    viatura: "PM-1234",
    km: "",
    sentido: "",
    sinistro: "",
    local: "Rodovia SC-405",
    observacao: "trecho * interditado",
    geradoEm: "",
    fotos: []
  });
  assert.ok(msg.startsWith("*FISCALIZAÇÃO ESPECIAL*"));
  assert.ok(msg.includes("*OBSERVAÇÃO:* trecho  interditado"));
});

test("linkWaMe: codifica quebras de linha e caracteres especiais", () => {
  assert.equal(linkWaMe("a b\nç"), "https://wa.me/?text=a%20b%0A%C3%A7");
});

test("montarMensagem: sinistro com observacao em negrito depois do local", () => {
  const msg = montarMensagem({
    titulo: "Atendimento de sinistro de trânsito",
    tituloNegrito: true,
    tipoNome: "Atendimento de sinistro de trânsito",
    incluirDataHora: true,
    data: "2026-12-14",
    hora: "22:22",
    viatura: "Não informada",
    km: "2,000",
    sentido: "",
    sinistro: "Com vítima",
    local: "Rodovia SC-405, Florianópolis/SC",
    observacao: "Relato policial Posteriormente",
    geradoEm: "",
    fotos: []
  });

  assert.equal(
    msg,
    [
      "*ATENDIMENTO DE SINISTRO DE TRÂNSITO — COM VÍTIMA*",
      "*DATA:* 14/12/2026",
      "*HORA:* 22:22",
      "*VIATURA:* Não informada",
      "*LOCAL:* Rodovia SC-405, KM 2,000, Florianópolis/SC,",
      "*Relato policial Posteriormente*"
    ].join("\n")
  );
});

test("presenca-ostensiva: exemplo de visibilidade no formato do WhatsApp", () => {
  const tipo = TIPOS.find((t) => t.id === "presenca-ostensiva");
  assert.ok(tipo);
  assert.equal(tipo.nome, "Presença ostensiva (visibilidade)");
  assert.equal(tipo.local, "Rodovia SC-XXX, Florianópolis/SC");
  assert.equal(
    tipo.obs,
    "Emprego da viatura em posicionamento visível para reforço da presença policial, prevenção e divulgação institucional da PMRv-SC."
  );

  const msg = montarMensagem({
    titulo: tipo.nome,
    tituloNegrito: true,
    tipoNome: tipo.nome,
    incluirDataHora: false,
    data: "",
    hora: "",
    viatura: "PM-XXX",
    km: "",
    sentido: "",
    sinistro: "",
    local: tipo.local,
    observacao: tipo.obs ?? "",
    geradoEm: "",
    fotos: []
  });

  assert.equal(
    msg,
    [
      "*PRESENÇA OSTENSIVA (VISIBILIDADE)*",
      "*VIATURA:* PM-XXX",
      "*LOCAL:* Rodovia SC-XXX, Florianópolis/SC",
      "*OBSERVAÇÃO:* Emprego da viatura em posicionamento visível para reforço da presença policial, prevenção e divulgação institucional da PMRv-SC."
    ].join("\n")
  );

  // Com KM preenchido, ele entra junto do local, numa frase só.
  const comKm = montarMensagem({
    titulo: tipo.nome,
    tituloNegrito: true,
    tipoNome: tipo.nome,
    incluirDataHora: false,
    data: "",
    hora: "",
    viatura: "PM-XXX",
    km: "12,500",
    sentido: "",
    sinistro: "",
    local: tipo.local,
    observacao: tipo.obs ?? "",
    geradoEm: "",
    fotos: []
  });
  assert.ok(comKm.includes("*LOCAL:* Rodovia SC-XXX, KM 12,500, Florianópolis/SC"));
});

test("montarMensagem: KM junto do local em todos os tipos, sem linha de KM", () => {
  const msg = montarMensagem({
    titulo: "Fiscalização de trânsito",
    tituloNegrito: true,
    tipoNome: "Fiscalização de trânsito",
    incluirDataHora: true,
    data: "2026-12-14",
    hora: "21:57",
    viatura: "PM-1234",
    km: "12,500",
    sentido: "",
    sinistro: "",
    local: "Rodovia SC-405, Florianópolis/SC",
    observacao: "4 abordagens.",
    geradoEm: "",
    fotos: []
  });

  assert.ok(msg.includes("*LOCAL:* Rodovia SC-405, KM 12,500, Florianópolis/SC"));
  assert.ok(!msg.includes("*KM:*"));
  assert.ok(msg.includes("*OBSERVAÇÃO:* 4 abordagens."));
});

test("montarMensagem: local antes do sentido na fiscalização de velocidade", () => {
  const msg = montarMensagem({
    // O Formulario já entrega o título em maiúsculas.
    titulo: "FISCALIZAÇÃO DE VELOCIDADE (RADAR)",
    tituloNegrito: true,
    tipoNome: "Fiscalização de velocidade (radar)",
    incluirDataHora: false,
    data: "2026-12-14",
    hora: "",
    viatura: "PM-5591",
    km: "32,600",
    sentido: "Bairro → Centro",
    sinistro: "",
    local: "Rodovia SC-401, Florianópolis/SC",
    observacao: "",
    geradoEm: "",
    fotos: []
  });

  assert.equal(
    msg,
    [
      "*FISCALIZAÇÃO DE VELOCIDADE (RADAR)*",
      "*VIATURA:* PM-5591",
      "*LOCAL:* Rodovia SC-401, KM 32,600, Florianópolis/SC",
      "*SENTIDO:* Bairro → Centro"
    ].join("\n")
  );
});
test("ronda-aeroporto: aeroporto só no local, sem repetir no título/observação", () => {
  const tipo = TIPOS.find((t) => t.id === "ronda-aeroporto");
  assert.ok(tipo);

  const msg = montarMensagem({
    titulo: (tipo.titulo ?? tipo.nome).toUpperCase(),
    tituloNegrito: true,
    tipoNome: tipo.nome,
    incluirDataHora: false,
    data: "2026-12-15",
    hora: "",
    viatura: "PM-6997",
    km: "",
    sentido: "",
    sinistro: "",
    local: tipo.local,
    observacao: tipo.obs ?? "",
    geradoEm: "",
    fotos: []
  });

  assert.equal(
    msg,
    [
      "*RONDA OSTENSIVA E PREVENTIVA*",
      "*VIATURA:* PM-6997",
      "*LOCAL:* Rodovia de acesso ao aeroporto (SC-A401A) — Florianópolis/SC",
      "*OBSERVAÇÃO:* Fiscalização com foco em veículos estacionados de forma irregular no acostamento."
    ].join("\n")
  );
});

test("numeroViatura: card fixo guarda só os dígitos", () => {
  assert.equal(numeroViatura("6997"), "6997");
  assert.equal(numeroViatura("PM-6997"), "6997");
  assert.equal(numeroViatura("pm 5591"), "5591");
  assert.equal(numeroViatura(""), "");
  assert.equal(numeroViatura("1234567"), "123456");
  assert.equal(formatarViatura(numeroViatura("6997")), "PM-6997");
});

test("tituloApoio: nome manual entra no título", () => {
  assert.equal(tituloApoio("Manutenção da Ponte"), "APOIO — MANUTENÇÃO DA PONTE");
  assert.equal(tituloApoio("  evento  "), "APOIO — EVENTO");
  assert.equal(tituloApoio(""), "APOIO");
});

test("tituloOperacao: nome manual entra no título", () => {
  assert.equal(tituloOperacao("Lei Seca"), "OPERAÇÃO — LEI SECA");
  assert.equal(tituloOperacao(""), "OPERAÇÃO");
});
