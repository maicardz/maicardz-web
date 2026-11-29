import Image from "next/image";
import { cn } from "cn";

import logoDark from "@/assets/brand/logo-dark.png";
import logoLight from "@/assets/brand/logo-light.png";
import wordmarkDark from "@/assets/brand/wordmark-dark.png";
import wordmarkLight from "@/assets/brand/wordmark-light.png";

/** „maicardz“ als Text: immer klein, das „z“ in Markenrot. */
export function BrandName({ className }: { className?: string }) {
  return (
    <span className={className}>
      maicard<span className="text-brand">z</span>
    </span>
  );
}

/** Schriftzug aus dem Logo, je nach Farbschema hell oder dunkel. */
export function Wordmark({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <>
      <Image src={wordmarkLight} alt="maicardz" priority={priority} className={cn("w-auto dark:hidden", className)} />
      <Image src={wordmarkDark} alt="maicardz" priority={priority} className={cn("hidden w-auto dark:block", className)} />
    </>
  );
}

/** Vollständiges Logo mit Karten und Kreis. */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <>
      <Image src={logoLight} alt="maicardz" priority={priority} className={cn("h-auto dark:hidden", className)} />
      <Image src={logoDark} alt="maicardz" priority={priority} className={cn("hidden h-auto dark:block", className)} />
    </>
  );
}
