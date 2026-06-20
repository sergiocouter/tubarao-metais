import { MessageCircle } from "lucide-react";

import { getWhatsAppLink } from "@/data/site";

export function WhatsAppFloatingButton() {
  const whatsappHref = getWhatsAppLink(
    "Olá! Gostaria de falar com a Tubarão Metais.",
  );

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a Tubarão Metais no WhatsApp"
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-brand-black shadow-[0_22px_45px_rgba(37,211,102,0.35)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_30px_60px_rgba(37,211,102,0.45)] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
