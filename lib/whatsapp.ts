import { dataBR } from "./formato";
import type { DadosRelatorio } from "./tipos";

/* Texto enviado ao WhatsApp. */
export function montarMensagem(dados: DadosRelatorio): string {
  const titulo = dados.tituloNegrito ? `*${dados.titulo}*` : dados.titulo;
  const linhas = [titulo];

  if (dados.incluirDataHora) {
    linhas.push(`*DATA:* ${dataBR(dados.data) || "—"}`);
    if (dados.hora) linhas.push(`*HORA:* ${dados.hora}`);
  }

  linhas.push(`*VIATURA:* ${dados.viatura}`);
  if (dados.km) linhas.push(`*KM:* ${dados.km}`);
  if (dados.sentido) linhas.push(`*SENTIDO:* ${dados.sentido}`);
  if (dados.sinistro) linhas.push(`*SINISTRO:* ${dados.sinistro}`);
  if (dados.local) linhas.push(`*LOCAL:* ${dados.local}`);
  if (dados.observacao) linhas.push(`*OBSERVAÇÃO:* ${dados.observacao}`);

  return linhas.join("\n");
}
