import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";

import { getWhatsAppLink } from "@/data/site";

type LegalSection = {
  title: string;
  paragraphs: string[];
};

type LegalPageProps = {
  title: string;
  description: string;
  sections: LegalSection[];
};

export function LegalPage({ title, description, sections }: LegalPageProps) {
  const whatsappHref = getWhatsAppLink(
    "Olá! Tenho uma dúvida sobre atendimento e proteção de dados.",
  );

  return (
    <main className="flex-1 bg-brand-cream pt-32 pb-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-black/8 bg-white p-8 shadow-[0_24px_60px_rgba(17,17,17,0.08)] sm:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-black transition-colors duration-300 hover:text-brand-red"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para o início
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-black px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-red"
            >
              <MessageCircle className="h-4 w-4" />
              Falar no WhatsApp
            </a>
          </div>

          <div className="mt-8 border-t border-black/8 pt-8">
            <span className="inline-flex rounded-full border border-brand-red/15 bg-brand-red/8 px-4 py-1 text-sm font-semibold uppercase tracking-[0.18em] text-brand-red">
              Informações legais
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-brand-black sm:text-4xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-8 text-brand-muted sm:text-lg">
              {description}
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {sections.map((section) => (
              <section key={section.title} className="rounded-[1.5rem] bg-brand-cream p-6">
                <h2 className="text-xl font-bold text-brand-black">{section.title}</h2>
                <div className="mt-3 space-y-3 text-sm leading-7 text-brand-muted sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
