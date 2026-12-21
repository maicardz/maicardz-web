"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { animate, AnimatePresence, motion, useMotionValue, type Variants } from "motion/react";
import { ArrowRightIcon, BanknoteIcon, CreditCardIcon, HandIcon, MapPinIcon, ScanSearchIcon, type LucideIcon } from "lucide-react";
import { cn } from "cn";

import { BrandName } from "@/components/brand";
import { BoosterPack, TearingPack, WIGGLE_S } from "@/components/booster-pack";
import { CardBack } from "@/components/card-back";

type Step = {
  title: string;
  text: string;
  icon: LucideIcon;
  pack: string;
  ink: string;
  /** Wohin der geöffnete Booster führt. Ohne Automaten mit Sortiment immer zur Übersicht. */
  href: (machineSlug?: string) => string;
  /** Hinweis während der Öffnung, wohin es gleich geht. */
  next: string;
};

const machineHref = (hash: string) => (slug?: string) => (slug ? `/automaten/${slug}#${hash}` : "/automaten");

const steps: Step[] = [
  {
    title: "Automat finden",
    text: "Auf der Karte siehst du, wo unsere Automaten stehen und wann du hinkommst.",
    icon: MapPinIcon,
    pack: "text-brand",
    ink: "text-brand-foreground",
    href: () => "/automaten",
    next: "Zu den Automaten",
  },
  {
    title: "Sortiment checken",
    text: "Schau vorher nach, welche Booster und Boxen es im Automaten gibt.",
    icon: ScanSearchIcon,
    pack: "text-foreground",
    ink: "text-background",
    href: machineHref("bestand"),
    next: "Zum Sortiment",
  },
  {
    title: "Vor Ort ziehen",
    text: "Fachnummer tippen, bar oder mit Karte zahlen, mitnehmen. Direkt am Automaten, ohne Wartezeit.",
    icon: HandIcon,
    pack: "text-brand",
    ink: "text-brand-foreground",
    href: machineHref("weg"),
    next: "Zur Wegbeschreibung",
  },
];

/** Fachnummern wie am echten Automaten: Reihe, dann Spalte (11 … 55). Die Schritte liegen in Spalte 1. */
const slotCode = (index: number) => `${index + 1}1`;

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "OK"];
const keyLabels: Record<string, string> = { C: "Eingabe löschen", OK: "Bestätigen" };
const trayTilt = [-78, -96, -70];
/** Booster in der Ausgabe im Verhältnis zur geöffneten Packung (w-11 zu w-28). */
const TRAY_SCALE = 0.4;

const ease = [0.22, 1, 0.36, 1] as const;
const slotVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (index: number) => ({ opacity: 1, y: 0, transition: { duration: 0.55, ease, delay: 0.1 + index * 0.12 } }),
};

type SlotState = "full" | "dropping" | "empty";
type TrayItem = { id: number; index: number };
/** Wo der Booster beim Loslassen war (Viewport-Mitte), damit die Öffnung dort weitermacht. */
type Origin = { x: number; y: number; rotate: number };
type Opening = TrayItem & { from: Origin };

/**
 * „So geht's“ als bedienbare Front eines Automaten (hochkant wie das Original): Fachnummer tippen,
 * der Booster fällt in die Ausgabe, dort lässt er sich herausziehen und wird geöffnet. Danach geht es auf
 * die Seite, um die es im Schritt geht. Immer im dunklen Look.
 */
export function VendingSteps({ machineSlug }: { machineSlug?: string }) {
  const router = useRouter();
  const [slots, setSlots] = useState<SlotState[]>(["full", "full", "full"]);
  const [fills, setFills] = useState([0, 0, 0]);
  const [tray, setTray] = useState<TrayItem[]>([]);
  const [input, setInput] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const [opening, setOpening] = useState<Opening | null>(null);

  const nextId = useRef(0);
  const timers = useRef<number[]>([]);
  const trayNodes = useRef(new Map<number, HTMLElement>());
  // Aktuelle Werte für Handler und Timer, ohne veraltete Closures.
  const latest = useRef<{ slots: SlotState[]; input: string; opening: TrayItem | null }>({
    slots,
    input,
    opening: null,
  });
  useEffect(() => {
    latest.current = { ...latest.current, slots, input };
  });

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      // Next.js behält die Seite beim Wegnavigieren im Speicher: Automat für die Rückkehr zurücksetzen.
      latest.current.opening = null;
      setOpening(null);
      setTray([]);
      setSlots(["full", "full", "full"]);
      setInput("");
      setMessage(null);
      setFlash(null);
    },
    [],
  );

  function showMessage(text: string) {
    setMessage(text);
    setInput("");
    later(1100, () => setMessage((current) => (current === text ? null : current)));
  }

  function submit(code: string) {
    const index = steps.findIndex((_, i) => slotCode(i) === code);
    if (index === -1) return showMessage("??");
    if (latest.current.slots[index] !== "full") return showMessage("LEER");
    setSlots((prev) => prev.map((state, i) => (i === index ? "dropping" : state)));
    later(1400, () => setInput((current) => (current === code ? "" : current)));
  }

  function press(key: string) {
    setFlash(key);
    later(160, () => setFlash((current) => (current === key ? null : current)));
    const current = latest.current.input;
    if (key === "C") {
      setInput("");
      setMessage(null);
      return;
    }
    if (key === "OK") {
      if (current.length === 2) submit(current);
      return;
    }
    setMessage(null);
    const next = current.length >= 2 ? key : current + key;
    setInput(next);
    latest.current.input = next;
    if (next.length === 2) submit(next);
  }

  function finishDrop(index: number) {
    setSlots((prev) => prev.map((state, i) => (i === index ? "empty" : state)));
    setTray((prev) => [...prev, { id: nextId.current++, index }]);
  }

  // Herausgezogener Booster wird dort geöffnet, wo er losgelassen wurde; danach füllt sich sein Fach wieder auf.
  function takeOut(item: TrayItem) {
    if (latest.current.opening) return;
    const rect = trayNodes.current.get(item.id)?.getBoundingClientRect();
    const from: Origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, rotate: trayTilt[item.index] }
      : { x: 0, y: 0, rotate: 0 };
    latest.current.opening = item;
    setTray((prev) => prev.filter((other) => other.id !== item.id));
    setOpening({ ...item, from });
    router.prefetch(steps[item.index].href(machineSlug));
    later(OPENING_MS, () => closeOpening(item));
  }

  function closeOpening(item: TrayItem) {
    if (latest.current.opening?.id !== item.id) return;
    latest.current.opening = null;
    setOpening(null);
    setSlots((prev) => prev.map((state, i) => (i === item.index ? "full" : state)));
    setFills((prev) => prev.map((count, i) => (i === item.index ? count + 1 : count)));
    router.push(steps[item.index].href(machineSlug));
  }

  const display = message ?? (input ? input.padEnd(2, "_") : "--");

  return (
    <motion.div
      className="dark relative rounded-[2rem] border-4 border-secondary bg-card p-3 text-foreground shadow-2xl shadow-black/30 sm:p-4"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="grid gap-3">
        {/* Glasscheibe mit den Fächern */}
        <div className="relative overflow-hidden rounded-2xl border bg-background">
          <ol className="grid divide-y">
            {steps.map((step, index) => (
              <motion.li
                key={step.title}
                custom={index}
                variants={slotVariants}
                className="grid grid-cols-[6.5rem_1fr] sm:grid-cols-[7.5rem_1fr]"
              >
                <div className="relative flex h-36 items-end justify-center overflow-hidden pt-4">
                  {slots[index] !== "empty" ? (
                    <motion.div
                      key={fills[index]}
                      className="relative z-10 mb-3"
                      initial={fills[index] === 0 ? false : { y: -60, opacity: 0 }}
                      animate={
                        slots[index] === "dropping"
                          ? {
                              y: [0, -4, 360],
                              rotate: [0, -3, 18],
                              opacity: [1, 1, 0],
                              transition: { duration: 0.75, times: [0, 0.25, 1], ease: "easeIn" },
                            }
                          : { y: 0, rotate: 0, opacity: 1, transition: { type: "spring", stiffness: 220, damping: 18 } }
                      }
                      onAnimationComplete={() => {
                        if (slots[index] === "dropping") finishDrop(index);
                      }}
                    >
                      <StepPack step={step} />
                    </motion.div>
                  ) : null}
                  <Coil className="absolute bottom-1 left-1/2 w-20 -translate-x-1/2 text-muted-foreground/50" />
                </div>
                <div className="flex flex-col justify-center border-l py-4">
                  <div className="flex items-center gap-2 px-4">
                    <span className="rounded-sm bg-brand px-1.5 py-0.5 font-mono text-xs font-bold text-brand-foreground tabular-nums">
                      {slotCode(index)}
                    </span>
                    <h3 className="text-base font-semibold">{step.title}</h3>
                  </div>
                  <p className="px-4 pt-2 text-sm text-muted-foreground">{step.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
          {/* Spiegelung auf der Scheibe */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,oklch(1_0_0/0.07)_0%,transparent_28%,transparent_62%,oklch(1_0_0/0.04)_70%,transparent_78%)]"
          />
        </div>

        {/* Bedienfeld */}
        <div className="grid grid-cols-[1fr_auto] gap-3 rounded-2xl border bg-muted/60 p-3">
          <div className="flex flex-col gap-2">
            <output
              aria-live="polite"
              aria-label="Anzeige"
              className="flex h-12 items-center justify-end rounded-lg border bg-background px-3 font-mono text-2xl font-bold tracking-[0.2em] text-brand tabular-nums"
            >
              <span className={cn(display === "--" && "text-muted-foreground/50")}>{display}</span>
            </output>
            <PayMethod icon={BanknoteIcon} label="Bargeld" />
            <PayMethod icon={CreditCardIcon} label="Karte · Handy" />
          </div>
          <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Tastenfeld">
            {keys.map((key) => (
              <button
                key={key}
                type="button"
                aria-label={keyLabels[key] ?? `Taste ${key}`}
                onClick={() => press(key)}
                className={cn(
                  "flex h-8 min-w-8 items-center justify-center rounded-md border bg-card font-mono text-xs font-semibold shadow-[0_2px_0_var(--border)] transition-colors outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px active:shadow-none",
                  flash === key && "bg-brand text-brand-foreground hover:bg-brand",
                )}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        {/* Ausgabe: Booster lassen sich herausziehen */}
        <div className="relative flex h-24 items-center justify-center gap-1 rounded-2xl border-t-4 border-t-secondary bg-background pt-4 shadow-[inset_0_10px_20px_oklch(0_0_0/0.45)]">
          <span className="absolute top-2.5 left-4 font-mono text-[0.625rem] tracking-[0.25em] text-muted-foreground uppercase">
            Ausgabe
          </span>
          <span
            aria-live="polite"
            className="absolute top-2.5 right-4 font-mono text-[0.625rem] tracking-[0.25em] text-muted-foreground uppercase"
          >
            {tray.length > 0 ? "Rausziehen ↑" : ""}
          </span>
          <AnimatePresence>
            {tray.map((item) => (
              <motion.button
                key={item.id}
                ref={(node) => {
                  if (node) trayNodes.current.set(item.id, node);
                  else trayNodes.current.delete(item.id);
                }}
                type="button"
                aria-label={`Booster „${steps[item.index].title}“ herausnehmen`}
                className="relative z-20 flex w-16 cursor-grab touch-none justify-center rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing"
                // Fällt durch die Klappe in die Ausgabe: beschleunigt, kippt, federt kurz nach.
                initial={{ opacity: 0, y: -64, rotate: 0 }}
                animate={{
                  opacity: 1,
                  y: [-64, 0, -7, 0],
                  rotate: [0, trayTilt[item.index] * 0.85, trayTilt[item.index], trayTilt[item.index]],
                  transition: {
                    default: { duration: 0.55, times: [0, 0.5, 0.72, 1], ease: ["easeIn", "easeOut", "easeIn"] },
                    // Erst sichtbar, wenn er unter der Klappe ist (nicht über dem Tastenfeld).
                    opacity: { duration: 0.08, delay: 0.17 },
                  },
                }}
                // Die Öffnung übernimmt nahtlos an derselben Stelle, daher sofort weg.
                exit={{ opacity: 0, transition: { duration: 0 } }}
                drag
                dragSnapToOrigin
                dragElastic={0.5}
                whileDrag={{ scale: 1.1 }}
                onDragEnd={(_, info) => {
                  if (Math.hypot(info.offset.x, info.offset.y) > 70) takeOut(item);
                }}
                onTap={() => takeOut(item)}
              >
                <StepPack step={steps[item.index]} className="w-11" />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {opening ? (
          <PackOpening
            key={opening.id}
            step={steps[opening.index]}
            from={opening.from}
            onClose={() => closeOpening(opening)}
          />
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

const OPENING_MS = 3500;
/** Packung fliegt in 0,4 s aus der Hand in die Mitte, wackelt, reißt dann auf. */
const OPENING_TEAR = 0.4 + WIGGLE_S;
/** Die Holo-Karte kommt verdeckt heraus und dreht sich dann um. */
const OPENING_FLIP = OPENING_TEAR + 0.75;

// Außen Kartenrückseiten mit Logo, in der Mitte die Holo-Karte mit „Viel Glück!“ (zuletzt, liegt oben).
const openingCards = [
  { wish: false, x: -92, y: -18, rotate: -14 },
  { wish: false, x: 92, y: -12, rotate: 13 },
  { wish: true, x: 0, y: -46, rotate: -2 },
];

const twinkles = [
  { className: "-top-3 -left-3", delay: 0 },
  { className: "-top-4 -right-2", delay: 0.35 },
  { className: "-right-4 bottom-6", delay: 0.7 },
  { className: "bottom-2 -left-4", delay: 1.05 },
];

/**
 * Booster fliegt von der Stelle, an der er losgelassen wurde, über die Ausgabe, reißt auf, drei Karten
 * springen heraus. Danach geht es zur passenden Seite, ein Klick springt sofort dorthin.
 */
function PackOpening({ step, from, onClose }: { step: Step; from: Origin; onClose: () => void }) {
  const packRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const scale = useMotionValue(1);

  // Vor dem ersten Zeichnen an die Loslass-Stelle setzen, dann in die Ruhelage fliegen.
  useLayoutEffect(() => {
    const node = packRef.current;
    if (!node || (from.x === 0 && from.y === 0)) return;
    // Ruhelage ohne eigene Verschiebung messen, sonst rechnet ein zweiter Effektlauf (Strict Mode) falsch.
    node.style.transform = "none";
    const rect = node.getBoundingClientRect();
    const dx = from.x - (rect.left + rect.width / 2);
    const dy = from.y - (rect.top + rect.height / 2);
    x.set(dx);
    y.set(dy);
    rotate.set(from.rotate);
    scale.set(TRAY_SCALE);
    // motion schreibt MotionValues erst im nächsten Frame; ohne das stünde die Packung einen Frame lang
    // in der Ruhelage und spränge dann zur Hand (sichtbares Schnappen).
    node.style.transform = `translateX(${dx}px) translateY(${dy}px) scale(${TRAY_SCALE}) rotate(${from.rotate}deg)`;
    const spring = { type: "spring", stiffness: 170, damping: 20 } as const;
    const controls = [animate(x, 0, spring), animate(y, 0, spring), animate(rotate, 0, spring), animate(scale, 1, spring)];
    return () => controls.forEach((control) => control.stop());
  }, [from, x, y, rotate, scale]);

  return (
    <motion.div
      role="status"
      aria-label={`Booster geöffnet: Viel Glück! ${step.next}`}
      className="absolute inset-0 z-30 flex cursor-pointer items-end justify-center overflow-hidden rounded-[1.75rem] pb-20"
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      onClick={onClose}
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-background/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
      <div className="relative flex h-80 w-full items-end justify-center pb-6">
        {/* Karten liegen hinter der Packung und springen nach dem Aufreißen heraus */}
        {openingCards.map((card, index) => (
          <motion.div
            key={index}
            className="absolute bottom-16 w-24 sm:w-28"
            initial={{ y: 40, x: 0, rotate: 0, scale: 0.7, opacity: 0 }}
            animate={{ y: card.y - 90, x: card.x, rotate: card.rotate, scale: card.wish ? 1.08 : 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 210, damping: 14, delay: OPENING_TEAR + 0.1 + index * 0.13 }}
          >
            {card.wish ? (
              <div className="relative perspective-distant">
                <motion.div
                  className="relative transform-3d"
                  initial={{ rotateY: 180 }}
                  animate={{ rotateY: 0 }}
                  transition={{ type: "spring", stiffness: 120, damping: 13, delay: OPENING_FLIP }}
                >
                  <div className="backface-hidden">
                    <WishCard />
                  </div>
                  <div className="absolute inset-0 rotate-y-180 backface-hidden">
                    <CardBack className="rounded-xl border-2 shadow-xl" />
                  </div>
                </motion.div>
                {twinkles.map((twinkle, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    className={cn("absolute text-lg text-[oklch(0.9_0.14_85)] motion-reduce:hidden", twinkle.className)}
                    initial={{ scale: 0, opacity: 0, rotate: 0 }}
                    animate={{ scale: [0, 1.2, 0], opacity: [0, 1, 0], rotate: 90 }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                      delay: OPENING_FLIP + 0.3 + twinkle.delay,
                    }}
                  >
                    ✦
                  </motion.span>
                ))}
              </div>
            ) : (
              <div className="aspect-63/88">
                <CardBack className="rounded-xl border-2 shadow-xl" />
              </div>
            )}
          </motion.div>
        ))}

        {/* Packung: kommt aus der Hand, Lasche fliegt weg, Rest rutscht nach unten aus dem Bild */}
        <motion.div ref={packRef} className="relative" style={{ x, y, rotate, scale }}>
          <motion.div
            animate={{ y: [0, 0, 200], opacity: [1, 1, 0] }}
            transition={{ duration: OPENING_TEAR + 1.1, times: [0, 0.55, 1], ease: "easeIn" }}
          >
            <TearingPack tearAt={OPENING_TEAR} className={cn("w-24 sm:w-28", step.pack)}>
              <StepIcon step={step} />
            </TearingPack>
          </motion.div>
        </motion.div>
      </div>
      <motion.span
        className="absolute inset-x-0 bottom-9 flex items-center justify-center gap-2 text-sm font-semibold"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: OPENING_FLIP + 0.3 }}
      >
        {step.next}
        <ArrowRightIcon className="size-4 text-brand" aria-hidden />
      </motion.span>
    </motion.div>
  );
}

/** Holografische Sammelkarte mit „Viel Glück!“. */
function WishCard() {
  return (
    <div className="relative flex aspect-63/88 flex-col overflow-hidden rounded-xl border-4 border-brand bg-card p-2 shadow-xl shadow-black/40">
      <div className="flex items-center justify-between font-mono text-[0.5625rem] tracking-wide text-muted-foreground">
        <BrandName />
        <span>★</span>
      </div>
      <div className="flex flex-1 items-center justify-center rounded-md border bg-paper px-1 text-center">
        <span className="font-heading text-lg leading-tight font-extrabold text-balance sm:text-xl">Viel Glück!</span>
      </div>
      <div className="pt-1 text-right font-mono text-[0.5625rem] text-muted-foreground tabular-nums">001/001</div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 animate-holo bg-[repeating-linear-gradient(115deg,oklch(0.72_0.19_25/0.5)_0%,oklch(0.86_0.16_85/0.45)_5%,oklch(0.82_0.17_150/0.45)_10%,oklch(0.75_0.14_230/0.5)_15%,oklch(0.7_0.17_300/0.5)_20%,oklch(0.72_0.19_25/0.5)_25%)] bg-size-[300%_300%] mix-blend-color-dodge motion-reduce:animate-none"
      />
    </div>
  );
}

function PayMethod({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-dashed px-3 py-1.5 font-mono text-[0.625rem] tracking-wide text-muted-foreground uppercase">
      {label}
      <Icon aria-hidden className="size-4 shrink-0" />
    </div>
  );
}

/** Booster eines Schritts: Farbe und Icon aus dem Schritt. */
function StepPack({ step, className }: { step: Step; className?: string }) {
  return (
    <BoosterPack className={cn("w-16", step.pack, className)}>
      <StepIcon step={step} />
    </BoosterPack>
  );
}

function StepIcon({ step }: { step: Step }) {
  const Icon = step.icon;
  return <Icon aria-hidden className={cn("size-1/2", step.ink)} />;
}

/** Spirale, auf der die Ware im Fach liegt. */
function Coil({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
      {Array.from({ length: 7 }, (_, i) => (
        <ellipse key={i} cx={10 + i * 13.3} cy={12} rx={6} ry={10} transform={`rotate(-18 ${10 + i * 13.3} 12)`} />
      ))}
    </svg>
  );
}
