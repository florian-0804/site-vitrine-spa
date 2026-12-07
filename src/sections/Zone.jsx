import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import siteConfig from "../config/site.config";
import { formatAddress } from "../utils/address";

// Leaflet (~150 Ko) n'est téléchargé que lorsque la carte approche de l'écran
const ZoneMap = lazy(() => import("../components/ZoneMap"));

const formatKm = (meters) => `${Math.round(meters / 100) / 10} km`.replace(".", ",");

function MapPlaceholder({ label }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gray-100 text-gray-500">
      <FaMapMarkerAlt aria-hidden="true" className="text-4xl text-primary" />
      <span>{label}</span>
    </div>
  );
}

export default function Zone() {
  const { zone, coordinates, address, theme } = siteConfig;
  const containerRef = useRef(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (!zone || !coordinates) return null;

  const center = [coordinates.latitude, coordinates.longitude];
  const radius = zone.type === "radius" && zone.radius > 0 ? zone.radius : null;
  const fullAddress = formatAddress(address);
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${coordinates.latitude},${coordinates.longitude}`;

  return (
    <section id="zone" className="scroll-mt-24 py-20 px-6 flex flex-col items-center">
      <div className="text-center max-w-3xl">
        <h2>{zone.title}</h2>
        {zone.description && <p className="mt-10 text-gray-600 text-lg">{zone.description}</p>}
      </div>

      <div
        ref={containerRef}
        className="mt-12 w-full max-w-4xl h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-gray-200 isolate"
      >
        {showMap ? (
          <Suspense fallback={<MapPlaceholder label="Chargement de la carte…" />}>
            <ZoneMap
              center={center}
              brand={theme?.primary ?? "#2563eb"}
              radius={radius}
              popupTitle={zone.popupTitle}
              popupText={radius ? `Intervention jusqu'à ${formatKm(radius)}` : fullAddress}
            />
          </Suspense>
        ) : (
          <MapPlaceholder label={fullAddress} />
        )}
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
