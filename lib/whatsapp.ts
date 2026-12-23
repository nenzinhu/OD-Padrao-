import { dataBR, localComKm } from "./formato";
import type { DadosRelatorio } from "./tipos";

/** Remove marcadores do WhatsApp (* _ ~ `) do texto livre digitado. */
export const limparMarcacao = (valor: string): string =>
  String(valor ?? "").replace(/[*_~`]/g, "");

/** Link do WhatsApp com o texto codificado (novalines viram %0A etc.). */
export const linkWaMe = (texto: string): string =>
  `https://wa.me/?text=${encodeURIComponent(texto)}`;

/* Texto enviado ao WhatsApp. */
export function montarMensagem(dados: DadosRelatorio): string {
  // No sinistro, a gravidade entra no título: "... — DANOS MATERIAIS".
  const tituloLimpo = limparMarcacao(dados.titulo);
  const tituloBase = dados.sinistro
    ? `${tituloLimpo} — ${dados.sinistro}`.toUpperCase()
    : tituloLimpo;
  const titulo = dados.tituloNegrito ? `*${tituloBase}*` : tituloBase;
  const observacao = limparMarcacao(dados.observacao);
  const linhas = [titulo];

  if (dados.incluirDataHora) {
    linhas.push(`*DATA:* ${dataBR(dados.data) || "—"}`);
    if (dados.hora) linhas.push(`*HORA:* ${dados.hora}`);
  }

  linhas.push(`*VIATURA:* ${dados.viatura}`);

  // Em todos os tipos: KM junto do local, numa frase só, sem linha separada.
  // O local vem antes do sentido (ex.: fiscalização de velocidade).
  // No sinistro (modelo fixo), a observação vai em negrito, em frase separada
  // logo depois do local, ex.:
  //   *LOCAL:* Rodovia SC-405, KM 2,000, Florianópolis/SC,
  //   *Relato policial posteriormente.*
  const local = localComKm(limparMarcacao(dados.local), dados.km);
  if (local) {
    // No sinistro, o local termina com vírgula quando vem a observação em negrito.
    const texto =
      dados.sinistro && observacao ? `${local},` : local;
    linhas.push(`*LOCAL:* ${texto}`);
  }

  if (dados.sentido) linhas.push(`*SENTIDO:* ${dados.sentido}`);

  if (dados.sinistro) {
    if (observacao) linhas.push(`*${observacao}*`);
  } else if (observacao && dados.tipoId === "presenca-ostensiva") {
    // Presença ostensiva: só a descrição fixa, sem o rótulo "OBSERVAÇÃO:".
    linhas.push(observacao);
  } else if (observacao) {
    linhas.push(`*OBSERVAÇÃO:* ${observacao}`);
  }

  return linhas.join("\n");
}
