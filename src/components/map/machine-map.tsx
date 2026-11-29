"use client";

import "leaflet/dist/leaflet.css";

import { divIcon, latLngBounds } from "leaflet";
import Link from "next/link";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

export type MapMarker = {
  slug: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  active: boolean;
};

const markerIcon = (active: boolean) =>
  divIcon({
    className: "",
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28],
    html: `<span class="block size-7 rounded-full rounded-br-none rotate-45 border-2 border-background shadow-md ${
      active ? "bg-primary" : "bg-muted-foreground"
    }"></span>`,
  });

export default function MachineMap({ markers }: { markers: MapMarker[] }) {
  const single = markers.length === 1 ? markers[0] : undefined;
  const bounds =
    markers.length > 1 ? latLngBounds(markers.map((m) => [m.lat, m.lng])).pad(0.2) : undefined;

  return (
    <MapContainer
      center={single ? [single.lat, single.lng] : undefined}
      zoom={single ? 16 : undefined}
      bounds={bounds}
      scrollWheelZoom={false}
      className="size-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {markers.map((marker) => (
        <Marker key={marker.slug} position={[marker.lat, marker.lng]} icon={markerIcon(marker.active)}>
          <Popup>
            <span className="flex flex-col gap-1">
              <Link href={`/automaten/${marker.slug}`} className="font-semibold">
                {marker.name}
              </Link>
              <span>{marker.address}</span>
            </span>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
