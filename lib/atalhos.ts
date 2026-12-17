import { TIPOS } from "./tipos";

/* Atalhos fixos por tipo: tela inicial (PWA) e acesso rápido no app. */
export type AtalhoTipo = {
  tipoId: string;
  nome: string;
  descricao: string;
  /** Sentido já selecionado ao abrir (ex.: reversão Centro/Bairro). */
  sentido?: string;
};

export const ATALHOS_TIPO: AtalhoTipo[] = [
  {
    tipoId: "fiscalizacao-velocidade",
    nome: "Radar",
    descricao: "Fiscalização de velocidade (radar)"
  },
  {
    tipoId: "sinistro-transito",
    nome: "Sinistro",
    descricao: "Atendimento de sinistro de trânsito"
  },
  {
    tipoId: "ronda-aeroporto",
    nome: "Aeroporto",
    descricao: "Ronda ostensiva e preventiva no acesso ao aeroporto"
  },
  {
    tipoId: "fiscalizacao-transito",
    nome: "Fiscalização",
    descricao: "Fiscalização de trânsito"
  },
  {
    tipoId: "ponte-fechamento-pedestres",
    nome: "Fech. pedestres",
    descricao: "Ponte Hercílio Luz — fechamento para pedestres"
  },
  {
    tipoId: "ponte-abertura",
    nome: "Abert. veículos",
    descricao: "Ponte Hercílio Luz — abertura para veículos"
  },
  {
    tipoId: "ponte-fechamento-manutencao",
    nome: "Manutenção",
    descricao: "Ponte Hercílio Luz — fechamento para manutenção"
  },
  {
    tipoId: "reversao-sc405",
    nome: "Reversão Centro",
    descricao: "Reversão da pista SC-405 — Duas Pistas liberada sentido Centro",
    sentido: "Duas Pistas liberada sentido Centro"
  },
  {
    tipoId: "reversao-sc405",
    nome: "Reversão Bairro",
    descricao: "Reversão da pista SC-405 — Duas Pistas liberada sentido Bairro",
    sentido: "Duas Pistas liberada sentido Bairro"
  },
  {
    tipoId: "apoio",
    nome: "Apoio",
    descricao: "Apoio — nome do apoio digitado manualmente"
  },
  {
    tipoId: "operacao",
    nome: "Operação",
    descricao: "Operação — nome da operação digitado manualmente"
  }
];

/** URL do atalho, com o sentido quando ele é fixo. */
export const urlDoAtalho = (atalho: AtalhoTipo): string =>
  atalho.sentido
    ? `/?tipo=${atalho.tipoId}&sentido=${encodeURIComponent(atalho.sentido)}`
    : `/?tipo=${atalho.tipoId}`;

/** Tipo (e sentido) pedidos na URL do atalho, se válidos. */
export const atalhoDaUrl = (
  busca: string
): { tipoId: string; sentido: string } | null => {
  const params = new URLSearchParams(busca);
  const id = params.get("tipo");
  const tipo = TIPOS.find((t) => t.id === id);
  if (!tipo) return null;
  const sentidoPedido = params.get("sentido") ?? "";
  const sentido = tipo.sentidos?.includes(sentidoPedido) ? sentidoPedido : "";
  return { tipoId: tipo.id, sentido };
};

/** Compatibilidade: só o tipo pedido na URL, se válido. */
export const tipoDoAtalho = (busca: string): string | null =>
  atalhoDaUrl(busca)?.tipoId ?? null;
