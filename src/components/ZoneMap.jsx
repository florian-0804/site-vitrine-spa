/**
 * Carte Leaflet — chargée à la demande par la section Zone (React.lazy),
 * jamais pendant le pré-rendu (Leaflet a besoin du navigateur).
 */
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function ZoneMap({ center, brand, radius, popupTitle, popupText }) {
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

  return (
    <MapContainer center={center} zoom={radius ? 10 : 15} scrollWheelZoom={false} className="w-full h-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={center} icon={markerIcon} alt={popupTitle}>
        <Popup>
          <strong>{popupTitle}</strong>
          <br />
          {popupText}
        </Popup>
      </Marker>
      {radius && (
        <Circle center={center} radius={radius} pathOptions={{ color: brand, fillColor: brand, fillOpacity: 0.1 }} />
      )}
    </MapContainer>
  );
}
