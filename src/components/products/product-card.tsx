import Link from "next/link";
import { cn } from "cn";

import { TiltCard } from "@/components/motion/tilt-card";
import { ProductImage } from "@/components/products/product-image";
import { StockBadge } from "@/components/products/stock-badge";
import { formatPrice } from "@/lib/format";
import { gameLabels, type MachineProduct } from "@/lib/machines/types";

/** Produkt als Sammelkarte. Preis, Bestand und Fächer nur, wenn bekannt (Nayax). */
export function ProductCard({ product, href }: { product: MachineProduct; href: string }) {
  const soldOut = product.stock !== undefined && product.stock <= 0;
  const showFooterMeta = (product.stock !== undefined && !soldOut) || product.slots.length > 0;

  return (
    <Link
      href={href}
      className="group block h-full rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <TiltCard className="h-full rounded-2xl">
        <article className="flex h-full flex-col gap-2 rounded-2xl border bg-card p-2 shadow-xs transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-brand/10">
          <header className="flex items-baseline justify-between gap-2 px-1.5 pt-1">
            <span className="truncate font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase">
              {gameLabels[product.game]}
            </span>
            {product.priceCents !== undefined ? (
              <span className="font-heading text-sm font-bold whitespace-nowrap">{formatPrice(product.priceCents)}</span>
            ) : product.language ? (
              <span className="font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase">
                {product.language}
              </span>
            ) : null}
          </header>

          <div className="relative aspect-square overflow-hidden rounded-xl border bg-paper">
            <ProductImage
              src={product.image}
              alt={product.name}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className={cn(
                "aspect-auto size-full bg-transparent transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100",
                soldOut && "opacity-40 grayscale",
              )}
            />
            {soldOut ? (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="-rotate-12 rounded-md border-2 border-brand bg-card/80 px-2 py-0.5 font-mono text-xs font-bold tracking-widest text-brand uppercase">
                  Ausverkauft
                </span>
              </span>
            ) : null}
          </div>

          <footer className="flex flex-1 flex-col gap-1 px-1.5 pb-1">
            <h3 className="line-clamp-2 text-sm leading-snug font-semibold">{product.name}</h3>
            {showFooterMeta ? (
              <div className="mt-auto flex items-center justify-between gap-2">
                {product.stock !== undefined && !soldOut ? <StockBadge stock={product.stock} /> : <span />}
                <span className="font-mono text-[0.6875rem] text-muted-foreground">{product.slots.join(" · ")}</span>
              </div>
            ) : null}
          </footer>
        </article>
      </TiltCard>
    </Link>
  );
}
