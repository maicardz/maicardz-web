import Image from "next/image";
import { cn } from "cn";

import { CardBack } from "@/components/card-back";

type ProductImageProps = {
  /** Bild aus dem Repo (/products/…) oder aus Nayax (https://…). Ohne Bild: maicardz-Kartenrückseite. */
  src?: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function ProductImage({ src, alt, sizes, className, priority }: ProductImageProps) {
  return (
    <div className={cn("relative aspect-square overflow-hidden bg-muted", className)}>
      {src ? (
        // Produktbilder sind fertig gestaltete, quadratische Kacheln und füllen die Fläche.
        // Bilder aus Nayax liegen auf fremden Servern und werden unverändert geladen.
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={/^https?:\/\//.test(src)}
          className="object-cover"
        />
      ) : (
        <CardBackTile label={alt} />
      )}
    </div>
  );
}

/**
 * maicardz-Kartenrückseite in der Bildfläche: Ersatz für fehlende Produktbilder und,
 * mit `loading`, Platzhalter solange der Bestand lädt.
 */
export function CardBackTile({ label, loading }: { label?: string; loading?: boolean }) {
  return (
    <div
      className="flex size-full items-center justify-center"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <CardBack
        className={cn(
          "aspect-5/7 h-3/4 w-auto -rotate-3 rounded-xl border-2 shadow-lg",
          loading && "animate-pulse motion-reduce:animate-none",
        )}
      />
    </div>
  );
}
