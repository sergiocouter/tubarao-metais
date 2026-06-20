import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Clock3,
  Hammer,
  MapPin,
  MessageCircle,
  ShieldCheck,
  SquareStack,
  Wrench,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type ProductCategory =
  | "Ferro e aço"
  | "Ferragens"
  | "Ferramentas"
  | "EPIs"
  | "Construção";

export type ProductNeed =
  | "Construção"
  | "Serralheria"
  | "Coberturas"
  | "Manutenção"
  | "Solda e proteção"
  | "Instalações";

export type Product = {
  name: string;
  description: string;
  category: ProductCategory;
  needs: ProductNeed[];
  featured?: boolean;
};

export type Differential = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const PRODUCTS_PER_CATEGORY = 6;

export const companyInfo = {
  name: "Tubarão Metais",
  segment: "Comércio varejista de ferragens, ferramentas, ferro e aço",
  address:
    "Alameda Zéca Valeriano, 886 - Blandina, Santa Helena de Goiás - GO, 75920-000",
  phoneDisplay: "(64) 3641-5729",
  phoneHref: "tel:+556436415729",
  whatsappDisplay: "(64) 99219-1106",
  whatsappUrl: "https://wa.me/5564992191106",
  email: "contato@tubaraometais.com.br",
  emailHref: "mailto:contato@tubaraometais.com.br",
  foundedAt: "13/01/1988",
  foundedYear: 1988,
  city: "Santa Helena de Goiás - GO",
  description:
    "Comércio varejista de ferragens, ferramentas e produtos de ferro e aço em Santa Helena de Goiás.",
  institutionalText:
    "A Tubarão Metais foi fundada em 13 de janeiro de 1988 e atua no comércio varejista de ferragens, ferramentas e produtos relacionados ao segmento de ferro e aço. A empresa comercializa produtos como perfis, metalon, cantoneiras, telhas de zinco, tubos, laminados e diversos itens voltados para construção, serralheria, manutenção e uso profissional.",
} as const;

export const navItems: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Produtos", href: "/#produtos" },
  { label: "Contato", href: "/#contato" },
];

export const aboutHighlights = [
  {
    title: "Atendimento para profissionais",
    description:
      "Soluções para construtores, serralheiros, manutenção industrial e clientes em geral.",
  },
  {
    title: "Mix completo de produtos",
    description:
      "Linha pensada para obra, serralheria, reformas, manutenção e uso profissional.",
  },
  {
    title: "Qualidade e variedade",
    description:
      "Foco em materiais confiáveis, marcas reconhecidas e itens essenciais para o dia a dia.",
  },
  {
    title: "Presença local forte",
    description:
      "Empresa tradicional em Santa Helena de Goiás, com atendimento próximo e ágil.",
  },
];

export const differentials: Differential[] = [
  {
    title: "Tradição desde 1988",
    description:
      "Experiência de mercado construída ao longo de décadas no segmento de metais e ferragens.",
    icon: Clock3,
  },
  {
    title: "Variedade em ferro e aço",
    description:
      "Perfis, metalon, tubos, vergalhão, laminados e outros materiais para diferentes demandas.",
    icon: SquareStack,
  },
  {
    title: "Produtos para construção",
    description:
      "Itens voltados para obra, serralheria, manutenção e aplicações profissionais.",
    icon: Hammer,
  },
  {
    title: "Atendimento direto pelo WhatsApp",
    description:
      "Contato rápido para orçamento, dúvidas, consulta de produtos e suporte comercial.",
    icon: MessageCircle,
  },
  {
    title: "Localização estratégica",
    description:
      "Atendimento em Santa Helena de Goiás com presença forte na região e fácil acesso.",
    icon: MapPin,
  },
  {
    title: "Confiança e bom atendimento",
    description:
      "Compromisso com qualidade, agilidade e relacionamento comercial de longo prazo.",
    icon: ShieldCheck,
  },
];

export const products: Product[] = [
  {
    name: "Perfis",
    description: "Perfis metálicos para estruturas, serralheria e aplicações industriais.",
    category: "Ferro e aço",
    needs: ["Serralheria", "Construção"],
    featured: true,
  },
  {
    name: "Metalon",
    description: "Metalon para obras, esquadrias, portões e estruturas metálicas.",
    category: "Ferro e aço",
    needs: ["Serralheria", "Construção"],
    featured: true,
  },
  {
    name: "Cantoneiras",
    description: "Cantoneiras para reforço, acabamento e montagem estrutural.",
    category: "Ferragens",
    needs: ["Serralheria", "Instalações"],
    featured: true,
  },
  {
    name: "Telhas de Zinco",
    description: "Cobertura resistente para galpões, áreas externas e construções diversas.",
    category: "Construção",
    needs: ["Coberturas", "Construção"],
    featured: true,
  },
  {
    name: "Tubos",
    description: "Tubos para serralheria, condução e aplicações estruturais variadas.",
    category: "Ferro e aço",
    needs: ["Serralheria", "Instalações"],
    featured: true,
  },
  {
    name: "Laminados",
    description: "Laminados para fabricação, manutenção, reforço e soluções industriais.",
    category: "Ferro e aço",
    needs: ["Serralheria", "Manutenção"],
    featured: true,
  },
  {
    name: "Produtos de ferro e aço",
    description: "Linha ampla para construção, manutenção, serralheria e uso profissional.",
    category: "Ferro e aço",
    needs: ["Construção", "Serralheria"],
    featured: true,
  },
  {
    name: "Fechadura Elétrica",
    description: "Solução prática para controle de acesso em portões e entradas.",
    category: "Ferragens",
    needs: ["Instalações", "Manutenção"],
  },
  {
    name: "Avental de raspas",
    description: "Proteção reforçada para atividades com solda e serviços pesados.",
    category: "EPIs",
    needs: ["Solda e proteção", "Manutenção"],
  },
  {
    name: "Arame Galvanizado",
    description: "Arame resistente para cercamento, fixação e aplicações gerais.",
    category: "Ferragens",
    needs: ["Construção", "Instalações"],
  },
  {
    name: "Corrente Galvanizada",
    description: "Corrente com proteção anticorrosiva para uso interno e externo.",
    category: "Ferragens",
    needs: ["Manutenção", "Instalações"],
  },
  {
    name: "Luva Vaqueta cano longo",
    description: "EPI indicado para proteção extra em serviços exigentes.",
    category: "EPIs",
    needs: ["Solda e proteção", "Manutenção"],
  },
  {
    name: "Jogo de chaves com catraca 8 a 19 milímetros",
    description: "Ferramenta versátil para manutenção, montagem e reparos.",
    category: "Ferramentas",
    needs: ["Manutenção", "Instalações"],
  },
  {
    name: "Carrinho de mão extra forte",
    description: "Apoio robusto para transporte de materiais em obra e manutenção.",
    category: "Construção",
    needs: ["Construção", "Manutenção"],
  },
  {
    name: "Martelete perfurador e rompedor",
    description: "Desempenho para perfuração e demolição em aplicações profissionais.",
    category: "Ferramentas",
    needs: ["Construção", "Manutenção"],
  },
  {
    name: "Mangueira preta",
    description: "Mangueira para usos diversos em manutenção, irrigação e apoio operacional.",
    category: "Construção",
    needs: ["Manutenção", "Instalações"],
  },
  {
    name: "Nível a laser",
    description: "Precisão no alinhamento e nivelamento em obras e instalações.",
    category: "Ferramentas",
    needs: ["Construção", "Instalações"],
  },
  {
    name: "Máscara de solda automática com regulagem",
    description: "Proteção com praticidade para processos de soldagem.",
    category: "EPIs",
    needs: ["Solda e proteção"],
  },
  {
    name: "Vergalhão",
    description: "Material essencial para reforço estrutural em obras e fundações.",
    category: "Ferro e aço",
    needs: ["Construção"],
  },
  {
    name: "Treliça",
    description: "Estrutura metálica para lajes, reforço e aplicações construtivas.",
    category: "Construção",
    needs: ["Construção"],
  },
  {
    name: "Telhas metálicas",
    description: "Coberturas metálicas para soluções residenciais, comerciais e industriais.",
    category: "Construção",
    needs: ["Coberturas", "Construção"],
  },
  {
    name: "Ferro quadrado",
    description: "Perfil metálico para fabricação, serralheria e estruturação.",
    category: "Ferro e aço",
    needs: ["Serralheria", "Construção"],
  },
  {
    name: "Ferro redondo",
    description: "Item versátil para produção, reforço e acabamento metálico.",
    category: "Ferro e aço",
    needs: ["Serralheria", "Manutenção"],
  },
  {
    name: "Cantoneira",
    description: "Peça metálica para reforço, acabamento e projetos estruturais.",
    category: "Ferro e aço",
    needs: ["Serralheria", "Construção"],
  },
  {
    name: "Metalon retangular",
    description: "Perfil retangular para estruturas, portões, grades e projetos sob medida.",
    category: "Ferro e aço",
    needs: ["Serralheria", "Construção"],
  },
  {
    name: "Metalon quadrado",
    description: "Perfil quadrado para serralheria, estruturas e acabamento resistente.",
    category: "Ferro e aço",
    needs: ["Serralheria", "Construção"],
  },
];

const preferredProductCategoryOrder: ProductCategory[] = [
  "Ferro e aço",
  "Ferragens",
  "Ferramentas",
  "EPIs",
  "Construção",
];

const preferredNeedOrder: ProductNeed[] = [
  "Construção",
  "Serralheria",
  "Coberturas",
  "Manutenção",
  "Solda e proteção",
  "Instalações",
];

const derivedProductCategories = [...new Set(products.map((product) => product.category))];
const derivedNeeds = [...new Set(products.flatMap((product) => product.needs))];

export const productCategories = [
  ...preferredProductCategoryOrder.filter((category) =>
    derivedProductCategories.includes(category),
  ),
  ...derivedProductCategories.filter(
    (category) => !preferredProductCategoryOrder.includes(category),
  ),
];

export const productNeeds = [
  ...preferredNeedOrder.filter((need) => derivedNeeds.includes(need)),
  ...derivedNeeds.filter((need) => !preferredNeedOrder.includes(need)),
];

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  companyInfo.address,
)}&output=embed`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  companyInfo.address,
)}`;

export function getWhatsAppLink(message: string) {
  return `${companyInfo.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppLink(product: Product) {
  const primaryNeed = product.needs[0];

  return getWhatsAppLink(
    `Olá! Tenho interesse no produto: ${product.name}. Categoria: ${product.category}. Uso principal: ${primaryNeed}. Pode me passar mais informações e orçamento?`,
  );
}

export function getSelectionWhatsAppLink(
  category: ProductCategory,
  need?: ProductNeed | null,
) {
  const selectionText = need
    ? `${category} para ${need.toLowerCase()}`
    : category;

  return getWhatsAppLink(
    `Olá! Quero um orçamento de ${selectionText}. Pode me mostrar opções e valores?`,
  );
}

export const heroFeatures = [
  {
    title: "Atendimento comercial ágil",
    description: "Solicite informações e orçamento direto pelo WhatsApp.",
    icon: MessageCircle,
  },
  {
    title: "Linha para obra e serralheria",
    description: "Produtos para construção, manutenção e uso profissional.",
    icon: Wrench,
  },
  {
    title: "Empresa tradicional na região",
    description: "Confiança de quem atende Santa Helena de Goiás desde 1988.",
    icon: Building2,
  },
];
