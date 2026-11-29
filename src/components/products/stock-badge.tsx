import { cn } from "cn";

export function StockBadge({ stock, className }: { stock: number; className?: string }) {
  if (stock <= 0) {
    return (
      <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground", className)}>
        <span className="size-1.5 rounded-full bg-muted-foreground/50" />
        Ausverkauft
      </span>
    );
  }

  const low = stock <= 2;
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium", low && "text-brand", className)}>
      <span className="relative flex size-1.5">
        <span
          className={cn(
            "absolute inset-0 rounded-full animate-live motion-reduce:hidden",
            low ? "bg-brand" : "bg-emerald-500",
          )}
        />
        <span className={cn("relative size-1.5 rounded-full", low ? "bg-brand" : "bg-emerald-500")} />
      </span>
      {low ? `Nur noch ${stock}` : `${stock} verfügbar`}
    </span>
  );
}
