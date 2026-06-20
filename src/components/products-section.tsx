"use client";

import { ChevronDown, ChevronUp, Filter, MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";

import { ProductCard } from "@/components/product-card";
import { SectionTitle } from "@/components/section-title";
import {
  PRODUCTS_PER_CATEGORY,
  getSelectionWhatsAppLink,
  productCategories,
  productNeeds,
  products,
  type ProductCategory,
  type ProductNeed,
} from "@/data/site";

const ALL_NEEDS_LABEL = "Todas as necessidades";

export function ProductsSection() {
  const initialCategory = productCategories[0] ?? "Ferro e aço";
  const [activeCategory, setActiveCategory] =
    useState<ProductCategory>(initialCategory);
  const [activeNeed, setActiveNeed] = useState<ProductNeed | null>(null);
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_CATEGORY);

  const categoryCounts = useMemo(
    () =>
      products.reduce(
        (accumulator, product) => {
          accumulator[product.category] = (accumulator[product.category] ?? 0) + 1;
          return accumulator;
        },
        {} as Record<ProductCategory, number>,
      ),
    [],
  );

  const needsInActiveCategory = useMemo(
    () =>
      productNeeds.filter((need) =>
        products.some(
          (product) =>
            product.category === activeCategory && product.needs.includes(need),
        ),
      ),
    [activeCategory],
  );

  const needCounts = useMemo(
    () =>
      products.reduce(
        (accumulator, product) => {
          if (product.category !== activeCategory) {
            return accumulator;
          }

          for (const need of product.needs) {
            accumulator[need] = (accumulator[need] ?? 0) + 1;
          }

          return accumulator;
        },
        {} as Record<ProductNeed, number>,
      ),
    [activeCategory],
  );

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = product.category === activeCategory;
        const matchesNeed = activeNeed ? product.needs.includes(activeNeed) : true;

        return matchesCategory && matchesNeed;
      }),
    [activeCategory, activeNeed],
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMoreProducts = filteredProducts.length > visibleCount;
  const canCollapse = visibleCount > PRODUCTS_PER_CATEGORY;

  const selectionWhatsAppHref = getSelectionWhatsAppLink(
    activeCategory,
    activeNeed,
  );

  const handleCategoryChange = (category: ProductCategory) => {
    setActiveCategory(category);
    setActiveNeed(null);
    setVisibleCount(PRODUCTS_PER_CATEGORY);
  };

  const handleNeedChange = (need: ProductNeed | null) => {
    setActiveNeed(need);
    setVisibleCount(PRODUCTS_PER_CATEGORY);
  };

  const handleShowMore = () => {
    setVisibleCount((current) => current + PRODUCTS_PER_CATEGORY);
  };

  const handleShowLess = () => {
    setVisibleCount(PRODUCTS_PER_CATEGORY);
  };

  return (
    <section id="produtos" className="scroll-mt-32 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Produtos"
          title="Linha completa para construção, serralheria, manutenção e uso profissional."
          description="Filtre por categoria e necessidade de uso. A vitrine começa com até 6 itens e pode ser expandida dinamicamente."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {productCategories.map((category) => {
            const isActive = category === activeCategory;
            const count = categoryCounts[category] ?? 0;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`inline-flex items-center gap-3 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-brand-red bg-brand-yellow text-brand-black shadow-[0_16px_30px_rgba(225,163,0,0.26)]"
                    : "border-brand-black/10 bg-brand-cream text-brand-black hover:border-brand-red hover:text-brand-red"
                }`}
                aria-pressed={isActive}
              >
                <Filter className={`h-4 w-4 ${isActive ? "text-brand-red" : ""}`} />
                {category}
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                    isActive
                      ? "bg-brand-red text-white"
                      : "bg-white text-brand-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-black/8 bg-brand-cream p-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="inline-flex rounded-full border border-brand-red/15 bg-brand-red/8 px-4 py-1 text-sm font-semibold text-brand-red">
              Filtro por necessidade
            </span>
            <p className="max-w-2xl text-sm leading-7 text-brand-muted">
              Selecione o contexto de uso para refinar a vitrine e falar no WhatsApp
              já com uma mensagem mais certeira.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => handleNeedChange(null)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                activeNeed === null
                  ? "border-brand-black bg-brand-black text-white"
                  : "border-brand-black/10 bg-white text-brand-black hover:border-brand-red hover:text-brand-red"
              }`}
              aria-pressed={activeNeed === null}
            >
              {ALL_NEEDS_LABEL}
            </button>

            {needsInActiveCategory.map((need) => {
              const isActive = need === activeNeed;

              return (
                <button
                  key={need}
                  type="button"
                  onClick={() => handleNeedChange(need)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "border-brand-red bg-brand-red text-white"
                      : "border-brand-black/10 bg-white text-brand-black hover:border-brand-red hover:text-brand-red"
                  }`}
                  aria-pressed={isActive}
                >
                  {need}
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                      isActive ? "bg-white text-brand-red" : "bg-brand-cream text-brand-muted"
                    }`}
                  >
                    {needCounts[need] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <span className="inline-flex rounded-full border border-brand-red/15 bg-brand-red/8 px-4 py-1 text-sm font-semibold text-brand-red">
            Categoria ativa: {activeCategory}
            {activeNeed ? ` • ${activeNeed}` : ""}
          </span>
          <p className="text-sm leading-7 text-brand-muted">
            Exibindo {visibleProducts.length} de {filteredProducts.length} produtos
            para esta seleção.
          </p>
          <a
            href={selectionWhatsAppHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-black px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-red"
          >
            <MessageCircle className="h-4 w-4" />
            Orçar esta seleção no WhatsApp
          </a>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={`${product.category}-${product.name}`} product={product} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {hasMoreProducts ? (
            <button
              type="button"
              onClick={handleShowMore}
              className="inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-black"
            >
              <ChevronDown className="h-4 w-4" />
              Ver mais 6 produtos
            </button>
          ) : null}

          {canCollapse ? (
            <button
              type="button"
              onClick={handleShowLess}
              className="inline-flex items-center gap-2 rounded-full border border-brand-black/12 bg-white px-6 py-3 text-sm font-semibold text-brand-black transition-all duration-300 hover:border-brand-red hover:text-brand-red"
            >
              <ChevronUp className="h-4 w-4" />
              Ver menos
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
