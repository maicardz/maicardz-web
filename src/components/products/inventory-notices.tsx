import { TriangleAlertIcon } from "lucide-react";

/** Hinweis, wenn der Bestand gerade nicht abgerufen werden kann. */
export function InventoryUnavailableNotice() {
  return (
    <p className="flex items-start gap-2 rounded-xl border border-dashed p-3 text-sm text-muted-foreground">
      <TriangleAlertIcon className="mt-0.5 size-4 shrink-0" />
      <span>Der aktuelle Bestand kann gerade nicht geladen werden. Bitte versuche es in ein paar Minuten noch einmal.</span>
    </p>
  );
}
