"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Springt zum Anker aus der URL (#bestand, #weg), sobald der Inhalt da ist. Next.js sucht das Ziel nur einmal
 * direkt beim Seitenwechsel; steht dort noch das Skeleton, bliebe die Seite sonst an der alten Scrollposition.
 * Gehört in den nachgeladenen Teil der Seite, der die Anker enthält.
 */
export function ScrollToHash() {
  // Nur einmal: Beim Zurückgehen soll die gemerkte Scrollposition gelten.
  const done = useRef(false);

  useLayoutEffect(() => {
    if (done.current) return;
    done.current = true;
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return null;
}
