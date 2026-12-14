/* Tipos de ordem de serviço do PADRAO-OD. */

export type Foto = {
  id: string;
  nome: string;
  src: string;
};

export type TipoOrdem = {
  id: string;
  nome: string;
  grupo: string;
  /** Local padrão. Vazio quando o título já identifica o ponto. */
  local: string;
  /** Título usado quando o campo de título fica vazio. */
  titulo?: string;
  obs?: string;
  /** Sensos possíveis. Sem sentidos, o campo não aparece. */
  sentidos?: string[];
  /** KM fixo por sentido (reversão da pista). */
  kmPorSentido?: Record<string, string>;
};

export const TIPOS: TipoOrdem[] = [
  {
    id: "fiscalizacao-transito",
    nome: "Fiscalização de trânsito",
    grupo: "Fiscalização",
    local: "Rodovia SC-405, Florianópolis/SC"
  },
  {
    id: "fiscalizacao-velocidade",
    nome: "Fiscalização de velocidade (radar)",
    grupo: "Fiscalização",
    local: "Rodovia SC-405",
    sentidos: ["Bairro → Centro", "Centro → Bairro"]
  },
  {
    id: "reversao-sc405",
    nome: "Reversão da pista SC-405",
    grupo: "Operação de pista",
    local: "Rodovia SC-405 — trecho com pista reversível",
    sentidos: [
      "Duas Pistas liberada sentido Centro",
      "Duas Pistas liberada sentido Bairro"
    ],
    kmPorSentido: {
      "Duas Pistas liberada sentido Centro": "2,750",
      "Duas Pistas liberada sentido Bairro": "0,100"
    }
  },
  {
    id: "ponte-fechamento-manutencao",
    nome: "Ponte Hercílio Luz — fechamento (manutenção)",
    grupo: "Ponte Hercílio Luz",
    local: ""
  },
  {
    id: "ponte-fechamento-pedestres",
    nome: "Ponte Hercílio Luz — fechamento (pedestres)",
    grupo: "Ponte Hercílio Luz",
    local: ""
  },
  {
    id: "ponte-abertura",
    nome: "Ponte Hercílio Luz — abertura (trânsito de veículos)",
    grupo: "Ponte Hercílio Luz",
    local: ""
  },
  {
    id: "ronda-aeroporto",
    nome: "Ronda na rodovia de acesso ao aeroporto (SC-A401A)",
    grupo: "Fiscalização",
    local: "Rodovia de acesso ao aeroporto (SC-A401A) — Florianópolis/SC",
    obs:
      "Ronda na rodovia de acesso ao aeroporto (SC-A401A), com foco em veículos estacionados de forma irregular no acostamento."
  },
  {
    id: "ponto-p115",
    nome: "P115 — Rua Laura Duarte dos Prazeres (SC-405)",
    grupo: "Fiscalização",
    titulo: "P-115",
    local: "Rodovia SC-405, em frente à Rua Laura Duarte dos Prazeres",
    obs:
      "Monitoramento e fiscalização de conversão à esquerda proibida no acesso da Rua Laura Duarte dos Prazeres para a SC-405 (placa R-4a / Art. 207 do CTB)."
  }
];

/** Grupos na ordem em que aparecem no seletor. */
export const GRUPOS = Array.from(new Set(TIPOS.map((t) => t.grupo)));

export type DadosRelatorio = {
  titulo: string;
  tituloNegrito: boolean;
  tipoNome: string;
  incluirDataHora: boolean;
  data: string;
  hora: string;
  viatura: string;
  km: string;
  sentido: string;
  local: string;
  observacao: string;
  geradoEm: string;
  fotos: Foto[];
};
