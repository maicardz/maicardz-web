import { cn } from "cn";

import * as paths from "@/components/brand-paths";

/** „maicardz“ als Text: immer klein, das „z“ in Markenrot. */
export function BrandName({ className }: { className?: string }) {
  return (
    <span className={className}>
      maicard<span className="text-brand">z</span>
    </span>
  );
}

function Paths({ d, className }: { d: string[]; className: string }) {
  return (
    <g className={className}>
      {d.map((path) => (
        <path key={path.slice(0, 32)} d={path} />
      ))}
    </g>
  );
}

/** Schriftzug mit Unterstrich. Farben kommen aus dem Theme, passt also zu Light und Dark. */
function WordmarkPaths() {
  return (
    <>
      <Paths d={paths.letterShadows} className="fill-foreground/25" />
      <Paths d={paths.underline} className="fill-foreground" />
      <Paths d={paths.letters} className="fill-foreground" />
      <Paths d={paths.z} className="fill-brand" />
    </>
  );
}

/** Schriftzug aus dem Logo. Größe über die Höhe steuern, z. B. `h-9`. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="56 458 968 202" role="img" aria-label="maicardz" className={cn("w-auto", className)}>
      <WordmarkPaths />
    </svg>
  );
}

/** Vollständiges Logo mit Karten und Kreisbögen. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="56 156 968 768" role="img" aria-label="maicardz" className={cn("h-auto", className)}>
      <Paths d={paths.arcTop} className="fill-brand" />
      <Paths d={paths.arcBottom} className="fill-foreground/30" />
      <Paths d={paths.cards} className="fill-foreground" />
      <Paths d={paths.cardHighlights} className="fill-foreground/35" />
      <WordmarkPaths />
    </svg>
  );
}
