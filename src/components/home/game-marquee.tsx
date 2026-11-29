import { gameLabels } from "@/lib/machines/types";

const games = Object.entries(gameLabels)
  .filter(([key]) => key !== "sonstiges")
  .map(([, label]) => label);

// Eine Hälfte muss breiter sein als der Bildschirm, damit das Band nahtlos läuft.
const half = [...games, ...games, ...games];

/** Endloses Laufband mit den TCGs. Pausiert bei Hover und bei „Bewegung reduzieren“. */
export function GameMarquee() {
  return (
    <div
      className="group relative overflow-hidden border-y bg-card/60 py-4 mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      aria-label={`Im Sortiment: ${games.join(", ")}`}
    >
      {/* Zweimal derselbe Inhalt, Animation verschiebt um genau eine Hälfte (-50 %) */}
      <ul
        aria-hidden
        className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none"
      >
        {[...half, ...half].map((game, index) => (
          <li key={index} className="flex shrink-0 items-center gap-10 pr-10">
            <span className="font-heading text-2xl font-bold tracking-tight whitespace-nowrap sm:text-3xl">{game}</span>
            <span className="size-2 rotate-45 bg-brand" />
          </li>
        ))}
      </ul>
    </div>
  );
}
