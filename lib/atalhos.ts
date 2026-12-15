import { TIPOS } from "./tipos";

/* Atalhos por tipo: tela inicial (PWA) e acesso rápido dentro do app. */
export type AtalhoTipo = {
  tipoId: string;
  nome: string;
  descricao: string;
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
  }
];

/** Tipo pedido na URL do atalho (ex.: /?tipo=sinistro-transito), se válido. */
export const tipoDoAtalho = (busca: string): string | null => {
  const id = new URLSearchParams(busca).get("tipo");
  return id && TIPOS.some((t) => t.id === id) ? id : null;
};
