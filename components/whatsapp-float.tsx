import Link from "next/link";
import { createWhatsAppLink, defaultWhatsAppMessage } from "@/lib/site-config";

export function WhatsAppFloat() {
  return (
    <Link
      href={createWhatsAppLink(defaultWhatsAppMessage)}
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full border border-[var(--accent)]/30 bg-[rgba(10,14,19,0.92)] px-4 py-3 text-sm font-medium text-white shadow-[0_18px_45px_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[rgba(15,21,29,0.98)]"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-base font-bold text-slate-950">
        W
      </span>
      <span className="hidden sm:inline">WhatsApp directo</span>
    </Link>
  );
}
