/* Observação por toques: frases rápidas, checklist do sinistro e contadores. */

/** Frases tocáveis que entram e saem da observação com um toque. */
export const FRASES_RAPIDAS: string[] = [
  "Pista liberada.",
  "Trânsito fluindo normalmente.",
  "Sem alterações no local.",
  "Guincho acionado.",
  "Perícia no local.",
  "Relato policial posteriormente."
];

/**
 * Checklist do sinistro: substitui as frases gerais quando o tipo é
 * atendimento de sinistro, para nada importante ficar de fora.
 */
export const CHECKLIST_SINISTRO: string[] = [
  "Vítima encaminhada ao hospital.",
  "Guincho acionado.",
  "Perícia no local.",
  "Pista interditada.",
  "Pista liberada.",
  "Relato policial posteriormente."
];

const limparEspacos = (texto: string): string =>
  texto.replace(/\s+/g, " ").replace(/\s+([.,;])/g, "$1").trim();

/** A frase já está na observação? */
export const contemFrase = (texto: string, frase: string): boolean =>
  limparEspacos(String(texto ?? "")).includes(frase);

/**
 * Alterna a frase na observação: se já estiver, remove; senão, acrescenta
 * no fim. O texto digitado à mão é preservado.
 */
export const alternarFrase = (texto: string, frase: string): string => {
  const atual = String(texto ?? "");
  if (contemFrase(atual, frase)) {
    // Remove só a frase, preservando as quebras de linha digitadas à mão:
    // limpa apenas os espaços horizontais que sobram no lugar dela.
    const padrao = new RegExp(
      frase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+")
    );
    return atual
      .replace(padrao, " ")
      .replace(/[ \t]+([.,;])/g, "$1")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n[ \t]+/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
  const base = atual.trim();
  return base ? `${base} ${frase}` : frase;
};

/**
 * Frase dos contadores, ex.: "12 abordagens, 3 autos de infração lavrados."
 * Zero dos dois não gera frase; um só gera a parte dele, com singular certo.
 */
export const fraseContadores = (abordagens: number, autos: number): string => {
  const partes: string[] = [];
  if (abordagens > 0) {
    partes.push(abordagens === 1 ? "1 abordagem" : `${abordagens} abordagens`);
  }
  if (autos > 0) {
    partes.push(
      autos === 1 ? "1 auto de infração lavrado" : `${autos} autos de infração lavrados`
    );
  }
  return partes.length ? `${partes.join(", ")}.` : "";
};

/** Observação final: texto digitado/chips + frase dos contadores. */
export const observacaoFinal = (
  texto: string,
  abordagens: number,
  autos: number
): string =>
  [String(texto ?? "").trim(), fraseContadores(abordagens, autos)]
    .filter(Boolean)
    .join(" ");
