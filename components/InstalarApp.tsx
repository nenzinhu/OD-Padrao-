"use client";

import { useEffect, useState } from "react";

/* Evento de instalação do PWA (Chrome/Android). Não existe no lib DOM padrão. */
interface EventoInstalar extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/*
 * Botão "Instalar app" (PWA).
 * - Android/Chrome: usa o beforeinstallprompt e abre a instalação nativa.
 * - iPhone/Safari: não existe esse evento, então mostra o passo a passo
 *   (Compartilhar → Adicionar à Tela de Início).
 * - Já instalado (aberto pela tela inicial): o botão some.
 */
export default function InstalarApp() {
  const [evento, setEvento] = useState<EventoInstalar | null>(null);
  const [instalado, setInstalado] = useState(false);
  const [mostrarDica, setMostrarDica] = useState(false);
  const [ehIos, setEhIos] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as { standalone?: boolean }).standalone === true;
    if (standalone) {
      setInstalado(true);
      return;
    }

    setEhIos(/iphone|ipad|ipod/i.test(window.navigator.userAgent));

    function aoPoderInstalar(e: Event) {
      e.preventDefault();
      setEvento(e as EventoInstalar);
    }
    function aoInstalar() {
      setInstalado(true);
      setEvento(null);
      setMostrarDica(false);
    }

    window.addEventListener("beforeinstallprompt", aoPoderInstalar);
    window.addEventListener("appinstalled", aoInstalar);
    return () => {
      window.removeEventListener("beforeinstallprompt", aoPoderInstalar);
      window.removeEventListener("appinstalled", aoInstalar);
    };
  }, []);

  if (instalado) return null;

  async function instalar() {
    if (evento) {
      await evento.prompt();
      const escolha = await evento.userChoice;
      if (escolha.outcome === "accepted") setInstalado(true);
      setEvento(null);
      return;
    }
    setMostrarDica((atual) => !atual);
  }

  return (
    <>
      <button type="button" className="instalar-btn" onClick={instalar}>
        📲 Instalar app
      </button>
      {mostrarDica ? (
        <p className="instalar-dica">
          {ehIos
            ? "No Safari, toque em Compartilhar (⬆️) e depois em “Adicionar à Tela de Início”."
            : "Abra o menu do navegador (⋮) e toque em “Instalar app” ou “Adicionar à tela inicial”."}
        </p>
      ) : null}
    </>
  );
}
