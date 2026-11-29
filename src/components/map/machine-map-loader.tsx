"use client";

import dynamic from "next/dynamic";
import { cn } from "cn";

import type { MapMarker } from "@/components/map/machine-map";
import { Skeleton } from "@/components/ui/skeleton";

// Leaflet braucht `window`, deshalb nur im Browser laden.
const MachineMap = dynamic(() => import("@/components/map/machine-map"), {
  ssr: false,
  loading: () => <Skeleton className="size-full rounded-none" />,
});

export function MachineMapLoader({ markers, className }: { markers: MapMarker[]; className?: string }) {
  return (
    // `isolate` hält die z-Indizes von Leaflet unter dem Sticky-Header.
    <div className={cn("isolate overflow-hidden rounded-2xl border bg-muted", className)}>
      <MachineMap markers={markers} />
    </div>
  );
}
