import Link from "next/link";
import { cn } from "cn";

import { ProductImage } from "@/components/products/product-image";
import { StockBadge } from "@/components/products/stock-badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { formatPrice } from "@/lib/format";
import { gameLabels, type MachineProduct } from "@/lib/machines/types";

export function ProductCard({ product, href }: { product: MachineProduct; href: string }) {
  const soldOut = product.stock <= 0;

  return (
    <Link href={href} className="group rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
      <Card className={cn("h-full gap-0 overflow-hidden pt-0 transition-colors group-hover:bg-muted/50", soldOut && "opacity-60")}>
        <ProductImage
          src={product.image}
          alt={product.name}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="border-b"
        />
        <CardContent className="flex flex-1 flex-col gap-1 py-3">
          <span className="text-xs text-muted-foreground">{gameLabels[product.game]}</span>
          <span className="font-medium leading-snug">{product.name}</span>
        </CardContent>
        <CardFooter className="flex flex-wrap items-center justify-between gap-2 pt-3">
          <span className="font-semibold">{formatPrice(product.priceCents)}</span>
          <StockBadge stock={product.stock} />
        </CardFooter>
      </Card>
    </Link>
  );
}
