"use client";

import { useEffect } from "react";

/**
 * Registra o service worker que deixa o app funcionar offline (PWA).
 * Só em produção: em desenvolvimento o cache atrapalharia as alterações.
 */
export default function RegistrarSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      /* sem service worker o app continua funcionando online */
    });
  }, []);

  return null;
}
