import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "LGPD",
  description: "Informações sobre tratamento de dados conforme a LGPD.",
};

export default function LgpdPage() {
  return (
    <LegalPage
      title="LGPD"
      description="A Tubarão Metais trata dados pessoais de forma compatível com a Lei Geral de Proteção de Dados Pessoais, sempre limitada ao atendimento comercial necessário."
      sections={[
        {
          title: "Finalidade do tratamento",
          paragraphs: [
            "Dados informados por WhatsApp, telefone ou e-mail são utilizados apenas para atendimento, envio de informações, elaboração de orçamento, acompanhamento de pedidos e relacionamento comercial.",
            "O tratamento ocorre na medida do necessário para responder o contato iniciado pelo próprio titular ou para dar sequência ao serviço solicitado.",
          ],
        },
        {
          title: "Bases de uso e retenção",
          paragraphs: [
            "As informações podem ser tratadas com fundamento no legítimo interesse comercial, na execução de procedimentos preliminares relacionados a orçamento e venda, ou no atendimento a obrigações legais, quando aplicável.",
            "Os dados são mantidos pelo tempo necessário para cumprir a finalidade do atendimento e para atender exigências legais, regulatórias ou operacionais da empresa.",
          ],
        },
        {
          title: "Direitos do titular",
          paragraphs: [
            "O titular pode solicitar esclarecimentos sobre seus dados, bem como pedir atualização, correção ou outras providências legalmente cabíveis, observadas as condições previstas na legislação aplicável.",
            "Para assuntos relacionados à proteção de dados, o contato pode ser realizado pelos canais informados neste site, especialmente por e-mail ou WhatsApp.",
          ],
        },
      ]}
    />
  );
}
