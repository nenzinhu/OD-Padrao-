/* Formatação de data, KM e viatura. */

export const dataBR = (iso: string): string => {
  if (!iso) return "";
  const partes = iso.split("-");
  if (partes.length !== 3) return iso;
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
};

export const agora = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    data: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    hora: `${pad(d.getHours())}:${pad(d.getMinutes())}`
  };
};

/**
 * KM: no máximo 99,000 e sempre 3 casas depois da vírgula.
 *
 * Ponto e vírgula são aceitos como separador decimal. Quando o usuário digita
 * os dois, a vírgula é o decimal e o ponto é milhar (padrão pt-BR); com um
 * único ponto, ele é decimal (12.500 = 12,500).
 */
export const formatarKm = (valor: string, completar: boolean): string => {
  const bruto = String(valor ?? "").trim();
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

/**
 * KM junto do local, numa frase só.
 *
 * Ex.: local "Rodovia SC-405, Florianópolis/SC" + km "12,500"
 *   -> "Rodovia SC-405, KM 12,500, Florianópolis/SC"
 *
 * Se o local já tiver o KM, não duplica. Sem local, fica só "KM 12,500".
 * Sem KM, o local sai como está.
 */
export const localComKm = (local: string, km: string): string => {
  const l = String(local ?? "").trim();
  const k = String(km ?? "").trim();
  if (!k) return l;
  if (l.includes(k)) return l;
  if (!l) return `KM ${k}`;
  const sep = l.indexOf(",");
  return sep >= 0
    ? `${l.slice(0, sep).trim()}, KM ${k}, ${l.slice(sep + 1).trim()}`
    : `${l}, KM ${k}`;
};

/** Só o número da viatura (o card fixo guarda apenas os dígitos). */
export const numeroViatura = (valor: string): string =>
  String(valor || "")
    .replace(/\D/g, "")
    .slice(0, 6);

/** Viatura sempre com o prefixo PM-. */
export const formatarViatura = (valor: string): string => {
  const limpo = String(valor || "")
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, "")
    .replace(/^PM/, "");
  return limpo ? `PM-${limpo}` : "";
};

/** Título com nome manual: "APOIO — NOME" / "OPERAÇÃO — NOME". */
export const tituloComNome = (prefixo: string, nome: string): string => {
  const limpo = String(nome || "").trim().toUpperCase();
  return limpo ? `${prefixo} — ${limpo}` : prefixo;
};

export const tituloApoio = (nome: string): string => tituloComNome("APOIO", nome);
export const tituloOperacao = (nome: string): string =>
  tituloComNome("OPERAÇÃO", nome);
