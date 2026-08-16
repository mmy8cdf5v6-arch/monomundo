"use client";

import { useState } from "react";
import { Share, Trash2, WifiOff } from "lucide-react";
import { useProgress } from "./progress-provider";

export function SettingsPanel() {
  const { resetProgress } = useProgress();
  const [confirming, setConfirming] = useState(false);

  return (
    <section className="mt-10">
      <h2
        className="px-1 pb-3 text-[13px] font-semibold tracking-wide uppercase"
        style={{ color: "var(--ik-muted)" }}
      >
        Uygulama
      </h2>

      <div className="ik-card space-y-4 p-4">
        <p className="flex gap-2.5 text-[14.5px] leading-6">
          <Share
            size={17}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
            style={{ color: "var(--ik-accent)" }}
          />
          <span>
            iPhone ve iPad&apos;de Safari&apos;de Paylaş menüsünden{" "}
            <strong>Ana Ekrana Ekle</strong> seçeneğiyle uygulama gibi tam ekran
            çalıştırabilirsin.
          </span>
        </p>
        <p className="flex gap-2.5 text-[14.5px] leading-6">
          <WifiOff
            size={17}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
            style={{ color: "var(--ik-accent)" }}
          />
          <span>
            Bir kez açtığın dersler çevrimdışıyken de okunur. İlerleme yalnızca
            bu cihazda saklanır, hiçbir yere gönderilmez.
          </span>
        </p>

        <div
          className="border-t pt-4"
          style={{ borderColor: "var(--ik-border)" }}
        >
          {confirming ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirming(false);
                }}
                className="ik-press rounded-full px-4 py-2 text-[14px] font-semibold text-white"
                style={{ background: "var(--ik-no)" }}
              >
                Evet, sıfırla
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="ik-press rounded-full px-4 py-2 text-[14px] font-semibold"
                style={{ background: "var(--ik-surface-2)" }}
              >
                Vazgeç
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="ik-press flex items-center gap-2 text-[14.5px] font-semibold"
              style={{ color: "var(--ik-no)" }}
            >
              <Trash2 size={16} aria-hidden="true" />
              İlerlemeyi sıfırla
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
