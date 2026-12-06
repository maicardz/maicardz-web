"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SearchIcon } from "lucide-react";

import { ProductCard } from "@/components/products/product-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  categoryLabels,
  gameLabels,
  languageLabels,
  type Game,
  type MachineProduct,
  type ProductCategory,
} from "@/lib/machines/types";

type ProductBrowserProps = {
  machineSlug: string;
  products: MachineProduct[];
};

export function ProductBrowser({ machineSlug, products }: ProductBrowserProps) {
  const [query, setQuery] = useState("");
  const [games, setGames] = useState<string[]>([]);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const deferredQuery = useDeferredValue(query);

  // Ohne Bestandsdaten (Nayax noch nicht angebunden) gibt es nichts zu filtern.
  const hasStock = products.some((product) => product.stock !== undefined);

  const availableGames = useMemo(
    () => (Object.keys(gameLabels) as Game[]).filter((game) => products.some((p) => p.game === game)),
    [products],
  );

  const filtered = useMemo(() => {
    const terms = normalize(deferredQuery).split(/\s+/).filter(Boolean);
    return products.filter((product) => {
      if (onlyAvailable && product.stock !== undefined && product.stock <= 0) return false;
      if (games.length > 0 && !games.includes(product.game)) return false;
      if (terms.length === 0) return true;
      const haystack = normalize(
        [
          product.name,
          gameLabels[product.game],
          categoryLabels[product.category],
          product.language ? languageLabels[product.language] : undefined,
          ...(product.details ?? []),
        ]
          .filter(Boolean)
          .join(" "),
      );
      return terms.every((term) => haystack.includes(term));
    });
  }, [products, deferredQuery, games, onlyAvailable]);

  const sections = useMemo(
    () =>
      (Object.keys(categoryLabels) as ProductCategory[])
        .map((category) => ({ category, items: filtered.filter((product) => product.category === category) }))
        .filter((section) => section.items.length > 0),
    [filtered],
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Produkte durchsuchen, z. B. „Pokémon Booster“"
            aria-label="Produkte durchsuchen"
            className="h-12 rounded-full bg-card pl-10 text-base shadow-xs md:text-base"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {availableGames.length > 1 ? (
            <ToggleGroup
              value={games}
              onValueChange={setGames}
              variant="outline"
              size="sm"
              aria-label="Nach TCG filtern"
              className="flex-wrap"
            >
              {availableGames.map((game) => (
                <ToggleGroupItem
                  key={game}
                  value={game}
                  className="rounded-full bg-card px-3.5 aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
                >
                  {gameLabels[game]}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          ) : (
            <span />
          )}
          {hasStock ? (
            <Label className="gap-2 text-sm font-normal">
              <Switch checked={onlyAvailable} onCheckedChange={setOnlyAvailable} />
              Nur verfügbare
            </Label>
          ) : null}
        </div>
      </div>

      <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase" aria-live="polite">
        {filtered.length === 1 ? "1 Produkt" : `${filtered.length} Produkte`}
      </p>

      {sections.length > 0 ? (
        <div className="flex flex-col gap-10">
          {sections.map(({ category, items }) => (
            <section key={category} className="flex flex-col gap-4" aria-labelledby={`kategorie-${category}`}>
              <div className="flex items-baseline gap-3 border-b pb-2">
                <h3 id={`kategorie-${category}`} className="font-heading text-2xl font-bold tracking-tight">
                  {categoryLabels[category]}
                </h3>
                <span className="font-mono text-xs text-muted-foreground">{items.length}</span>
              </div>
              <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                <AnimatePresence mode="popLayout" initial={false}>
                  {items.map((product, index) => (
                    <motion.li
                      key={product.code}
                      layout
                      initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.9, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 320, damping: 28, delay: Math.min(index, 8) * 0.02 }}
                    >
                      <ProductCard product={product} href={`/automaten/${machineSlug}/${product.slug}`} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            </section>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground"
        >
          Keine Produkte gefunden. Probier einen anderen Suchbegriff oder Filter.
        </motion.div>
      )}
    </div>
  );
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "");
}
