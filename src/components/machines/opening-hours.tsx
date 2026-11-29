import type { Machine } from "@/lib/machines/types";

export function OpeningHours({ hours }: { hours: Machine["openingHours"] }) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
      {hours.map((entry) => (
        <div key={entry.days} className="contents">
          <dt className="text-muted-foreground">{entry.days}</dt>
          <dd>{entry.hours}</dd>
        </div>
      ))}
    </dl>
  );
}
