"use client";

import { MapContainer, Marker, TileLayer, ZoomControl } from "react-leaflet";
import L from "leaflet";

const unitedKingdomPosition: [number, number] = [54.5, -3.2];

const countryMarker = L.divIcon({
  className: "",
  html: `
    <div class="relative flex flex-col items-center">
      <div class="h-10 w-10 rounded-full bg-[#FFA733] p-2 shadow-[0_6px_14px_rgba(255,167,51,.35)]">
        <div class="h-full w-full rounded-full bg-white"></div>
      </div>
      <div class="-mt-1 h-0 w-0 border-l-[8px] border-r-[8px] border-t-[12px] border-l-transparent border-r-transparent border-t-[#FFA733]"></div>
    </div>
  `,
  iconSize: [44, 52],
  iconAnchor: [22, 52],
});

export function CustomerCountryMap() {
  return (
    <div className="relative h-[338px] overflow-hidden bg-[#F2F2F2]">
      <MapContainer
        center={[52.8, -1.4]}
        zoom={4}
        minZoom={3}
        maxZoom={7}
        scrollWheelZoom={false}
        attributionControl={false}
        zoomControl={false}
        className="h-full w-full"
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
        <Marker position={unitedKingdomPosition} icon={countryMarker} />
        <ZoomControl position="bottomright" />
      </MapContainer>

      <div className="pointer-events-none absolute left-[42%] top-[63%] rounded bg-white px-1.5 py-1 text-[8px] font-semibold text-[#4FCA6A] shadow-sm">
        UNITED KINGDOM - 124 Customers | 40 Products
      </div>
    </div>
  );
}
