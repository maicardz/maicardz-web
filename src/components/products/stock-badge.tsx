import { Badge } from "@/components/ui/badge";

export function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) {
    return <Badge variant="destructive">Ausverkauft</Badge>;
  }
  if (stock <= 2) {
    return <Badge variant="secondary">Nur noch {stock}</Badge>;
  }
  return <Badge variant="outline">{stock} verfügbar</Badge>;
}
