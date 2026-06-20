import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { WhatsAppFloatingButton } from "@/components/whatsapp-floating-button";
import { companyInfo } from "@/data/site";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Tubarão Metais | Ferragens, Ferramentas, Ferro e Aço",
    template: "%s | Tubarão Metais",
  },
  description: companyInfo.description,
  applicationName: companyInfo.name,
  keywords: [
    "ferragens",
    "ferramentas",
    "ferro",
    "aço",
    "metalon",
    "tubos",
    "Santa Helena de Goiás",
    "Tubarão Metais",
  ],
  openGraph: {
    title: "Tubarão Metais | Ferragens, Ferramentas, Ferro e Aço",
    description: companyInfo.description,
    type: "website",
    locale: "pt_BR",
    siteName: companyInfo.name,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">
        <div className="flex min-h-screen flex-col">
          <Header />
          {children}
          <Footer />
          <WhatsAppFloatingButton />
        </div>
      </body>
    </html>
  );
}
