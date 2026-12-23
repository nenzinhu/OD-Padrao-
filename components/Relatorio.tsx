import type { DadosRelatorio } from "@/lib/tipos";
import { dataBR, localComKm } from "@/lib/formato";

/* Relatório pronto para ler, imprimir ou salvar em PDF. */
export default function Relatorio({ dados }: { dados: DadosRelatorio }) {
  const hora = dados.hora;
  // No sinistro, a gravidade entra no título, como no WhatsApp e na versão
  // estática: "... — DANOS MATERIAIS".
  const titulo = dados.sinistro
    ? `${dados.titulo} — ${dados.sinistro}`.toUpperCase()
    : dados.titulo;
  // KM junto do local, numa frase só — sem campo separado de KM.
  const local = localComKm(dados.local, dados.km);

  return (
    <section id="relatorio" className="relatorio" aria-live="polite">
      <div className="relatorio-topo">
        <div>
          <h2
            className={`relatorio-titulo ${
              dados.tituloNegrito ? "titulo-forte" : "titulo-leve"
            }`}
          >
            {titulo}
          </h2>
          <p className="relatorio-sub">{dados.tipoNome}</p>
        </div>
        <button
          type="button"
          className="btn btn-fantasma no-print"
          onClick={() => window.print()}
        >
          Imprimir / PDF
        </button>
      </div>

      {/* Cards fixos: mesma ordem e mesmo tipo em todo relatório. */}
      <dl className="meta">
        <div>
          <dt>Data</dt>
          <dd>{dataBR(dados.data) || "—"}</dd>
        </div>
        <div>
          <dt>Hora de início</dt>
          <dd>{hora || "—"}</dd>
        </div>
        <div>
          <dt>Viatura</dt>
          <dd>{dados.viatura}</dd>
        </div>
        {local ? (
          <div className="meta-local">
            <dt>Local</dt>
            <dd>{local}</dd>
          </div>
        ) : null}
        {dados.sentido ? (
          <div>
            <dt>Sentido</dt>
            <dd>{dados.sentido}</dd>
          </div>
        ) : null}
        {dados.sinistro ? (
          <div>
            <dt>Sinistro</dt>
            <dd>{dados.sinistro}</dd>
          </div>
        ) : null}
      </dl>

      {dados.observacao ? (
        <>
          <h3>Observação</h3>
          <div className="corpo">{dados.observacao}</div>
        </>
      ) : null}

      <h3>Registro fotográfico</h3>
      {dados.fotos.length ? (
        <div className="galeria">
          {dados.fotos.map((foto, indice) => (
            <figure key={foto.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={foto.src} alt={foto.nome} />
              <figcaption>Foto {indice + 1}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <p className="vazio">Nenhuma foto anexada.</p>
      )}

      <div className="assinatura">
        <div>
          {dados.viatura}
          <br />
          Viatura / equipe de fiscalização
        </div>
        <div>Supervisão / coordenação</div>
      </div>

      <p className="relatorio-rodape">Documento gerado em {dados.geradoEm}.</p>
    </section>
  );
}
