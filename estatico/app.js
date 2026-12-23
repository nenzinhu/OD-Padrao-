/* Relatório de Ordem de Serviço — Fiscalização de trânsito / SC-405 */

const TIPOS = [
  {
    id: "fiscalizacao-transito",
    nome: "Fiscalização de trânsito",
    local: "Rodovia SC-405, Florianópolis/SC"
  },
  {
    id: "fiscalizacao-velocidade",
    nome: "Fiscalização de velocidade (radar)",
    local: "Rodovia SC-405"
  },
  {
    id: "sinistro-transito",
    nome: "Atendimento de sinistro de trânsito",
    local: "Rodovia SC-405, Florianópolis/SC",
    obs: "Relato policial posteriormente."
  },
  {
    id: "reversao-sc405",
    nome: "Reversão da pista SC-405",
    local: "Rodovia SC-405 — trecho com pista reversível"
  },
  {
    id: "ponte-fechamento-manutencao",
    nome: "Ponte Hercílio Luz — fechamento (manutenção)",
    local: ""
  },
  {
    id: "ponte-fechamento-pedestres",
    nome: "Ponte Hercílio Luz — fechamento (pedestres)",
    local: ""
  },
  {
    id: "ponte-abertura",
    nome: "Ponte Hercílio Luz — abertura (trânsito de veículos)",
    local: ""
  },
  {
    id: "ronda-aeroporto",
    nome: "Ronda ostensiva e preventiva — acesso ao aeroporto (SC-A401A)",
    titulo: "Ronda ostensiva e preventiva",
    local: "Rodovia de acesso ao aeroporto (SC-A401A) — Florianópolis/SC",
    obs:
      "Fiscalização com foco em veículos estacionados de forma irregular no acostamento."
  },
  {
    id: "apoio",
    nome: "Apoio",
    titulo: "Apoio",
    local: "Rodovia SC-405, Florianópolis/SC"
  },
  {
    id: "operacao",
    nome: "Operação",
    titulo: "Operação",
    local: "Rodovia SC-405, Florianópolis/SC"
  },
  {
    id: "ponto-p115",
    nome: "P115 — Rua Laura Duarte dos Prazeres (SC-405)",
    titulo: "P-115",
    local: "Rodovia SC-405, em frente à Rua Laura Duarte dos Prazeres",
    obs:
      "Monitoramento e fiscalização de conversão à esquerda proibida no acesso da Rua Laura Duarte dos Prazeres para a SC-405 (placa R-4a / Art. 207 do CTB)."
  },
  {
    id: "presenca-ostensiva",
    nome: "Presença ostensiva (visibilidade)",
    local: "Rodovia SC-405, Florianópolis/SC",
    rodovia: "SC-405",
    // Local e observação fixos: sem campos editáveis; o local sai da
    // rodovia escolhida + KM e a observação é esta, sem o rótulo.
    localObservacaoFixos: true,
    obs:
      "Policiamento rodoviário ostensivo no local, reforçando a presença da PMRv junto aos usuários da rodovia."
  }
];

/* Rodovias e acessos de Florianópolis e região (mesma lista do Next). */
const RODOVIAS = [
  { id: "SC-400", nome: "SC-400", grupo: "Florianópolis", local: "Rodovia SC-400, Florianópolis/SC" },
  { id: "SC-401", nome: "SC-401", grupo: "Florianópolis", local: "Rodovia SC-401, Florianópolis/SC" },
  { id: "SC-402", nome: "SC-402", grupo: "Florianópolis", local: "Rodovia SC-402, Florianópolis/SC" },
  { id: "SC-403", nome: "SC-403", grupo: "Florianópolis", local: "Rodovia SC-403, Florianópolis/SC" },
  { id: "SC-404", nome: "SC-404", grupo: "Florianópolis", local: "Rodovia SC-404, Florianópolis/SC" },
  { id: "SC-405", nome: "SC-405", grupo: "Florianópolis", local: "Rodovia SC-405, Florianópolis/SC" },
  { id: "SC-406", nome: "SC-406", grupo: "Florianópolis", local: "Rodovia SC-406, Florianópolis/SC" },
  { id: "acesso-aeroporto", nome: "Acesso Aeroporto Internacional Hercílio Luz", grupo: "Acessos", local: "Rodovia de acesso ao Aeroporto Internacional Hercílio Luz (SC-A401A)" },
  { id: "aparicio-ramos-cordeiro", nome: "Aparício Ramos Cordeiro", grupo: "Acessos", local: "Rodovia Aparício Ramos Cordeiro — Tapera, Florianópolis/SC" },
  { id: "ponte-hercilio-luz", nome: "P. Hercílio Luz", grupo: "Pontes", local: "Ponte Hercílio Luz" },
  { id: "ponte-colombo-machado-salles", nome: "P. C. Machado Salles", grupo: "Pontes", local: "Ponte Colombo Machado Salles" },
  { id: "ponte-pedro-ivo-campos", nome: "P. Pedro Ivo Campos", grupo: "Pontes", local: "Ponte Pedro Ivo Campos" },
  { id: "SC-281", nome: "SC-281", grupo: "Grande Florianópolis e vizinhas", local: "Rodovia SC-281 — Grande Florianópolis" },
  { id: "SC-407", nome: "SC-407", grupo: "Grande Florianópolis e vizinhas", local: "Rodovia SC-407 — Grande Florianópolis" },
  { id: "SC-410", nome: "SC-410", grupo: "Grande Florianópolis e vizinhas", local: "Rodovia SC-410 — Grande Florianópolis" }
];

/* Sentido por tipo de ordem de serviço. */
const SENTIDOS = {
  "fiscalizacao-velocidade": ["Bairro → Centro", "Centro → Bairro"],
      "reversao-sc405": [
      "Duas Pistas liberada sentido Centro",
      "Duas Pistas liberada sentido Bairro"
    ]
};

/* KM fixo da reversão da pista, conforme o sentido liberado. */
const KM_POR_SENTIDO = {
  "reversao-sc405": {
    "Duas Pistas liberada sentido Centro": "2,750",
    "Duas Pistas liberada sentido Bairro": "0,100"
  }
};

/* Agrupamento do dropdown de tipos. */
const GRUPOS = {
  "fiscalizacao-transito": "Fiscalização",
  "fiscalizacao-velocidade": "Fiscalização",
  "ronda-aeroporto": "Fiscalização",
  "ponto-p115": "Fiscalização",
  "presenca-ostensiva": "Prevenção",
  "sinistro-transito": "Sinistro",
  "reversao-sc405": "Operação de pista",
  "ponte-fechamento-manutencao": "Ponte Hercílio Luz",
  "ponte-fechamento-pedestres": "Ponte Hercílio Luz",
  "ponte-abertura": "Ponte Hercílio Luz",
  "apoio": "Apoio",
  "operacao": "Operação"
};

const $ = (id) => document.getElementById(id);

const el = {
  form: $("form"),
  titulo: $("titulo"),
  tituloNegrito: $("titulo-negrito"),
  data: $("data"),
  hora: $("hora"),
  incluirDataHora: $("incluir-data-hora"),
  viatura: $("viatura"),
  cardViatura: $("card-viatura"),
  viaturaDica: $("viatura-dica"),
  km: $("km"),
  tipo: $("tipo"),
  campoApoio: $("campo-apoio"),
  nomeApoio: $("nome-apoio"),
  rotuloNomeManual: $("rotulo-nome-manual"),
  sentido: $("sentido"),
  campoSentido: $("campo-sentido"),
  sinistro: $("sinistro"),
  campoSinistro: $("campo-sinistro"),
  rowLocal: $("row-local"),
  rodovia: $("rodovia"),
  campoLocal: $("campo-local"),
  cardObservacao: $("card-observacao"),
  local: $("local"),
  observacao: $("observacao"),
  chips: $("chips"),
  abordagensValor: $("abordagens-valor"),
  autosValor: $("autos-valor"),
  fotos: $("fotos"),
  dropzone: $("dropzone"),
  lista: $("fotos-lista"),
  vazio: $("fotos-vazio"),
  relatorio: $("relatorio"),
  btnGerar: $("btn-gerar"),
  btnWhats: $("btn-whatsapp"),
  btnZapFotos: $("btn-zap-fotos"),
  btnCopiar: $("btn-copiar"),
  btnPrevia: $("btn-previa"),
  previaZap: $("previa-zap"),
  previaTexto: $("previa-texto"),
  previaInfo: $("previa-info"),
  avisoZap: $("aviso-zap"),
  btnLimpar: $("btn-limpar"),
  btnImprimirTopo: $("btn-imprimir-topo")
};

let fotos = [];
let abordagens = 0;
let autos = 0;
let localEditado = false;
let enviandoZap = false;
let avisoTimer = null;
let mostrarPrevia = false;

/* ---------- utilidades ---------- */

const esc = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const dataBR = (iso) => {
  if (!iso) return "";
  const p = iso.split("-");
  if (p.length !== 3) return iso;
  return `${p[2]}/${p[1]}/${p[0]}`;
};

const agora = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return {
    data: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    hora: `${pad(d.getHours())}:${pad(d.getMinutes())}`
  };
};

/*
 * KM: no máximo 99,000 e sempre 3 casas depois da vírgula.
 * Mesma regra da versão Next (lib/formato.ts): ponto e vírgula são aceitos
 * como separador decimal; com os dois, a vírgula é o decimal e o ponto é
 * milhar; com um único ponto, ele é decimal (12.500 = 12,500).
 */
const formatarKm = (valor, completar) => {
  const bruto = String(valor == null ? "" : valor).trim();
  if (!bruto) return "";

  const entao = bruto.replace(/[^\d.,]/g, "");
  const temVirgula = entao.includes(",");
  const pontos = (entao.match(/\./g) || []).length;
  const normalizado =
    temVirgula || pontos > 1 ? entao.replace(/\./g, "") : entao.replace(/\./g, ",");

  const partes = normalizado.split(",");
  let inteiro = (partes[0] || "").replace(/^0+(?=\d)/, "");
  let decimal = partes.slice(1).join("").slice(0, 3);

  if (!inteiro && !decimal) return "";
  if (Number(inteiro || 0) > 99) return "99,000";
  if (inteiro === "99") decimal = "000";
  if (completar) decimal = (decimal + "000").slice(0, 3);
  if (!inteiro) inteiro = "0";
  if (decimal) return `${inteiro},${decimal}`;
  return partes.length > 1 ? `${inteiro},` : inteiro;
};

const kmAtual = () => formatarKm(el.km.value, true);

/* KM junto do local, numa frase só. Sem local, fica só "KM ...". */
const localComKm = (local, km) => {
  const l = String(local == null ? "" : local).trim();
  const k = String(km == null ? "" : km).trim();
  if (!k) return l;
  if (l.includes(k)) return l;
  if (!l) return `KM ${k}`;
  const sep = l.indexOf(",");
  return sep >= 0
    ? `${l.slice(0, sep).trim()}, KM ${k}, ${l.slice(sep + 1).trim()}`
    : `${l}, KM ${k}`;
};

const tipoAtual = () => TIPOS.find((t) => t.id === el.tipo.value) || TIPOS[0];

const sentidosDoTipo = () => SENTIDOS[tipoAtual().id] || null;

const sentidoAtual = () => (sentidosDoTipo() ? el.sentido.value : "");

const ehSinistro = () => tipoAtual().id === "sinistro-transito";

/* Presença ostensiva: local/observação fixos, sem campos editáveis. */
const ehFixo = () => !!tipoAtual().localObservacaoFixos;

const rodoviaAtual = () =>
  RODOVIAS.find((r) => r.id === (el.rodovia ? el.rodovia.value : "")) || RODOVIAS[5];

/* Local que vai no texto: no tipo fixo, o da rodovia escolhida. */
const localTexto = () =>
  ehFixo() ? rodoviaAtual().local : el.local.value.trim() || localDoTipo(tipoAtual());

/* Observação que vai no texto: no tipo fixo, a descrição do tipo. */
const observacaoTexto = () =>
  ehFixo() ? tipoAtual().obs || "" : observacaoFinal();

const sinistroAtual = () => (ehSinistro() ? el.sinistro.value : "");

/* Remove marcadores do WhatsApp (* _ ~ `) do texto livre digitado. */
const limparMarcacao = (s) => String(s == null ? "" : s).replace(/[*_~`]/g, "");

const tituloComNome = (prefixo, nome) => {
  const limpo = String(nome || "").trim().toUpperCase();
  return limpo ? `${prefixo} — ${limpo}` : prefixo;
};

const tituloTexto = () => {
  const t = tipoAtual();
  const base = limparMarcacao(
    el.titulo.value.trim() ||
      (t.id === "apoio"
        ? tituloComNome("APOIO", el.nomeApoio.value)
        : t.id === "operacao"
          ? tituloComNome("OPERAÇÃO", el.nomeApoio.value)
          : t.titulo || t.nome)
  ).toUpperCase();
  const sinistro = sinistroAtual();
  return sinistro ? `${base} — ${sinistro}`.toUpperCase() : base;
};

/* Local do tipo, com o KM no lugar do marcador {km}. */
const localDoTipo = (t) =>
  t.local.replace(/\{km\}/g, kmAtual() || "XX,XXX");

/* Card fixo: só o número da viatura, salvo neste aparelho. */
const CHAVE_VIATURA = "padrao-od:viatura";
const numeroViatura = (valor) => String(valor || "").replace(/\D/g, "").slice(0, 6);

function atualizarCardViatura() {
  const numero = numeroViatura(el.viatura.value);
  if (el.cardViatura) el.cardViatura.classList.toggle("vazia", !numero);
  if (el.viaturaDica) {
    el.viaturaDica.textContent = numero
      ? "Fixa neste aparelho — só altere ao trocar de viatura."
      : "Informe o número: ele fica fixo neste aparelho.";
  }
  return numero;
}

function salvarViatura() {
  const numero = atualizarCardViatura();
  try {
    if (numero) localStorage.setItem(CHAVE_VIATURA, numero);
    else localStorage.removeItem(CHAVE_VIATURA);
  } catch (e) {
    /* sem localStorage o card continua editável, só não persiste */
  }
}

function restaurarViatura() {
  try {
    el.viatura.value = numeroViatura(localStorage.getItem(CHAVE_VIATURA) || "");
  } catch (e) {
    /* idem */
  }
  atualizarCardViatura();
}

/* Viatura sempre com o prefixo PM-. */
const formatarViatura = (valor) => {
  const limpo = String(valor || "")
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, "")
    .replace(/^PM/, "");
  return limpo ? `PM-${limpo}` : "";
};

const viaturaTexto = () => {
  const v = formatarViatura(el.viatura.value);
  return v || "Não informada";
};

/* ---------- observação por toques (mesmas regras de lib/observacao.ts) ---------- */

const FRASES_RAPIDAS = [
  "Pista liberada.",
  "Trânsito fluindo normalmente.",
  "Sem alterações no local.",
  "Guincho acionado.",
  "Perícia no local.",
  "Relato policial posteriormente."
];

/* Checklist do sinistro: substitui as frases gerais nesse tipo. */
const CHECKLIST_SINISTRO = [
  "Vítima encaminhada ao hospital.",
  "Guincho acionado.",
  "Perícia no local.",
  "Pista interditada.",
  "Pista liberada.",
  "Relato policial posteriormente."
];

const limparEspacos = (texto) =>
  texto.replace(/\s+/g, " ").replace(/\s+([.,;])/g, "$1").trim();

const contemFrase = (texto, frase) =>
  limparEspacos(String(texto == null ? "" : texto)).includes(frase);

/* Tocar na frase acrescenta à observação; tocar de novo remove. */
const alternarFrase = (texto, frase) => {
  const atual = String(texto == null ? "" : texto);
  if (contemFrase(atual, frase)) {
    /* Remove só a frase, preservando as quebras de linha digitadas à mão. */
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

/* Frase dos contadores, ex.: "12 abordagens, 3 autos de infração lavrados." */
const fraseContadores = () => {
  const partes = [];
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

/* Observação final: texto digitado/chips + frase dos contadores. */
const observacaoFinal = () =>
  [el.observacao.value.trim(), fraseContadores()].filter(Boolean).join(" ");

function renderChips() {
  const frases = ehSinistro() ? CHECKLIST_SINISTRO : FRASES_RAPIDAS;
  el.chips.setAttribute(
    "aria-label",
    ehSinistro() ? "Checklist do sinistro" : "Frases rápidas"
  );
  el.chips.innerHTML = "";
  frases.forEach((frase) => {
    const ativa = contemFrase(el.observacao.value, frase);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip${ativa ? " ativo" : ""}`;
    btn.setAttribute("aria-pressed", String(ativa));
    btn.textContent = frase.replace(/\.$/, "");
    btn.addEventListener("click", () => {
      el.observacao.value = alternarFrase(el.observacao.value, frase);
      renderChips();
      el.relatorio.hidden = true;
      atualizarPrevia();
    });
    el.chips.appendChild(btn);
  });
}

function renderContadores() {
  el.abordagensValor.textContent = String(abordagens);
  el.autosValor.textContent = String(autos);
  $("abordagens-menos").disabled = abordagens === 0;
  $("autos-menos").disabled = autos === 0;
}

function zerarContadores() {
  abordagens = 0;
  autos = 0;
  renderContadores();
}

/* ---------- inicialização ---------- */

function preencherTipos() {
  const grupos = [];
  TIPOS.forEach((t) => {
    const nome = GRUPOS[t.id] || "Outros";
    let grupo = grupos.find((g) => g.nome === nome);
    if (!grupo) {
      grupo = { nome, itens: [] };
      grupos.push(grupo);
    }
    grupo.itens.push(t);
  });

  el.tipo.innerHTML = grupos
    .map(
      (g) =>
        `<optgroup label="${esc(g.nome)}">` +
        g.itens
          .map((t) => `<option value="${t.id}">${esc(t.nome)}</option>`)
          .join("") +
        `</optgroup>`
    )
    .join("");
}

/* Atalhos por tipo: acesso rápido e ?tipo= da tela inicial. */
function renderAtalhos() {
  document.querySelectorAll(".atalho").forEach((btn) => {
    const ativo =
      btn.dataset.tipo === el.tipo.value &&
      (!btn.dataset.sentido || btn.dataset.sentido === el.sentido.value);
    btn.classList.toggle("ativo", ativo);
    btn.setAttribute("aria-pressed", String(ativo));
  });
}

/* Atalho fixo: tipo + sentido já selecionado (ex.: reversão Centro/Bairro). */
function aplicarAtalho(tipoId, sentido) {
  el.tipo.value = tipoId;
  aplicarTipo();
  if (sentido && sentidosDoTipo()?.includes(sentido)) {
    el.sentido.value = sentido;
    aplicarKmDoSentido();
    if (!localEditado) el.local.value = localDoTipo(tipoAtual());
  }
  renderAtalhos();
  atualizarPrevia();
}

function preencherRodovias() {
  if (!el.rodovia) return;
  const grupos = [];
  RODOVIAS.forEach((r) => {
    let grupo = grupos.find((g) => g.nome === r.grupo);
    if (!grupo) {
      grupo = { nome: r.grupo, itens: [] };
      grupos.push(grupo);
    }
    grupo.itens.push(r);
  });
  el.rodovia.innerHTML = grupos
    .map(
      (g) =>
        `<optgroup label="${esc(g.nome)}">` +
        g.itens
          .map((r) => `<option value="${r.id}">${esc(r.nome)}</option>`)
          .join("") +
        `</optgroup>`
    )
    .join("");
}

function iniciar() {
  restaurarViatura();
  preencherTipos();
  preencherRodovias();

  const a = agora();
  el.data.value = a.data;
  el.hora.value = a.hora;

  const params = new URLSearchParams(window.location.search);
  const tipoAtalho = params.get("tipo");
  if (tipoAtalho && TIPOS.some((t) => t.id === tipoAtalho)) {
    aplicarAtalho(tipoAtalho, params.get("sentido") || "");
  } else {
    aplicarTipo(true);
    renderAtalhos();
  }
}

function preencherSentidos() {
  const sentidos = sentidosDoTipo();
  if (!sentidos) return;
  el.sentido.innerHTML = sentidos
    .map((s) => `<option value="${esc(s)}">${esc(s)}</option>`)
    .join("");
}

/* Na reversão da pista, o KM vem do sentido escolhido. */
function aplicarKmDoSentido() {
  const mapa = KM_POR_SENTIDO[tipoAtual().id];
  if (!mapa) return;
  const km = mapa[el.sentido.value];
  if (km) el.km.value = formatarKm(km, true);
}

function aplicarTipo() {
  const t = tipoAtual();
  if (el.campoApoio) {
    const manual = t.id === "apoio" || t.id === "operacao";
    el.campoApoio.hidden = !manual;
    if (manual && el.rotuloNomeManual) {
      el.rotuloNomeManual.textContent =
        t.id === "apoio" ? "Nome do apoio" : "Nome da operação";
      el.nomeApoio.placeholder =
        t.id === "apoio"
          ? "EX.: MANUTENÇÃO DA PONTE, EVENTO"
          : "EX.: LEI SECA, RADAR MÓVEL, BLITZ";
    }
  }
  el.observacao.value = t.obs || "";
  if (el.rodovia) el.rodovia.value = t.rodovia || "SC-405";
  if (el.campoLocal) el.campoLocal.hidden = !!t.localObservacaoFixos;
  if (el.cardObservacao) el.cardObservacao.hidden = !!t.localObservacaoFixos;
  if (t.localObservacaoFixos) {
    // Formato fixo: título em negrito, sem data/hora na mensagem.
    el.tituloNegrito.checked = true;
    el.incluirDataHora.checked = false;
  }
  zerarContadores();
  renderChips();
  localEditado = false;
  const comSentido = !!sentidosDoTipo();
  if (comSentido) {
    preencherSentidos();
    aplicarKmDoSentido();
  }
  el.local.value = localDoTipo(t);
  el.campoSentido.hidden = !comSentido;
  el.campoSinistro.hidden = !ehSinistro();
  el.rowLocal.classList.toggle("com-sentido", comSentido || ehSinistro());
  el.relatorio.hidden = true;
}

/* Título sempre em caixa alta, mantendo o cursor no lugar. */
function normalizarTitulo() {
  const pos = el.titulo.selectionStart;
  const alto = el.titulo.value.toUpperCase();
  if (alto !== el.titulo.value) {
    el.titulo.value = alto;
    try {
      el.titulo.setSelectionRange(pos, pos);
    } catch (e) {
      /* alguns navegadores recusam com o campo sem foco */
    }
  }
  el.relatorio.hidden = true;
}

/* ---------- fotos ---------- */

function adicionarFotos(files) {
  const lista = Array.from(files || []).filter((f) => f.type.startsWith("image/"));
  if (!lista.length) return;

  lista.forEach((file) => {
    const leitor = new FileReader();
    leitor.onload = () => {
      fotos.push({
        id: `f${Date.now()}${Math.random().toString(16).slice(2)}`,
        nome: file.name,
        src: leitor.result
      });
      renderFotos();
      atualizarPrevia();
      // A foto pode terminar de carregar depois de o relatório ser gerado;
      // nesse caso o relatório antigo não pode continuar valendo.
      el.relatorio.hidden = true;
    };
    leitor.onerror = () => {
      mostrarAvisoZap(`Não foi possível ler a foto “${file.name}”. Tente anexar de novo.`);
    };
    leitor.readAsDataURL(file);
  });
  el.relatorio.hidden = true;
}

function renderFotos() {
  el.lista.innerHTML = "";
  fotos.forEach((f, i) => {
    const fig = document.createElement("figure");
    fig.className = "foto";

    const img = document.createElement("img");
    img.src = f.src;
    img.alt = f.nome;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "remover";
    btn.title = "Remover foto";
    btn.setAttribute("aria-label", `Remover foto ${i + 1}`);
    btn.textContent = "×";
    btn.addEventListener("click", () => {
      fotos = fotos.filter((x) => x.id !== f.id);
      renderFotos();
      atualizarPrevia();
      el.relatorio.hidden = true;
    });

    const cap = document.createElement("figcaption");
    cap.textContent = `Foto ${i + 1}`;

    fig.append(img, btn, cap);
    el.lista.appendChild(fig);
  });

  el.vazio.hidden = fotos.length > 0;
}

/* ---------- relatório ---------- */

function gerarRelatorio(ev) {
  if (ev) ev.preventDefault();

  const t = tipoAtual();
  const titulo = tituloTexto();
  const local = localComKm(localTexto(), kmAtual());
  const viatura = viaturaTexto();
  const sentido = sentidoAtual();
  const observacao = observacaoTexto();
  const presenca = ehFixo();
  const negrito = el.tituloNegrito.checked;
  const geradoEm = new Date().toLocaleString("pt-BR");

  const galeria = fotos.length
    ? `<h3>Registro fotográfico (${fotos.length})</h3>
       <div class="galeria">
         ${fotos
           .map(
             (f, i) =>
               `<figure><img src="${f.src}" alt="${esc(f.nome)}" /><figcaption>Foto ${i + 1}</figcaption></figure>`
           )
           .join("")}
       </div>`
    : `<h3>Registro fotográfico</h3><p class="hint">Nenhuma foto anexada.</p>`;

  el.relatorio.innerHTML = `
    <div class="report-head">
      <div>
        <h2 class="report-title ${negrito ? "titulo-forte" : "titulo-leve"}">${esc(titulo)}</h2>
        ${presenca ? "" : `<p class="sub">${esc(t.nome)}</p>`}
      </div>
    </div>

    ${presenca
      ? `<div class="body report-linhas">
           <p><strong>VIATURA:</strong> ${esc(viatura)}</p>
           ${local ? `<p><strong>LOCAL:</strong> ${esc(local)}</p>` : ""}
           ${observacao ? `<p>${esc(observacao)}</p>` : ""}
         </div>`
      : `<dl class="meta">
      <div><dt>Data</dt><dd>${esc(dataBR(el.data.value)) || "—"}</dd></div>
      ${el.hora.value ? `<div><dt>Hora de início</dt><dd>${esc(el.hora.value)}</dd></div>` : ""}
      <div><dt>Viatura</dt><dd>${esc(viatura)}</dd></div>
      ${local ? `<div><dt>Local</dt><dd>${esc(local)}</dd></div>` : ""}
      ${sentido ? `<div><dt>Sentido</dt><dd>${esc(sentido)}</dd></div>` : ""}
      ${sinistroAtual() ? `<div><dt>Sinistro</dt><dd>${esc(sinistroAtual())}</dd></div>` : ""}
    </dl>

    ${observacao ? `<h3>Observação</h3><div class="body">${esc(observacao)}</div>` : ""}`}

    ${galeria}

    <div class="assinatura">
      <div>${esc(viatura)}<br />Viatura / equipe de fiscalização</div>
      <div>Supervisão / coordenação</div>
    </div>

    <p class="report-foot">Documento gerado em ${esc(geradoEm)}.</p>
  `;

  el.relatorio.hidden = false;
  el.relatorio.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- compartilhar ---------- */

function mensagemWhatsApp() {
  const t = tipoAtual();
  const titulo = tituloTexto();
  const cabecalho = el.tituloNegrito.checked ? `*${titulo}*` : titulo;
  const local = localComKm(limparMarcacao(localTexto()), kmAtual());
  const sentido = sentidoAtual();
  const observacao = limparMarcacao(observacaoTexto());

  const linhas = [cabecalho];

  if (el.incluirDataHora.checked) {
    linhas.push(`*DATA:* ${dataBR(el.data.value) || "—"}`);
    if (el.hora.value) linhas.push(`*HORA:* ${el.hora.value}`);
  }

  linhas.push(`*VIATURA:* ${viaturaTexto()}`);

  // Em todos os tipos: KM junto do local, numa frase só, sem linha separada.
  // O local vem antes do sentido (ex.: fiscalização de velocidade).
  // No sinistro (modelo fixo), a observação vai em negrito, em frase separada
  // logo depois do local.
  if (local) {
    const texto = ehSinistro() && observacao ? `${local},` : local;
    linhas.push(`*LOCAL:* ${texto}`);
  }

  if (sentido) linhas.push(`*SENTIDO:* ${sentido}`);

  if (ehSinistro()) {
    if (observacao) linhas.push(`*${observacao}*`);
  } else if (observacao && ehFixo()) {
    // Presença ostensiva: só a descrição fixa, sem o rótulo "OBSERVAÇÃO:".
    linhas.push(observacao);
  } else if (observacao) {
    linhas.push(`*OBSERVAÇÃO:* ${observacao}`);
  }

  return linhas.join("\n");
}

/* ---------- compartilhar no WhatsApp ---------- */

const MAX_LADO_FOTO = 1600;

function mostrarAvisoZap(texto) {
  el.avisoZap.textContent = texto;
  el.avisoZap.hidden = false;
  if (avisoTimer) clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => {
    el.avisoZap.hidden = true;
  }, 7000);
}

function atualizarPrevia() {
  if (!mostrarPrevia) return;
  const texto = mensagemWhatsApp();
  el.previaTexto.textContent = texto;
  el.previaInfo.textContent =
    `${texto.length} caracteres` +
    (fotos.length ? ` · ${fotos.length} foto(s) anexada(s)` : " · sem fotos");
}

function alternarPrevia() {
  mostrarPrevia = !mostrarPrevia;
  el.previaZap.hidden = !mostrarPrevia;
  el.btnPrevia.setAttribute("aria-expanded", String(mostrarPrevia));
  el.btnPrevia.textContent = mostrarPrevia ? "Ocultar prévia" : "Ver prévia da mensagem";
  if (mostrarPrevia) atualizarPrevia();
}

/*
 * Converte a foto para envio: lado maior até 1600px, JPEG.
 * Nunca devolve a foto original: o arquivo da câmera pode carregar
 * metadados EXIF (GPS, aparelho, horário) e a passagem pelo canvas é o
 * que remove esses dados. Se a conversão falhar, rejeita e o envio cai
 * para só texto, avisando para anexar as fotos na conversa.
 */
function fotoParaShare(foto, indice) {
  const nomeBase = `foto-${indice + 1}`;

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const largura = img.naturalWidth || img.width;
      const altura = img.naturalHeight || img.height;
      if (!largura || !altura) {
        reject(new Error("Não foi possível ler a foto."));
        return;
      }
      const escala = Math.min(1, MAX_LADO_FOTO / Math.max(largura, altura));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(largura * escala));
      canvas.height = Math.max(1, Math.round(altura * escala));
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Não foi possível preparar a foto para envio."));
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(new File([blob], `${nomeBase}.jpg`, { type: "image/jpeg" }));
        } else {
          reject(new Error("Não foi possível preparar a foto para envio."));
        }
      }, "image/jpeg", 0.85);
    };
    img.onerror = () => reject(new Error("Não foi possível ler a foto."));
    img.src = foto.src;
  });
}

/* Copia texto para a área de transferência (com reserva para navegadores antigos). */
async function copiarTexto(texto) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(texto);
      return true;
    }
  } catch (e) {
    /* segue para a reserva */
  }
  try {
    const area = document.createElement("textarea");
    area.value = texto;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch (e) {
    return false;
  }
}

/* Compartilha pelo menu nativo. Retorna "compartilhado", "cancelado" ou "indisponivel". */
async function compartilharNativo(texto, titulo) {
  if (!("share" in navigator)) return "indisponivel";
  const pode = (data) => typeof navigator.canShare !== "function" || navigator.canShare(data);

  try {
    if (fotos.length) {
      const arquivos = await Promise.all(fotos.map((f, i) => fotoParaShare(f, i)));
      if (pode({ files: arquivos })) {
        await navigator.share({ title: titulo, text: texto, files: arquivos });
        return "compartilhado";
      }
      if (pode({ text: texto })) {
        await navigator.share({ title: titulo, text: texto });
        return "compartilhado";
      }
      return "indisponivel";
    }

    if (pode({ text: texto })) {
      await navigator.share({ title: titulo, text: texto });
      return "compartilhado";
    }
    return "indisponivel";
  } catch (erro) {
    return erro && erro.name === "AbortError" ? "cancelado" : "indisponivel";
  }
}

async function compartilhar() {
  if (enviandoZap) return;
  enviandoZap = true;
  el.btnWhats.disabled = true;
  el.btnZapFotos.disabled = true;
  el.btnZapFotos.textContent = "Preparando envio…";
  el.avisoZap.hidden = true;

  try {
    const texto = mensagemWhatsApp();
    const resultado = await compartilharNativo(texto, tituloTexto());

    if (resultado === "cancelado") {
      mostrarAvisoZap("Compartilhamento cancelado. Nada foi enviado.");
      return;
    }
    if (resultado === "compartilhado") return;

    const nova = window.open(
      `https://wa.me/?text=${encodeURIComponent(texto)}`,
      "_blank"
    );
    if (nova && !nova.closed && fotos.length) {
      mostrarAvisoZap("Abri o WhatsApp só com o texto. Anexe as fotos na conversa.");
    }
    if (!nova || nova.closed) {
      const copiou = await copiarTexto(texto);
      mostrarAvisoZap(
        copiou
          ? "O navegador bloqueou a abertura do WhatsApp, mas o texto foi copiado. Cole na conversa e anexe as fotos."
          : "O navegador bloqueou a abertura do WhatsApp. Toque em “Copiar texto”, cole na conversa e anexe as fotos."
      );
    }
  } finally {
    enviandoZap = false;
    el.btnWhats.disabled = false;
    el.btnZapFotos.disabled = false;
    el.btnZapFotos.textContent = "Enviar no WhatsApp com fotos";
  }
}

async function copiarMensagem() {
  const copiou = await copiarTexto(mensagemWhatsApp());
  mostrarAvisoZap(
    copiou
      ? "Texto copiado. Cole na conversa do WhatsApp e anexe as fotos."
      : "Não foi possível copiar automaticamente. Abra a prévia, selecione o texto e copie."
  );
}

function limparTudo() {
  el.form.reset();
  // A viatura do card fixo não é apagada: só muda ao trocar de viatura.
  restaurarViatura();
  const a = agora();
  el.data.value = a.data;
  el.hora.value = a.hora;
  el.tituloNegrito.checked = true;
  el.incluirDataHora.checked = true;
  localEditado = false;
  fotos = [];
  aplicarTipo(true);
  renderAtalhos();
  renderFotos();
  el.relatorio.hidden = true;
  el.relatorio.innerHTML = "";
  el.avisoZap.hidden = true;
  if (mostrarPrevia) alternarPrevia();
}

/* ---------- eventos ---------- */

el.tipo.addEventListener("change", () => {
  aplicarTipo();
  renderAtalhos();
});
document.querySelectorAll(".atalho").forEach((btn) => {
  btn.addEventListener("click", () =>
    aplicarAtalho(btn.dataset.tipo, btn.dataset.sentido || "")
  );
});

if (el.rodovia) {
  el.rodovia.addEventListener("change", () => {
    localEditado = false;
    el.local.value = rodoviaAtual().local;
    el.km.value = "";
    el.relatorio.hidden = true;
    atualizarPrevia();
  });
}

el.sentido.addEventListener("change", () => {
  aplicarKmDoSentido();
  renderAtalhos();
  if (!localEditado) el.local.value = localDoTipo(tipoAtual());
  el.relatorio.hidden = true;
});

function atualizarLocalComKm() {
  if (!localEditado) el.local.value = localDoTipo(tipoAtual());
}

el.km.addEventListener("input", () => {
  const formatado = formatarKm(el.km.value, false);
  if (formatado !== el.km.value) el.km.value = formatado;
  atualizarLocalComKm();
  el.relatorio.hidden = true;
});
el.km.addEventListener("blur", () => {
  el.km.value = formatarKm(el.km.value, true);
  atualizarLocalComKm();
});

el.local.addEventListener("input", () => {
  localEditado = true;
});

el.viatura.addEventListener("input", () => {
  const numero = numeroViatura(el.viatura.value);
  if (numero !== el.viatura.value) el.viatura.value = numero;
  salvarViatura();
  el.relatorio.hidden = true;
});
el.viatura.addEventListener("focus", () => el.viatura.select());

el.titulo.addEventListener("input", normalizarTitulo);
el.tituloNegrito.addEventListener("change", () => {
  el.relatorio.hidden = true;
});

["local", "data", "hora", "viatura", "sentido", "sinistro", "observacao", "nomeApoio"].forEach((k) => {
  el[k].addEventListener("input", () => {
    el.relatorio.hidden = true;
    atualizarPrevia();
  });
  el[k].addEventListener("change", () => {
    el.relatorio.hidden = true;
    atualizarPrevia();
  });
});

el.fotos.addEventListener("change", (e) => {
  adicionarFotos(e.target.files);
  e.target.value = "";
});

el.dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  el.dropzone.classList.add("over");
});
el.dropzone.addEventListener("dragleave", () => el.dropzone.classList.remove("over"));
el.dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  el.dropzone.classList.remove("over");
  adicionarFotos(e.dataTransfer.files);
});

/* Contadores de abordagens e autos: viram frase na observação. */
[
  ["abordagens-menos", () => (abordagens = Math.max(0, abordagens - 1))],
  ["abordagens-mais", () => (abordagens = Math.min(999, abordagens + 1))],
  ["autos-menos", () => (autos = Math.max(0, autos - 1))],
  ["autos-mais", () => (autos = Math.min(999, autos + 1))]
].forEach(([id, mudar]) => {
  $(id).addEventListener("click", () => {
    mudar();
    renderContadores();
    el.relatorio.hidden = true;
    atualizarPrevia();
  });
});

/* Digitar na observação pode ligar/desligar o destaque dos chips. */
el.observacao.addEventListener("input", renderChips);

el.form.addEventListener("submit", gerarRelatorio);
el.btnWhats.addEventListener("click", compartilhar);
el.btnZapFotos.addEventListener("click", compartilhar);
el.btnCopiar.addEventListener("click", copiarMensagem);
el.btnPrevia.addEventListener("click", alternarPrevia);
el.btnLimpar.addEventListener("click", limparTudo);
el.btnImprimirTopo.addEventListener("click", () => {
  if (el.relatorio.hidden) gerarRelatorio();
  window.print();
});

renderFotos();
iniciar();

/* PWA: registra o service worker para abrir e funcionar offline. */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {
    /* sem service worker o app continua funcionando online */
  });
}

/* Botão "Instalar app": Android/Chrome abre a instalação nativa;
   iPhone/Safari mostra o passo a passo. Já instalado, o botão some. */
(function instalarPwa() {
  const btn = $("btn-instalar");
  const dica = $("instalar-dica");
  if (!btn || !dica) return;

  const jaInstalado =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  if (jaInstalado) {
    btn.hidden = true;
    return;
  }

  let eventoInstalar = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    eventoInstalar = e;
  });
  window.addEventListener("appinstalled", () => {
    btn.hidden = true;
    dica.hidden = true;
    eventoInstalar = null;
  });

  btn.addEventListener("click", async () => {
    if (eventoInstalar) {
      await eventoInstalar.prompt();
      const escolha = await eventoInstalar.userChoice;
      if (escolha.outcome === "accepted") btn.hidden = true;
      eventoInstalar = null;
      return;
    }
    const ehIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    dica.textContent = ehIos
      ? "No Safari, toque em Compartilhar (⬆️) e depois em “Adicionar à Tela de Início”."
      : "Abra o menu do navegador (⋮) e toque em “Instalar app” ou “Adicionar à tela inicial”.";
    dica.hidden = !dica.hidden;
  });
})();
