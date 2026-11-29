import { InfoIcon } from "lucide-react";

/** Hinweis, solange der Bestand aus der Testquelle kommt und nicht aus Nayax. */
export function SampleDataNotice() {
  return (
    <p className="flex items-start gap-2 rounded-xl border border-brand/30 bg-brand/5 p-3 text-sm">
      <InfoIcon className="mt-0.5 size-4 shrink-0 text-brand" />
      <span>
        <strong className="font-medium">Vorschau:</strong> Die Produkte hier sind Beispiele. Der echte Bestand wird
        angezeigt, sobald der Automat angebunden ist.
      </span>
    </p>
  );
}
