import { InfoIcon, TriangleAlertIcon } from "lucide-react";

/** Hinweis, solange nur das Sortiment angezeigt wird und nicht der echte Bestand aus Nayax. Preise zeigen wir nicht. */
export function AssortmentNotice() {
  return (
    <p className="flex items-start gap-2 rounded-xl border border-brand/30 bg-brand/5 p-3 text-sm">
      <InfoIcon className="mt-0.5 size-4 shrink-0 text-brand" />
      <span>
        <strong className="font-medium">Unser Sortiment:</strong> Diese Produkte führen wir im Automaten. Bald siehst du
        hier auch, wie viele davon gerade verfügbar sind.
      </span>
    </p>
  );
}

/** Hinweis, wenn der Bestand gerade nicht abgerufen werden kann. */
export function InventoryUnavailableNotice() {
  return (
    <p className="flex items-start gap-2 rounded-xl border border-dashed p-3 text-sm text-muted-foreground">
      <TriangleAlertIcon className="mt-0.5 size-4 shrink-0" />
      <span>Der aktuelle Bestand kann gerade nicht geladen werden. Bitte versuche es in ein paar Minuten noch einmal.</span>
    </p>
  );
}
