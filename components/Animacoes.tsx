"use client";

import { useEffect } from "react";
import gsap from "gsap";

/**
 * Animações GSAP do app: entrada em cascata dos cards/atalhos e
 * revelação suave do relatório/prévia quando aparecem.
 * Respeita "reduzir movimento" do aparelho e nunca esconde conteúdo
 * se algo falhar — é só enfeite, o formulário funciona sem isto.
 */
export default function Animacoes() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".topo", { y: -24, opacity: 0, duration: 0.45, ease: "power2.out" });
      gsap.from(".cartao-viatura", {
        y: 18,
        opacity: 0,
        duration: 0.5,
        delay: 0.08,
        ease: "back.out(1.6)"
      });
      gsap.from(".atalho", {
        y: 14,
        opacity: 0,
        duration: 0.4,
        delay: 0.16,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform,opacity"
      });
      gsap.from(".layout > .cartao:not(.cartao-viatura)", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        delay: 0.22,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity"
      });
    });

    // Relatório e prévia nascem depois: anima quando entram na tela.
    const observador = new MutationObserver((mutacoes) => {
      for (const mutacao of mutacoes) {
        mutacao.addedNodes.forEach((no) => {
          if (!(no instanceof HTMLElement)) return;
          const alvo = no.matches(".relatorio, .previa-zap")
            ? no
            : no.querySelector(".relatorio, .previa-zap");
          if (alvo) {
            gsap.from(alvo, {
              y: 26,
              opacity: 0,
              scale: 0.985,
              duration: 0.5,
              ease: "power3.out",
              clearProps: "transform,opacity"
            });
          }
        });
      }
    });
    observador.observe(document.body, { childList: true, subtree: true });

    return () => {
      observador.disconnect();
      ctx.revert();
    };
  }, []);

  return null;
}
