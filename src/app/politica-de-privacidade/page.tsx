import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Informações sobre privacidade e uso de dados no site da Tubarão Metais.",
};

export default function PoliticaDePrivacidadePage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      description="Este documento descreve, de forma objetiva, como as informações fornecidas voluntariamente pelo usuário são tratadas pela Tubarão Metais."
      sections={[
        {
          title: "Coleta de informações",
          paragraphs: [
            "O site da Tubarão Metais não realiza venda online, cadastro de usuários ou coleta automatizada de dados sensíveis diretamente em formulários próprios.",
            "As informações eventualmente compartilhadas pelo usuário ocorrem de forma voluntária por meio dos canais de contato indicados no site, como WhatsApp, telefone ou e-mail.",
          ],
        },
        {
          title: "Uso das informações",
          paragraphs: [
            "Os dados enviados espontaneamente são utilizados exclusivamente para responder solicitações, prestar atendimento, elaborar orçamentos e manter o relacionamento comercial necessário para cada contato.",
            "A Tubarão Metais não comercializa dados pessoais e não utiliza as informações recebidas para finalidades incompatíveis com o atendimento solicitado pelo usuário.",
          ],
        },
        {
          title: "Compartilhamento e segurança",
          paragraphs: [
            "As informações são tratadas com cuidado e podem ser compartilhadas apenas quando necessário para execução do atendimento, cumprimento de obrigação legal ou proteção dos direitos da empresa e do próprio titular.",
            "Mesmo sem coleta sensível direta no site, a empresa adota medidas razoáveis para preservar a confidencialidade das informações recebidas pelos seus canais de atendimento.",
          ],
        },
      ]}
    />
  );
}
