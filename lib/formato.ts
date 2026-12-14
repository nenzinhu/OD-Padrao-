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

/** KM: no máximo 99,000 e sempre 3 casas depois da vírgula. */
export const formatarKm = (valor: string, completar: boolean): string => {
  const limpo = String(valor ?? "").replace(/[^\d,]/g, "");
  const temVirgula = limpo.includes(",");
  const partes = limpo.split(",");
  let inteiro = (partes[0] || "").replace(/^0+(?=\d)/, "");
  let decimal = partes.slice(1).join("").slice(0, 3);

  if (!inteiro && !decimal) return "";
  if (Number(inteiro || 0) > 99 || (!temVirgula && inteiro.length > 2)) {
    return "99,000";
  }
  if (inteiro === "99") decimal = "000";
  if (completar) decimal = (decimal + "000").slice(0, 3);
  if (!inteiro) inteiro = "0";
  if (decimal) return `${inteiro},${decimal}`;
  return temVirgula && !completar ? `${inteiro},` : inteiro;
};

/** Viatura sempre com o prefixo PM-. */
export const formatarViatura = (valor: string): string => {
  const limpo = String(valor || "")
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, "")
    .replace(/^PM/, "");
  return limpo ? `PM-${limpo}` : "";
};
