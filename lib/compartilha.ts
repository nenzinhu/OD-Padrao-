import type { Foto } from "./tipos";

/** Lado maior máximo das fotos na hora de compartilhar (reduz peso do envio). */
export const MAX_LADO_FOTO = 1600;

export type ResultadoShare = "compartilhado" | "cancelado" | "indisponivel";

/** Carrega a imagem de um data URL como elemento HTMLImageElement. */
function carregarImagem(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Não foi possível ler a foto."));
    img.src = src;
  });
}

/**
 * Converte a foto para envio: reduz para no máximo MAX_LADO_FOTO no lado
 * maior e salva como JPEG.
 *
 * Nunca devolve a foto original: o arquivo da câmera pode carregar
 * metadados EXIF (GPS, aparelho, horário) e a passagem pelo canvas é o
 * que remove esses dados. Se a conversão falhar, lança erro e quem chama
 * cai para o envio só com texto, avisando para anexar as fotos na conversa.
 */
export async function fotoParaShare(foto: Foto, indice: number): Promise<File> {
  const nomeBase = `foto-${indice + 1}`;

  const img = await carregarImagem(foto.src);
  const largura = img.naturalWidth || img.width;
  const altura = img.naturalHeight || img.height;
  if (!largura || !altura) throw new Error("Não foi possível ler a foto.");

  const escala = Math.min(1, MAX_LADO_FOTO / Math.max(largura, altura));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(largura * escala));
  canvas.height = Math.max(1, Math.round(altura * escala));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Não foi possível preparar a foto para envio.");
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85)
  );
  if (!blob) throw new Error("Não foi possível preparar a foto para envio.");
  return new File([blob], `${nomeBase}.jpg`, { type: "image/jpeg" });
}

/**
 * Compartilha texto (+ fotos quando possível) pelo menu nativo.
 *
 * - "cancelado": o usuário fechou a folha de compartilhamento (AbortError) —
 *   nada deve ser aberto à força depois disso.
 * - "indisponivel": o navegador não aceita compartilhar; quem chama abre o
 *   link do WhatsApp como reserva.
 */
export async function compartilharComFotos(
  texto: string,
  titulo: string,
  fotos: Foto[]
): Promise<ResultadoShare> {
  if (typeof navigator === "undefined" || !("share" in navigator)) {
    return "indisponivel";
  }
  const nav = navigator as Navigator & {
    canShare?: (data?: ShareData) => boolean;
  };
  const pode = (data: ShareData): boolean =>
    typeof nav.canShare !== "function" || nav.canShare(data);

  try {
    if (fotos.length) {
      const arquivos = await Promise.all(fotos.map((foto, i) => fotoParaShare(foto, i)));
      if (pode({ files: arquivos })) {
        await nav.share({ title: titulo, text: texto, files: arquivos });
        return "compartilhado";
      }
      // Arquivos recusados pelo navegador: tenta só o texto pela folha nativa.
      if (pode({ text: texto })) {
        await nav.share({ title: titulo, text: texto });
        return "compartilhado";
      }
      return "indisponivel";
    }

    if (pode({ text: texto })) {
      await nav.share({ title: titulo, text: texto });
      return "compartilhado";
    }
    return "indisponivel";
  } catch (erro) {
    if ((erro as DOMException | undefined)?.name === "AbortError") {
      return "cancelado";
    }
    return "indisponivel";
  }
}

/** Copia um texto para a área de transferência (com reserva para navegadores antigos). */
export async function copiarTexto(texto: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(texto);
      return true;
    }
  } catch {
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
  } catch {
    return false;
  }
}
