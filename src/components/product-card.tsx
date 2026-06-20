import { ArrowRight, MessageCircle } from "lucide-react";

import { getProductWhatsAppLink } from "@/data/site";
import type { Product } from "@/data/site";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-black/8 bg-white p-6 shadow-[0_18px_45px_rgba(17,17,17,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(17,17,17,0.14)]">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-brand-yellow/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-black">
          {product.category}
        </span>
        {product.featured ? (
          <span className="rounded-full bg-brand-red px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white">
            Destaque
          </span>
        ) : null}
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <h3 className="text-xl font-bold text-brand-black">{product.name}</h3>
        <p className="mt-3 text-sm leading-7 text-brand-muted">{product.description}</p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-brand-red">
          Ideal para {product.needs.join(" • ")}
        </p>
      </div>

      <a
        href={getProductWhatsAppLink(product)}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-brand-black px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-red"
      >
        <MessageCircle className="h-4 w-4" />
        Comprar pelo WhatsApp
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    </article>
  );
}
