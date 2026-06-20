import Link from "next/link";

import { companyInfo } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-black text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl">
            <p className="text-2xl font-black tracking-tight text-brand-yellow">
              {companyInfo.name}
            </p>
            <p className="mt-3 text-sm leading-7 text-white/72">{companyInfo.segment}</p>
            <p className="mt-4 text-sm leading-7 text-white/72">{companyInfo.address}</p>
          </div>

          <div className="flex flex-col gap-3 text-sm text-white/78">
            <Link
              href="/politica-de-privacidade"
              className="transition-colors duration-300 hover:text-brand-yellow"
            >
              Política de Privacidade
            </Link>
            <Link
              href="/lgpd"
              className="transition-colors duration-300 hover:text-brand-yellow"
            >
              LGPD
            </Link>
            <a
              href={companyInfo.phoneHref}
              className="transition-colors duration-300 hover:text-brand-yellow"
            >
              Telefone: {companyInfo.phoneDisplay}
            </a>
            <a
              href={companyInfo.emailHref}
              className="transition-colors duration-300 hover:text-brand-yellow"
            >
              {companyInfo.email}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/62 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {companyInfo.name}. Todos os direitos reservados.</p>
          <p>{companyInfo.city}</p>
        </div>
      </div>
    </footer>
  );
}
