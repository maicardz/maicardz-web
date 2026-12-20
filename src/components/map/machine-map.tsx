"use client";

import "leaflet/dist/leaflet.css";

import { divIcon, latLngBounds, map as createMap, marker as createMarker, tileLayer } from "leaflet";
import { useEffect, useRef } from "react";

export type MapMarker = {
  slug: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  active: boolean;
  googleMapsUrl?: string;
};

const markerIcon = (active: boolean) =>
  divIcon({
    className: "",
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28],
    html: `<span class="relative block size-7">
      ${active ? '<span class="absolute inset-0 animate-live rounded-full bg-brand/60 motion-reduce:hidden"></span>' : ""}
      <span class="absolute inset-0 rotate-45 rounded-full rounded-br-none border-2 border-background shadow-md ${
        active ? "bg-brand" : "bg-muted-foreground"
      }"></span>
    </span>`,
  });

function popupContent(marker: MapMarker): HTMLElement {
  const wrapper = document.createElement("span");
  wrapper.className = "flex flex-col gap-1";
  const link = document.createElement("a");
  link.href = `/automaten/${marker.slug}`;
  link.className = "font-semibold";
  link.textContent = marker.name;
  const address = document.createElement("span");
  address.textContent = marker.address;
  wrapper.append(link, address);
  if (marker.googleMapsUrl) {
    const google = document.createElement("a");
    google.href = marker.googleMapsUrl;
    google.target = "_blank";
    google.rel = "noopener noreferrer";
    google.textContent = "Auf Google Maps ansehen ↗";
    wrapper.append(google);
  }
  return wrapper;
}

/**
 * Leaflet direkt statt react-leaflet: Next.js versteckt Seiten bei der Navigation mit <Activity>
 * und führt dabei Effect-Cleanups aus. Karte deshalb pro Effect-Durchlauf komplett neu anlegen
 * und wieder entfernen, sonst „Map container is being reused by another instance“.
 */
export default function MachineMap({ markers }: { markers: MapMarker[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const markersKey = JSON.stringify(markers);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const items: MapMarker[] = JSON.parse(markersKey);

    const map = createMap(container, { scrollWheelZoom: false });
    tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      // Theme-abhängig: im Dark Mode werden die OSM-Kacheln invertiert und farblich zurückgedreht.
      className:
        "transition-[filter] duration-300 dark:invert dark:hue-rotate-180 dark:brightness-90 dark:contrast-90 dark:saturate-50",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende',
    }).addTo(map);

    for (const item of items) {
      createMarker([item.lat, item.lng], { icon: markerIcon(item.active), title: item.name })
        .bindPopup(() => popupContent(item))
        .addTo(map);
    }

    if (items.length === 1) {
      map.setView([items[0].lat, items[0].lng], 16);
    } else if (items.length > 1) {
      map.fitBounds(latLngBounds(items.map((item) => [item.lat, item.lng])).pad(0.2));
    }

    return () => {
      map.remove();
    };
  }, [markersKey]);

  return <div ref={containerRef} className="size-full" />;
}
