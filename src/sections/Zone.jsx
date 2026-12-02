import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import siteConfig from "../config/site.config";

const brand = siteConfig.theme?.primary ?? "#2563eb";

// Marqueur SVG aux couleurs de la marque (aucune image externe)
const markerIcon = L.divIcon({
  className: "",
  html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 32" width="32" height="42" aria-hidden="true">
    <path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 32 12 32s12-11.2 12-20.1C24 5.3 18.6 0 12 0z" fill="${brand}"/>
    <circle cx="12" cy="12" r="4.5" fill="#fff"/>
  </svg>`,
  iconSize: [32, 42],
  iconAnchor: [16, 42],
  popupAnchor: [0, -38],
});

const formatKm = (meters) => `${Math.round(meters / 100) / 10} km`.replace(".", ",");

export default function Zone() {
  const { zone, coordinates, address } = siteConfig;
  if (!zone || !coordinates) return null;

  const center = [coordinates.latitude, coordinates.longitude];
  const showRadius = zone.type === "radius" && zone.radius > 0;
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${coordinates.latitude},${coordinates.longitude}`;

  return (
    <section id="zone" className="scroll-mt-24 py-20 px-6 flex flex-col items-center">
      <div className="text-center max-w-3xl">
        <h2>{zone.title}</h2>
        {zone.description && <p className="mt-10 text-gray-600 text-lg">{zone.description}</p>}
      </div>

      <div className="mt-12 w-full max-w-4xl h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-gray-200 isolate">
        <MapContainer
          center={center}
          zoom={showRadius ? 10 : 15}
          scrollWheelZoom={false}
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={center} icon={markerIcon} alt={zone.popupTitle}>
            <Popup>
              <strong>{zone.popupTitle}</strong>
              <br />
              {showRadius
                ? `Intervention jusqu'à ${formatKm(zone.radius)}`
                : `${address.street}, ${address.zip} ${address.city}`}
            </Popup>
          </Marker>

          {showRadius && (
            <Circle
              center={center}
              radius={zone.radius}
              pathOptions={{ color: brand, fillColor: brand, fillOpacity: 0.1 }}
            />
          )}
        </MapContainer>
      </div>

      {zone.type === "location" && (
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary-dark transition"
        >
          Itinéraire
        </a>
      )}
    </section>
  );
}
