import { cn } from "cn";

/**
 * Einblenden per CSS (tw-animate-css) für Inhalte im ersten sichtbaren Bereich.
 * Läuft sofort, ohne auf JavaScript zu warten, und ist ohne JS trotzdem sichtbar.
 */
export function FadeIn({
  children,
  className,
  delay = "none",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: "none" | "short" | "long";
}) {
  return (
    <div
      className={cn(
        "animate-in duration-700 ease-out fill-mode-both fade-in slide-in-from-bottom-4 motion-reduce:animate-none",
        delay === "short" && "delay-150",
        delay === "long" && "delay-300",
        className,
      )}
    >
      {children}
    </div>
  );
}
