"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  GRUPOS,
  GRUPOS_RODOVIAS,
  RODOVIAS,
  TIPOS,
  type DadosRelatorio,
  type Foto,
  type TipoOrdem
} from "@/lib/tipos";
import {
  agora,
  dataBR,
  formatarKm,
  formatarViatura,
  numeroViatura,
  tituloApoio,
  tituloOperacao
} from "@/lib/formato";
import { linkWaMe, montarMensagem } from "@/lib/whatsapp";
import {
  CHECKLIST_SINISTRO,
  FRASES_RAPIDAS,
  alternarFrase,
  contemFrase,
  observacaoFinal
} from "@/lib/observacao";
import { compartilharComFotos, copiarTexto } from "@/lib/compartilha";
import { ATALHOS_TIPO, atalhoDaUrl } from "@/lib/atalhos";
import Relatorio from "./Relatorio";
import InstalarApp from "./InstalarApp";

const TIPO_INICIAL: TipoOrdem = TIPOS[0];

/** Card fixo: o número da viatura fica salvo neste aparelho. */
const CHAVE_VIATURA = "padrao-od:viatura";

const novoId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `f${Date.now()}${Math.random().toString(16).slice(2)}`;

export default function Formulario() {
  const [tipoId, setTipoId] = useState(TIPO_INICIAL.id);
  const tipo = TIPOS.find((t) => t.id === tipoId) ?? TIPO_INICIAL;

  const [titulo, setTitulo] = useState("");
  const [nomeApoio, setNomeApoio] = useState("");
  const [nomeOperacao, setNomeOperacao] = useState("");
  const [tituloNegrito, setTituloNegrito] = useState(true);
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [viatura, setViatura] = useState("");
  const [km, setKm] = useState("");
  const [sentido, setSentido] = useState("");
  const [gravidade, setGravidade] = useState("");
  const [rodoviaId, setRodoviaId] = useState(TIPO_INICIAL.rodovia ?? "SC-405");
  const [local, setLocal] = useState(TIPO_INICIAL.local);
  const [observacao, setObservacao] = useState(TIPO_INICIAL.obs ?? "");
  const [abordagens, setAbordagens] = useState(0);
  const [autos, setAutos] = useState(0);
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [incluirDataHora, setIncluirDataHora] = useState(true);
  const [relatorio, setRelatorio] = useState<DadosRelatorio | null>(null);
  const [arrastando, setArrastando] = useState(false);
  const [mostrarPrevia, setMostrarPrevia] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [avisoZap, setAvisoZap] = useState("");

  const refRelatorio = useRef<HTMLDivElement | null>(null);
  const refFotos = useRef<HTMLInputElement | null>(null);
  const refEnvio = useRef(false);
  const refAviso = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const a = agora();
    setData(a.data);
    setHora(a.hora);
    try {
      const salva = window.localStorage.getItem(CHAVE_VIATURA);
      if (salva) setViatura(numeroViatura(salva));
    } catch {
      /* sem localStorage o card continua editável, só não persiste */
    }
    // Atalho da tela inicial: /?tipo=sinistro-transito já abre no tipo.
    const atalho = atalhoDaUrl(window.location.search);
    if (atalho) trocarTipo(atalho.tipoId, atalho.sentido);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function trocarViatura(valor: string) {
    const numero = numeroViatura(valor);
    setViatura(numero);
    setRelatorio(null);
    try {
      if (numero) window.localStorage.setItem(CHAVE_VIATURA, numero);
      else window.localStorage.removeItem(CHAVE_VIATURA);
    } catch {
      /* idem: não bloqueia o preenchimento */
    }
  }

  useEffect(() => {
    if (relatorio) {
      refRelatorio.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [relatorio]);

  const tituloTexto = (
    titulo.trim() ||
    (tipo.id === "apoio"
      ? tituloApoio(nomeApoio)
      : tipo.id === "operacao"
        ? tituloOperacao(nomeOperacao)
        : tipo.titulo || tipo.nome)
  ).toUpperCase();
  const viaturaTexto = formatarViatura(viatura) || "Não informada";
  // Linha do compartilhamento nativo: título + gravidade, como no WhatsApp.
  const tituloShare = tipo.gravidades
    ? `${tituloTexto} — ${gravidade}`.toUpperCase()
    : tituloTexto;
  const mensagemAtual = montarMensagem(montarDados());
  const linkWhatsApp = linkWaMe(mensagemAtual);

  function mostrarAvisoZap(texto: string) {
    setAvisoZap(texto);
    if (refAviso.current) clearTimeout(refAviso.current);
    refAviso.current = setTimeout(() => setAvisoZap(""), 7000);
  }

  function trocarTipo(id: string, sentidoFixo = "") {
    const novo = TIPOS.find((t) => t.id === id) ?? TIPO_INICIAL;
    setTipoId(id);
    setLocal(novo.local);
    setObservacao(novo.obs ?? "");
    setAbordagens(0);
    setAutos(0);
    const primeiroSentido =
      sentidoFixo && novo.sentidos?.includes(sentidoFixo)
        ? sentidoFixo
        : (novo.sentidos?.[0] ?? "");
    setSentido(primeiroSentido);
    setGravidade(novo.gravidades?.[0] ?? "");
    setRodoviaId(novo.rodovia ?? "SC-405");
    if (novo.localObservacaoFixos) {
      // Formato fixo da presença ostensiva: título em negrito, sem data/hora.
      setTituloNegrito(true);
      setIncluirDataHora(false);
    }
    if (novo.kmPorSentido) {
      setKm(formatarKm(novo.kmPorSentido[primeiroSentido] ?? "", true));
    } else {
      setKm("");
    }
    setRelatorio(null);
  }

  function trocarRodovia(id: string) {
    setRodoviaId(id);
    const rodovia = RODOVIAS.find((r) => r.id === id);
    if (rodovia) setLocal(rodovia.local);
    setKm("");
    setRelatorio(null);
  }

  function trocarSentido(valor: string) {
    setSentido(valor);
    const kmSentido = tipo.kmPorSentido?.[valor];
    if (kmSentido) setKm(formatarKm(kmSentido, true));
    setRelatorio(null);
  }

  function adicionarFotos(arquivos: FileList | null) {
    if (!arquivos) return;
    Array.from(arquivos)
      .filter((arquivo) => arquivo.type.startsWith("image/"))
      .forEach((arquivo) => {
        const leitor = new FileReader();
        leitor.onload = () => {
          const src = String(leitor.result);
          setFotos((atuais) => [...atuais, { id: novoId(), nome: arquivo.name, src }]);
          // A foto pode terminar de carregar depois de o relatório ser gerado;
          // nesse caso o relatório antigo não pode continuar valendo.
          setRelatorio(null);
        };
        leitor.onerror = () => {
          mostrarAvisoZap(`Não foi possível ler a foto “${arquivo.name}”. Tente anexar de novo.`);
        };
        leitor.readAsDataURL(arquivo);
      });
    setRelatorio(null);
  }

  function montarDados(): DadosRelatorio {
    // Presença ostensiva: local montado da rodovia escolhida (+ KM na
    // mensagem) e observação fixa do tipo, sem campos editáveis.
    const fixo = !!tipo.localObservacaoFixos;
    const rodovia = RODOVIAS.find((r) => r.id === rodoviaId);
    return {
      tipoId: tipo.id,
      titulo: tituloTexto,
      tituloNegrito,
      tipoNome: tipo.nome,
      incluirDataHora,
      data,
      hora,
      viatura: viaturaTexto,
      km: formatarKm(km, true),
      sentido: tipo.sentidos ? sentido : "",
      sinistro: tipo.gravidades ? gravidade : "",
      local: fixo ? (rodovia?.local ?? tipo.local) : local.trim(),
      observacao: fixo
        ? (tipo.obs ?? "")
        : observacaoFinal(observacao, abordagens, autos),
      geradoEm: new Date().toLocaleString("pt-BR"),
      fotos
    };
  }

  function gerar(ev?: FormEvent) {
    ev?.preventDefault();
    setRelatorio(montarDados());
  }

  async function compartilhar() {
    if (refEnvio.current) return;
    refEnvio.current = true;
    setEnviando(true);
    setAvisoZap("");
    try {
      const dados = montarDados();
      const texto = montarMensagem(dados);
      const resultado = await compartilharComFotos(texto, tituloShare, dados.fotos || fotos);

      if (resultado === "compartilhado") return;
      if (resultado === "cancelado") {
        // O usuário fechou a folha nativa — não abre nada à força.
        mostrarAvisoZap("Compartilhamento cancelado. Nada foi enviado.");
        return;
      }

      // Reserva: abre o WhatsApp só com o texto; se o navegador bloquear a
      // aba, copia o texto. As fotos não vão nesse caminho, então avisa.
      const nova = window.open(linkWaMe(texto), "_blank");
      if (nova && !nova.closed && fotos.length) {
        mostrarAvisoZap("Abri o WhatsApp só com o texto. Anexe as fotos na conversa.");
      }
      if (!nova || nova.closed || typeof nova.closed === "undefined") {
        const copiou = await copiarTexto(texto);
        mostrarAvisoZap(
          copiou
            ? "O navegador bloqueou a abertura do WhatsApp, mas o texto foi copiado. Cole na conversa e anexe as fotos."
            : "O navegador bloqueou a abertura do WhatsApp. Toque em “Copiar texto”, cole na conversa e anexe as fotos."
        );
      }
    } finally {
      refEnvio.current = false;
      setEnviando(false);
    }
  }

  async function copiarMensagem() {
    const copiou = await copiarTexto(montarMensagem(montarDados()));
    mostrarAvisoZap(
      copiou
        ? "Texto copiado. Cole na conversa do WhatsApp e anexe as fotos."
        : "Não foi possível copiar automaticamente. Abra a prévia, selecione o texto e copie."
    );
  }

  function limpar() {
    const a = agora();
    setTipoId(TIPO_INICIAL.id);
    setTitulo("");
    setNomeApoio("");
    setNomeOperacao("");
    setTituloNegrito(true);
    setData(a.data);
    setHora(a.hora);
    // A viatura do card fixo não é apagada: só muda ao trocar de viatura.
    setKm("");
    setSentido("");
    setGravidade("");
    setRodoviaId(TIPO_INICIAL.rodovia ?? "SC-405");
    setLocal(TIPO_INICIAL.local);
    setObservacao(TIPO_INICIAL.obs ?? "");
    setAbordagens(0);
    setAutos(0);
    setFotos([]);
    setIncluirDataHora(true);
    setRelatorio(null);
    setMostrarPrevia(false);
    setAvisoZap("");
  }

  return (
    <>
      <header className="topo no-print">
        <div className="topo-inner">
          <div className="marca">
            <span className="marca-selo">OD</span>
            <div className="marca-txt">
              <strong>PADRAO-OD</strong>
              <span>Relatório de Ordem de Serviço — SC-405</span>
            </div>
          </div>
          <span className="topo-tag">Fiscalização de trânsito</span>
          <InstalarApp />
        </div>
      </header>

      <main className="wrap">
        <p className="intro no-print">
          Preencha os dados, anexe as fotos e gere o relatório. O texto do WhatsApp sai pronto
          para a conversa ou o grupo.
        </p>

        <form className="layout no-print" onSubmit={gerar} noValidate>
          <section className={`cartao cartao-viatura${viatura ? "" : " vazia"}`}>
            <div className="viatura-txt">
              <strong>Viatura</strong>
              <span>
                {viatura
                  ? "Fixa neste aparelho — só altere ao trocar de viatura."
                  : "Informe o número: ele fica fixo neste aparelho."}
              </span>
            </div>
            <label className="viatura-fixa">
              <span aria-hidden="true">PM-</span>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={viatura}
                onChange={(ev) => trocarViatura(ev.target.value)}
                onFocus={(ev) => ev.target.select()}
                placeholder="0000"
                autoComplete="off"
                maxLength={6}
                aria-label="Número da viatura"
              />
            </label>
          </section>

          <nav className="atalhos" aria-label="Acesso rápido por tipo">
            {ATALHOS_TIPO.map((atalho) => {
              const ativo =
                tipoId === atalho.tipoId &&
                (!atalho.sentido || sentido === atalho.sentido);
              return (
                <button
                  key={atalho.nome}
                  type="button"
                  className={`atalho${ativo ? " ativo" : ""}`}
                  aria-pressed={ativo}
                  onClick={() => trocarTipo(atalho.tipoId, atalho.sentido)}
                >
                  {atalho.nome}
                </button>
              );
            })}
          </nav>

          <section className="cartao">
            <h2>
              <span className="num">1</span>Identificação
            </h2>

            <label className="campo">
              <span>Título do relatório</span>
              <div className="linha-titulo">
                <input
                  className="titulo-input"
                  type="text"
                  value={titulo}
                  onChange={(ev) => {
                    setTitulo(ev.target.value.toUpperCase());
                    setRelatorio(null);
                  }}
                  placeholder="EX.: OPERAÇÃO P115 — ACESSO SC-405"
                  autoComplete="off"
                  maxLength={90}
                />
                <label className="check" title="Título em negrito no relatório e no WhatsApp">
                  <input
                    type="checkbox"
                    checked={tituloNegrito}
                    onChange={(ev) => {
                      setTituloNegrito(ev.target.checked);
                      setRelatorio(null);
                    }}
                  />
                  <span>Negrito</span>
                </label>
              </div>
            </label>

            <div className="grid grid-data-hora">
              <label className="campo">
                <span>Data</span>
                <input
                  type="date"
                  value={data}
                  onChange={(ev) => {
                    setData(ev.target.value);
                    setRelatorio(null);
                  }}
                />
              </label>
              <label className="campo">
                <span>Hora de início (opcional)</span>
                <input
                  type="time"
                  value={hora}
                  onChange={(ev) => {
                    setHora(ev.target.value);
                    setRelatorio(null);
                  }}
                />
              </label>
            </div>

            <label className="campo campo-tipo">
              <span>Tipo de ordem de serviço</span>
              <select value={tipoId} onChange={(ev) => trocarTipo(ev.target.value)}>
                {GRUPOS.map((grupo) => (
                  <optgroup key={grupo} label={grupo}>
                    {TIPOS.filter((t) => t.grupo === grupo).map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.nome}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>

            {tipo.id === "apoio" || tipo.id === "operacao" ? (
              <label className="campo campo-apoio">
                <span>
                  {tipo.id === "apoio" ? "Nome do apoio" : "Nome da operação"}
                </span>
                <input
                  type="text"
                  value={tipo.id === "apoio" ? nomeApoio : nomeOperacao}
                  onChange={(ev) => {
                    const valor = ev.target.value.toUpperCase();
                    if (tipo.id === "apoio") setNomeApoio(valor);
                    else setNomeOperacao(valor);
                    setRelatorio(null);
                  }}
                  placeholder={
                    tipo.id === "apoio"
                      ? "EX.: MANUTENÇÃO DA PONTE, EVENTO"
                      : "EX.: LEI SECA, RADAR MÓVEL, BLITZ"
                  }
                  autoComplete="off"
                  maxLength={60}
                />
              </label>
            ) : null}

            <label className="campo campo-rodovia">
              <span>Rodovia / acesso</span>
              <select value={rodoviaId} onChange={(ev) => trocarRodovia(ev.target.value)}>
                {GRUPOS_RODOVIAS.map((grupo) => (
                  <optgroup key={grupo} label={grupo}>
                    {RODOVIAS.filter((r) => r.grupo === grupo).map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.nome}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>

            <div
              className={`row-local${
                tipo.sentidos || tipo.gravidades ? " com-sentido" : ""
              }`}
            >
              {!tipo.localObservacaoFixos ? (
              <label className="campo campo-local">
                <span>Local / ponto de fiscalização</span>
                <input
                  type="text"
                  value={local}
                  onChange={(ev) => {
                    setLocal(ev.target.value);
                    setRelatorio(null);
                  }}
                  autoComplete="off"
                />
              </label>
              ) : null}
              <label className="campo">
                <span>KM</span>
                <input
                  type="text"
                  inputMode="decimal"
                  value={km}
                  onChange={(ev) => {
                    setKm(ev.target.value.replace(/[^\d.,]/g, ""));
                    setRelatorio(null);
                  }}
                  onBlur={(ev) => setKm(formatarKm(ev.target.value, true))}
                  placeholder="12,500"
                  autoComplete="off"
                  maxLength={7}
                  title="Máximo 99,000"
                />
              </label>
              {tipo.sentidos ? (
                <label className="campo">
                  <span>Sentido</span>
                  <select value={sentido} onChange={(ev) => trocarSentido(ev.target.value)}>
                    {tipo.sentidos.map((opcao) => (
                      <option key={opcao} value={opcao}>
                        {opcao}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
              {tipo.gravidades ? (
                <label className="campo">
                  <span>Sinistro</span>
                  <select
                    value={gravidade}
                    onChange={(ev) => {
                      setGravidade(ev.target.value);
                      setRelatorio(null);
                    }}
                  >
                    {tipo.gravidades.map((opcao) => (
                      <option key={opcao} value={opcao}>
                        {opcao}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
            </div>

            <p className="dica">
              KM: máximo 99,000, sempre 3 casas após a vírgula; aceite ponto ou vírgula como
              decimal (12.500 = 12,500). Em todos os tipos, o KM entra junto do local, numa
              frase só (ex.: Rodovia SC-405, KM 12,500, Florianópolis/SC), sem linha separada.
              O sentido aparece na fiscalização de velocidade e na reversão da pista; no
              sinistro, a gravidade (danos materiais, com vítima ou com óbito) entra no título.
              A hora é opcional em todos os tipos.
            </p>
          </section>

          {!tipo.localObservacaoFixos ? (
          <section className="cartao">
            <h2>
              <span className="num">2</span>Observação
            </h2>

            <div className="chips" aria-label={tipo.gravidades ? "Checklist do sinistro" : "Frases rápidas"}>
              {(tipo.gravidades ? CHECKLIST_SINISTRO : FRASES_RAPIDAS).map((frase) => {
                const ativa = contemFrase(observacao, frase);
                return (
                  <button
                    key={frase}
                    type="button"
                    className={`chip${ativa ? " ativo" : ""}`}
                    aria-pressed={ativa}
                    onClick={() => {
                      setObservacao((atual) => alternarFrase(atual, frase));
                      setRelatorio(null);
                    }}
                  >
                    {frase.replace(/\.$/, "")}
                  </button>
                );
              })}
            </div>

            <div className="contadores">
              {(
                [
                  { rotulo: "Abordagens", valor: abordagens, definir: setAbordagens },
                  { rotulo: "Autos de infração", valor: autos, definir: setAutos }
                ] as const
              ).map(({ rotulo, valor, definir }) => (
                <div className="contador" key={rotulo}>
                  <span>{rotulo}</span>
                  <div className="contador-botoes">
                    <button
                      type="button"
                      aria-label={`Diminuir ${rotulo.toLowerCase()}`}
                      disabled={valor === 0}
                      onClick={() => {
                        definir(Math.max(0, valor - 1));
                        setRelatorio(null);
                      }}
                    >
                      −
                    </button>
                    <output aria-live="polite">{valor}</output>
                    <button
                      type="button"
                      aria-label={`Aumentar ${rotulo.toLowerCase()}`}
                      onClick={() => {
                        definir(Math.min(999, valor + 1));
                        setRelatorio(null);
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <label className="campo">
              <span className="sr-only">Observação (opcional)</span>
              <textarea
                rows={4}
                value={observacao}
                onChange={(ev) => {
                  setObservacao(ev.target.value);
                  setRelatorio(null);
                }}
                placeholder="Opcional. Toque nas frases acima ou digite aqui."
              />
            </label>
            <p className="dica">
              Toque nas frases para montar a observação sem digitar; os contadores viram frase
              sozinhos (ex.: “12 abordagens, 3 autos de infração lavrados.”). Se ficar tudo
              vazio, não aparece no relatório nem no WhatsApp.
            </p>
          </section>
          ) : null}

          <section className="cartao">
            <h2>
              <span className="num">3</span>Fotos
            </h2>
            <label
              className={`dropzone${arrastando ? " over" : ""}`}
              htmlFor="fotos"
              onDragOver={(ev) => {
                ev.preventDefault();
                setArrastando(true);
              }}
              onDragLeave={() => setArrastando(false)}
              onDrop={(ev) => {
                ev.preventDefault();
                setArrastando(false);
                adicionarFotos(ev.dataTransfer.files);
              }}
            >
              <input
                id="fotos"
                ref={refFotos}
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={(ev) => {
                  adicionarFotos(ev.target.files);
                  if (refFotos.current) refFotos.current.value = "";
                }}
              />
              <strong>Toque ou arraste as fotos</strong>
              <span>JPG, PNG ou WebP. No celular abre a câmera.</span>
            </label>

            <div className="fotos">
              {fotos.map((foto, indice) => (
                <figure className="foto" key={foto.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={foto.src} alt={foto.nome} />
                  <button
                    type="button"
                    className="remover"
                    aria-label={`Remover foto ${indice + 1}`}
                    title="Remover foto"
                    onClick={() => {
                      setFotos((atuais) => atuais.filter((f) => f.id !== foto.id));
                      setRelatorio(null);
                    }}
                  >
                    ×
                  </button>
                  <figcaption>Foto {indice + 1}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <label className="opcao-envio" title="Se marcar, a data e a hora vão na mensagem do WhatsApp">
            <input
              type="checkbox"
              checked={incluirDataHora}
              onChange={(ev) => setIncluirDataHora(ev.target.checked)}
            />
            <span>Enviar data e hora na mensagem do WhatsApp</span>
          </label>

          <div className="acoes">
            <button type="submit" className="btn btn-primario">
              Gerar relatório
            </button>
            <a
              className="btn btn-zap"
              href={linkWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(ev) => {
                if (fotos.length) {
                  ev.preventDefault();
                  void compartilhar();
                }
              }}
            >
              Enviar no WhatsApp
            </a>
            <button type="button" className="btn btn-fantasma" onClick={limpar}>
              Limpar tudo
            </button>
          </div>

          <div className="acoes-zap">
            <button
              type="button"
              className="btn btn-zap"
              onClick={() => void compartilhar()}
              disabled={enviando}
            >
              {enviando ? "Preparando envio…" : "Enviar no WhatsApp com fotos"}
            </button>
            <button type="button" className="btn btn-fantasma" onClick={() => void copiarMensagem()}>
              Copiar texto
            </button>
            <button
              type="button"
              className="btn btn-fantasma"
              onClick={() => setMostrarPrevia((atual) => !atual)}
              aria-expanded={mostrarPrevia}
            >
              {mostrarPrevia ? "Ocultar prévia" : "Ver prévia da mensagem"}
            </button>
          </div>

          {mostrarPrevia ? (
            <div className="previa-zap">
              <div className="previa-balao">
                <pre>{mensagemAtual}</pre>
              </div>
              <p className="dica">
                {mensagemAtual.length} caracteres
                {fotos.length ? ` · ${fotos.length} foto(s) anexada(s)` : " · sem fotos"}.
                {fotos.length
                  ? " No celular, o envio com fotos leva o texto e as imagens juntos."
                  : " Anexe as fotos na conversa do WhatsApp."}
              </p>
            </div>
          ) : null}

          {avisoZap ? (
            <p className="aviso-zap" role="status" aria-live="polite">
              {avisoZap}
            </p>
          ) : null}

          <p className="dica no-print">
            No WhatsApp, anexe as fotos na conversa. “Enviar no WhatsApp com fotos” leva texto
            e imagens juntos no celular; “Copiar texto” cola na conversa manualmente.
          </p>
        </form>

        <div ref={refRelatorio}>
          {relatorio ? <Relatorio dados={relatorio} /> : null}
        </div>
      </main>

      <footer className="rodape no-print">
        PADRAO-OD — as fotos e os dados ficam apenas neste navegador.
      </footer>
    </>
  );
}
