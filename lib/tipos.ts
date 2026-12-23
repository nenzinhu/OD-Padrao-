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
  /** Gravidade do sinistro. Sem gravidades, o campo não aparece. */
  gravidades?: string[];
  /** Rodovia padrão do tipo. */
  rodovia?: string;
  /**
   * Local e observação fixos: sem campos editáveis de local/observação.
   * O local sai da rodovia escolhida + KM e a observação é a do tipo,
   * sempre presente, sem o rótulo "OBSERVAÇÃO:" no texto.
   */
  localObservacaoFixos?: boolean;
};

export type Rodovia = {
  id: string;
  nome: string;
  grupo: string;
  local: string;
};

/** Rodovias e acessos de Florianópolis e região. */
export const RODOVIAS: Rodovia[] = [
  { id: "SC-400", nome: "SC-400", grupo: "Florianópolis", local: "Rodovia SC-400, Florianópolis/SC" },
  { id: "SC-401", nome: "SC-401", grupo: "Florianópolis", local: "Rodovia SC-401, Florianópolis/SC" },
  { id: "SC-402", nome: "SC-402", grupo: "Florianópolis", local: "Rodovia SC-402, Florianópolis/SC" },
  { id: "SC-403", nome: "SC-403", grupo: "Florianópolis", local: "Rodovia SC-403, Florianópolis/SC" },
  { id: "SC-404", nome: "SC-404", grupo: "Florianópolis", local: "Rodovia SC-404, Florianópolis/SC" },
  { id: "SC-405", nome: "SC-405", grupo: "Florianópolis", local: "Rodovia SC-405, Florianópolis/SC" },
  { id: "SC-406", nome: "SC-406", grupo: "Florianópolis", local: "Rodovia SC-406, Florianópolis/SC" },
  {
    id: "acesso-aeroporto",
    nome: "Acesso Aeroporto Internacional Hercílio Luz",
    grupo: "Acessos",
    local: "Rodovia de acesso ao Aeroporto Internacional Hercílio Luz (SC-A401A)"
  },
  {
    id: "aparicio-ramos-cordeiro",
    nome: "Aparício Ramos Cordeiro",
    grupo: "Acessos",
    local: "Rodovia Aparício Ramos Cordeiro — Tapera, Florianópolis/SC"
  },
  {
    id: "ponte-hercilio-luz",
    nome: "P. Hercílio Luz",
    grupo: "Pontes",
    local: "Ponte Hercílio Luz"
  },
  {
    id: "ponte-colombo-machado-salles",
    nome: "P. C. Machado Salles",
    grupo: "Pontes",
    local: "Ponte Colombo Machado Salles"
  },
  {
    id: "ponte-pedro-ivo-campos",
    nome: "P. Pedro Ivo Campos",
    grupo: "Pontes",
    local: "Ponte Pedro Ivo Campos"
  },
  {
    id: "SC-281",
    nome: "SC-281",
    grupo: "Grande Florianópolis e vizinhas",
    local: "Rodovia SC-281 — Grande Florianópolis"
  },
  {
    id: "SC-407",
    nome: "SC-407",
    grupo: "Grande Florianópolis e vizinhas",
    local: "Rodovia SC-407 — Grande Florianópolis"
  },
  {
    id: "SC-410",
    nome: "SC-410",
    grupo: "Grande Florianópolis e vizinhas",
    local: "Rodovia SC-410 — Grande Florianópolis"
  }
];

export const GRUPOS_RODOVIAS = Array.from(new Set(RODOVIAS.map((r) => r.grupo)));

export const TIPOS: TipoOrdem[] = [
  {
    id: "fiscalizacao-transito",
    nome: "Fiscalização de trânsito",
    grupo: "Fiscalização",
    local: "Rodovia SC-405, Florianópolis/SC",
    rodovia: "SC-405"
  },
  {
    id: "fiscalizacao-velocidade",
    nome: "Fiscalização de velocidade (radar)",
    grupo: "Fiscalização",
    local: "Rodovia SC-405",
    rodovia: "SC-405",
    sentidos: ["Bairro → Centro", "Centro → Bairro"]
  },
  {
    id: "sinistro-transito",
    nome: "Atendimento de sinistro de trânsito",
    grupo: "Sinistro",
    local: "Rodovia SC-405, Florianópolis/SC",
    rodovia: "SC-405",
    gravidades: ["Danos materiais", "Com vítima", "Com óbito"],
    obs: "Relato policial posteriormente."
  },
  {
    id: "reversao-sc405",
    nome: "Reversão da pista SC-405",
    grupo: "Operação de pista",
    local: "Rodovia SC-405 — trecho com pista reversível",
    rodovia: "SC-405",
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
    local: "",
    rodovia: "ponte-hercilio-luz"
  },
  {
    id: "ponte-fechamento-pedestres",
    nome: "Ponte Hercílio Luz — fechamento (pedestres)",
    grupo: "Ponte Hercílio Luz",
    local: "",
    rodovia: "ponte-hercilio-luz"
  },
  {
    id: "ponte-abertura",
    nome: "Ponte Hercílio Luz — abertura (trânsito de veículos)",
    grupo: "Ponte Hercílio Luz",
    local: "",
    rodovia: "ponte-hercilio-luz"
  },
  {
    id: "ronda-aeroporto",
    nome: "Ronda ostensiva e preventiva — acesso ao aeroporto (SC-A401A)",
    grupo: "Fiscalização",
    titulo: "Ronda ostensiva e preventiva",
    local: "Rodovia de acesso ao aeroporto (SC-A401A) — Florianópolis/SC",
    rodovia: "acesso-aeroporto",
    obs:
      "Fiscalização com foco em veículos estacionados de forma irregular no acostamento."
  },
  {
    id: "apoio",
    nome: "Apoio",
    grupo: "Apoio",
    titulo: "Apoio",
    local: "Rodovia SC-405, Florianópolis/SC",
    rodovia: "SC-405"
  },
  {
    id: "operacao",
    nome: "Operação",
    grupo: "Operação",
    titulo: "Operação",
    local: "Rodovia SC-405, Florianópolis/SC",
    rodovia: "SC-405"
  },
  {
    id: "ponto-p115",
    nome: "P115 — Rua Laura Duarte dos Prazeres (SC-405)",
    grupo: "Fiscalização",
    titulo: "P-115",
    local: "Rodovia SC-405, em frente à Rua Laura Duarte dos Prazeres",
    rodovia: "SC-405",
    obs:
      "Monitoramento e fiscalização de conversão à esquerda proibida no acesso da Rua Laura Duarte dos Prazeres para a SC-405 (placa R-4a / Art. 207 do CTB)."
  },
  {
    id: "presenca-ostensiva",
    nome: "Presença ostensiva (visibilidade)",
    grupo: "Prevenção",
    local: "Rodovia SC-405, Florianópolis/SC",
    rodovia: "SC-405",
    localObservacaoFixos: true,
    obs:
      "Policiamento rodoviário ostensivo no local, reforçando a presença da PMRv junto aos usuários da rodovia."
  }
];

/** Grupos na ordem em que aparecem no seletor. */
export const GRUPOS = Array.from(new Set(TIPOS.map((t) => t.grupo)));

export type DadosRelatorio = {
  /** Id do tipo de ordem (ex.: "presenca-ostensiva"), quando conhecido. */
  tipoId?: string;
  titulo: string;
  tituloNegrito: boolean;
  tipoNome: string;
  incluirDataHora: boolean;
  data: string;
  hora: string;
  viatura: string;
  km: string;
  sentido: string;
  sinistro: string;
  local: string;
  observacao: string;
  geradoEm: string;
  fotos: Foto[];
};
