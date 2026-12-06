import Image from "next/image";
import { PackageIcon } from "lucide-react";
import { cn } from "cn";

type ProductImageProps = {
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
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="flex size-full items-center justify-center text-muted-foreground">
          <PackageIcon className="size-1/4" aria-hidden />
        </div>
      )}
    </div>
  );
}
