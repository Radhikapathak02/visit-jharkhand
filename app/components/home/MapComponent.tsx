"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";

// ✅ Fix default icon issue in Leaflet (Next.js)
const defaultIcon = L.icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

L.Marker.prototype.options.icon = defaultIcon;

// ✅ Component for smooth fly animation to spot
function FlyToSpot({ coords }: { coords: [number, number] }) {
  const map = useMap();

  useEffect(() => {
    if (coords) {
      map.flyTo(coords, 12, { duration: 1.4 });
    }
  }, [coords]);

  return null;
}

export default function MapComponent({
  center,
  zoom,
  label,
  spots,
  onSpotClick,
  activeSpotCoords,
}: {
  center: [number, number];
  zoom: number;
  label: string;
  spots: { name: string; coords: [number, number]; image: string }[];
  onSpotClick?: (spotName: string, coords: [number, number]) => void;
  activeSpotCoords?: [number, number] | null;
}) {
  return (
    <MapContainer
      key={center.toString()} // ✅ Smooth fly when division changes
      center={center}
      zoom={zoom}
      scrollWheelZoom={false}
      className="w-full h-full rounded-xl"
    >
      {/* ✅ Smooth fly animation to clicked spot */}
      {activeSpotCoords && <FlyToSpot coords={activeSpotCoords} />}

      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* ✅ Main Division Marker */}
      <Marker position={center}>
        <Popup className="font-semibold text-gray-800">{label}</Popup>
      </Marker>

      {/* ✅ Multiple Tourism Spots */}
      {spots.map((spot, i) => (
        <Marker
          key={i}
          position={spot.coords}
          eventHandlers={{
            click: () => onSpotClick?.(spot.name, spot.coords),
          }}
        >
          <Popup>
            <div className="font-bold text-gray-900">{spot.name}</div>
            <img
              src={spot.image}
              className="mt-2 w-40 h-24 object-cover rounded"
              alt={spot.name}
            />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
