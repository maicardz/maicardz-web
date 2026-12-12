import { CardBackTile } from "@/components/products/product-image";
import { Skeleton } from "@/components/ui/skeleton";

/** Platzhalter in Form einer ProductCard: Die maicardz-Kartenrückseite steht sofort da, Texte laden nach. */
export function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col gap-2 rounded-2xl border bg-card p-2 shadow-xs" aria-hidden>
      <div className="flex items-center justify-between gap-2 px-1.5 pt-1">
        <Skeleton className="h-3 w-14" />
        <Skeleton className="h-4 w-10" />
      </div>
      <div className="relative aspect-square overflow-hidden rounded-xl border bg-paper">
        <CardBackTile loading />
      </div>
      <div className="flex flex-col gap-1.5 px-1.5 pb-1">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
}
