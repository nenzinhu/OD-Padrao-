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
import { agora, dataBR, formatarKm, formatarViatura } from "@/lib/formato";
import { montarMensagem } from "@/lib/whatsapp";
import Relatorio from "./Relatorio";

const TIPO_INICIAL: TipoOrdem = TIPOS[0];

const novoId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `f${Date.now()}${Math.random().toString(16).slice(2)}`;

export default function Formulario() {
  const [tipoId, setTipoId] = useState(TIPO_INICIAL.id);
  const tipo = TIPOS.find((t) => t.id === tipoId) ?? TIPO_INICIAL;

  const [titulo, setTitulo] = useState("");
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
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [incluirDataHora, setIncluirDataHora] = useState(true);
  const [relatorio, setRelatorio] = useState<DadosRelatorio | null>(null);
  const [arrastando, setArrastando] = useState(false);

  const refRelatorio = useRef<HTMLDivElement | null>(null);
  const refFotos = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const a = agora();
    setData(a.data);
    setHora(a.hora);
  }, []);

  useEffect(() => {
    if (relatorio) {
      refRelatorio.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [relatorio]);

  const tituloTexto = (titulo.trim() || tipo.titulo || tipo.nome).toUpperCase();
  const viaturaTexto = formatarViatura(viatura) || "Não informada";
  const linkWhatsApp = `https://wa.me/?text=${encodeURIComponent(montarMensagem(montarDados()))}`;

  function trocarTipo(id: string) {
    const novo = TIPOS.find((t) => t.id === id) ?? TIPO_INICIAL;
    setTipoId(id);
    setLocal(novo.local);
    setObservacao(novo.obs ?? "");
    const primeiroSentido = novo.sentidos?.[0] ?? "";
    setSentido(primeiroSentido);
    setGravidade(novo.gravidades?.[0] ?? "");
    setRodoviaId(novo.rodovia ?? "SC-405");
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
        };
        leitor.readAsDataURL(arquivo);
      });
    setRelatorio(null);
  }

  function montarDados(): DadosRelatorio {
    return {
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
      local: local.trim(),
      observacao: observacao.trim(),
      geradoEm: new Date().toLocaleString("pt-BR"),
      fotos
    };
  }

  function gerar(ev?: FormEvent) {
    ev?.preventDefault();
    setRelatorio(montarDados());
  }

  async function compartilhar() {
    const texto = montarMensagem(montarDados());

    // No celular, envia texto e fotos pelo menu de compartilhar.
    if (fotos.length && typeof navigator !== "undefined" && navigator.canShare) {
      try {
        const arquivos = await Promise.all(
          fotos.map(async (foto, indice) => {
            const blob = await (await fetch(foto.src)).blob();
            const ext = (blob.type.split("/")[1] || "jpg").replace("jpeg", "jpg");
            return new File([blob], `foto-${indice + 1}.${ext}`, { type: blob.type });
          })
        );
        if (navigator.canShare({ files: arquivos })) {
          await navigator.share({ text: texto, files: arquivos });
          return;
        }
      } catch {
        /* segue para o link do WhatsApp */
      }
    }

    // Sem fotos, ou quando o envio de arquivos não funciona, abre o WhatsApp.
    window.location.href = linkWhatsApp;
  }

  function limpar() {
    const a = agora();
    setTipoId(TIPO_INICIAL.id);
    setTitulo("");
    setTituloNegrito(true);
    setData(a.data);
    setHora(a.hora);
    setViatura("");
    setKm("");
    setSentido("");
    setGravidade("");
    setRodoviaId(TIPO_INICIAL.rodovia ?? "SC-405");
    setLocal(TIPO_INICIAL.local);
    setObservacao(TIPO_INICIAL.obs ?? "");
    setFotos([]);
    setIncluirDataHora(true);
    setRelatorio(null);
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
        </div>
      </header>

      <main className="wrap">
        <p className="intro no-print">
          Preencha os dados, anexe as fotos e gere o relatório. O texto do WhatsApp sai pronto
          para a conversa ou o grupo.
        </p>

        <form className="layout no-print" onSubmit={gerar} noValidate>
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

            <div className="grid grid-3">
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
              <label className="campo">
                <span>Viatura</span>
                <input
                  type="text"
                  value={viatura}
                  onChange={(ev) => {
                    setViatura(ev.target.value);
                    setRelatorio(null);
                  }}
                  onBlur={(ev) => setViatura(formatarViatura(ev.target.value))}
                  placeholder="1234"
                  autoComplete="off"
                  maxLength={12}
                  title="O PM- é incluído automaticamente"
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
              <label className="campo campo-local">
                <span>Local / ponto de fiscalização</span>
                <input
                  type="text"
                  value={local}
                  onChange={(ev) => setLocal(ev.target.value)}
                  autoComplete="off"
                />
              </label>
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
              decimal (12.500 = 12,500). O sentido aparece na fiscalização de velocidade e na
              reversão da pista. A hora é opcional em todos os tipos.
            </p>
          </section>

          <section className="cartao">
            <h2>
              <span className="num">2</span>Observação
            </h2>
            <label className="campo">
              <span className="sr-only">Observação (opcional)</span>
              <textarea
                rows={4}
                value={observacao}
                onChange={(ev) => {
                  setObservacao(ev.target.value);
                  setRelatorio(null);
                }}
                placeholder="Opcional. Ex.: 4 abordagens, 2 autos de infração lavrados."
              />
            </label>
            <p className="dica">Opcional. Se ficar vazio, não aparece no relatório nem no WhatsApp.</p>
          </section>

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

          <p className="dica no-print">
            No WhatsApp, anexe as fotos na conversa. O botão envia o texto e, no celular, também
            oferece as fotos.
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
