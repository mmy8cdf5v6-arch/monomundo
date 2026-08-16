"use client";

import { useEffect } from "react";

/**
 * Uygulamayı ana ekrana eklenip çevrimdışı açılabilir hâle getiren
 * service worker'ı kaydeder. Geliştirme sunucusunda kayıt yapılmaz.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator))
      return;

    const register = () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        // Kayıt başarısız olursa uygulama çevrimiçi olarak çalışmayı sürdürür.
      });
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });

    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
