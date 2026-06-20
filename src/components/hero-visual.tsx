import { BadgeCheck, Factory, MessageCircle, ShieldCheck } from "lucide-react";

import { companyInfo, heroFeatures } from "@/data/site";

export function HeroVisual() {
  const yearsOfTradition = new Date().getFullYear() - companyInfo.foundedYear;

  return (
    <div className="relative">
      <div className="absolute -left-8 top-10 h-24 w-24 rounded-full bg-brand-red/18 blur-3xl" />
      <div className="absolute -right-4 bottom-8 h-32 w-32 rounded-full bg-brand-yellow/30 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-white p-6 shadow-[0_30px_80px_rgba(17,17,17,0.14)] sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.75rem] bg-brand-black p-6 text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-yellow">
              <BadgeCheck className="h-4 w-4" />
              Desde 1988
            </span>
            <h3 className="mt-4 text-2xl font-black leading-tight">
              Tradição em ferro, aço, ferragens e ferramentas.
            </h3>
            <p className="mt-3 text-sm leading-7 text-white/80">
              Há {yearsOfTradition} anos atendendo com variedade, confiança e foco
              comercial em Santa Helena de Goiás e região.
            </p>
          </div>

          <div className="rounded-[1.75rem] bg-brand-yellow p-6 text-brand-black">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70">
              <Factory className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-black">Soluções para obra e serralheria</h3>
            <p className="mt-3 text-sm leading-7 text-brand-black/80">
              Mix de produtos para construção, manutenção, serralheria, instalações
              e rotinas profissionais.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-brand-red/10 bg-brand-cream p-6 sm:col-span-2">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-red text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-red">
                  Atendimento especializado
                </p>
                <p className="text-base font-bold text-brand-black">
                  Produtos certos para cada necessidade
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {heroFeatures.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-[1.5rem] border border-black/8 bg-white p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-black text-brand-yellow">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-base font-bold text-brand-black">{title}</h4>
                  <p className="mt-2 text-sm leading-7 text-brand-muted">{description}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-black px-4 py-2 text-sm font-semibold text-white">
              <MessageCircle className="h-4 w-4 text-brand-yellow" />
              Atendimento comercial direto pelo WhatsApp
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
