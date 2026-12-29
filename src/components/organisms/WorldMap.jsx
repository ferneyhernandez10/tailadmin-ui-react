import { useEffect, useRef } from "react";
import jsVectorMap from "jsvectormap";

import "jsvectormap/dist/jsvectormap.css";
import "jsvectormap/dist/maps/world.js";

const DEFAULT_MARKERS = [
  { name: "United States", coords: [37.0902, -95.7129] },
  { name: "France", coords: [46.2276, 2.2137] },
  { name: "Yemen", coords: [15.5527, 48.5164] },
];

const WorldMap = ({ markers = DEFAULT_MARKERS }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    // 1. Validate that the ref exists (Validar que el ref exista)
    if (!mapRef.current) return;

    // 2. Clear any existing content in the DOM to avoid duplicates (Limpiar cualquier contenido previo en el DOM para evitar duplicados)
    mapRef.current.innerHTML = "";

    // 3. Initialize the map (Inicializar el mapa)
    try {
      mapInstance.current = new jsVectorMap({
        selector: mapRef.current,
        map: "world",
        backgroundColor: "transparent",
        zoomButtons: false,
        zoomOnScroll: true,
        panOnDrag: true,
        regionStyle: {
          initial: {
            fill: "#d0d5dd",
            fillOpacity: 1,
            stroke: "none",
          },
          hover: {
            fill: "#465FFF",
          },
        },
        markerStyle: {
          initial: {
            fill: "#465FFF",
            stroke: "#FFFFFF",
            strokeWidth: 1,
            r: 4,
          },
        },
        markers,
      });
    } catch (error) {
      console.error("Error al inicializar jsVectorMap:", error);
    }

    // 4. Simplified cleanup: Upon unmounting, we only clear the reference and the DOM. (Cleanup simplificado: Al desmontar, solo limpiamos la referencia y el DOM)
    // We avoid calling mapInstance.current.destroy() to prevent an internal error in the library. (Evitamos llamar a mapInstance.current.destroy() para prevenir el error interno de la librería)
    return () => {
      mapInstance.current = null;
      if (mapRef.current) {
        mapRef.current.innerHTML = "";
      }
    };
  }, [markers]);

  return (
    <div
      ref={mapRef}
      className="mapOne map-btn h-53 w-63 -mx-4 -my-6 bg-transparent 2xsm:w-76.75 xsm:w-89.5 sm:-mx-6 md:w-167 lg:w-158.5 xl:w-98.25 2xl:w-138.5"
    />
  );
};

export default WorldMap;
