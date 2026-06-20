import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { ContactCard } from "@/components/contact-card";
import { HeroVisual } from "@/components/hero-visual";
import { ProductsSection } from "@/components/products-section";
import { SectionTitle } from "@/components/section-title";
import {
  aboutHighlights,
  companyInfo,
  differentials,
  getWhatsAppLink,
  mapEmbedUrl,
  mapsUrl,
} from "@/data/site";

export default function Home() {
  const generalWhatsAppHref = getWhatsAppLink(
    "Olá! Gostaria de falar com a Tubarão Metais.",
  );

  return (
    <main className="flex-1">
      <section
        id="inicio"
        className="relative overflow-hidden bg-brand-cream pt-28 sm:pt-32"
      >
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(191,53,29,0.14),_transparent_55%)]" />

        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:py-24">
          <div className="relative z-10">
            <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-brand-black sm:text-5xl lg:text-6xl">
              Tubarão Metais: tradição em ferragens, ferramentas, ferro e aço desde
              1988
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted sm:text-xl">
              Produtos para construção, serralheria, manutenção e uso profissional
              em Santa Helena de Goiás e região.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-8 text-brand-muted">
              Perfis, metalon, tubos, telhas, ferragens, ferramentas e itens
              essenciais para quem busca variedade, qualidade e atendimento direto.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={generalWhatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-black"
              >
                <MessageCircle className="h-4 w-4" />
                Falar no WhatsApp
              </a>
              <Link
                href="/#produtos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-black/12 bg-white px-6 py-4 text-sm font-semibold text-brand-black transition-all duration-300 hover:border-brand-red hover:text-brand-red"
              >
                Ver produtos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative z-10">
            <HeroVisual />
          </div>
        </div>
      </section>

      <section id="sobre" className="scroll-mt-32 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_.95fr]">
            <div>
              <SectionTitle
                eyebrow="Sobre a empresa"
                title="Uma empresa tradicional, feita para atender obra, serralheria e manutenção."
                description={companyInfo.institutionalText}
                align="left"
              />

              <div className="mt-8 space-y-4 text-base leading-8 text-brand-muted">
                <p>
                  Fundada em <strong className="text-brand-black">{companyInfo.foundedAt}</strong>,
                  a Tubarão Metais construiu uma trajetória sólida no comércio varejista
                  de ferragens, ferramentas, ferro e aço.
                </p>
                <p>
                  A empresa atende profissionais, construtores, serralheiros e clientes
                  em geral, sempre com foco em qualidade, variedade e bom atendimento.
                </p>
              </div>

              <div className="mt-8 grid gap-3">
                {[
                  "Atendimento próximo e consultivo para cada necessidade.",
                  "Produtos pensados para quem precisa de desempenho no dia a dia.",
                  "Tradição, confiança e presença forte em Santa Helena de Goiás.",
                ].map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-start gap-3 rounded-2xl bg-brand-cream px-4 py-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <p className="text-sm leading-7 text-brand-muted">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {aboutHighlights.map((highlight) => (
                <article
                  key={highlight.title}
                  className="rounded-[1.75rem] border border-black/8 bg-brand-cream p-6 shadow-[0_18px_45px_rgba(17,17,17,0.06)]"
                >
                  <h3 className="text-lg font-bold text-brand-black">{highlight.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-brand-muted">
                    {highlight.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Diferenciais"
            title="Presença comercial forte para quem precisa de materiais confiáveis."
            description="Uma operação pensada para facilitar o atendimento, oferecer variedade e apoiar clientes profissionais e residenciais."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {differentials.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-[1.75rem] border border-black/8 bg-white p-6 shadow-[0_18px_45px_rgba(17,17,17,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(17,17,17,0.14)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-black text-brand-yellow">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-brand-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-brand-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProductsSection />

      <section id="contato" className="scroll-mt-32 bg-brand-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Contato e localização"
            title="Visite a loja, fale com a equipe ou solicite atendimento pelos canais oficiais."
            description="Todos os caminhos para entrar em contato com a Tubarão Metais, tirar dúvidas e pedir orçamento."
          />

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              <ContactCard
                icon={MapPin}
                label="Endereço"
                value="Alameda Zéca Valeriano, 886"
                description="Blandina, Santa Helena de Goiás - GO, 75920-000"
                href={mapsUrl}
              />
              <ContactCard
                icon={Phone}
                label="Telefone"
                value={companyInfo.phoneDisplay}
                description="Contato para informações comerciais e atendimento."
                href={companyInfo.phoneHref}
              />
              <ContactCard
                icon={MessageCircle}
                label="WhatsApp"
                value={companyInfo.whatsappDisplay}
                description="Solicite orçamento, consulte produtos e fale com a equipe."
                href={generalWhatsAppHref}
              />
              <ContactCard
                icon={Mail}
                label="E-mail"
                value={companyInfo.email}
                description="Canal para atendimento e relacionamento comercial."
                href={companyInfo.emailHref}
              />
            </div>

            <div className="min-w-0 overflow-hidden rounded-[2rem] border border-black/8 bg-white p-2 shadow-[0_18px_45px_rgba(17,17,17,0.08)] sm:p-3">
              <iframe
                title="Mapa da Tubarão Metais"
                src={mapEmbedUrl}
                className="h-[340px] w-full rounded-[1.5rem] border-0 sm:h-[400px] lg:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
