"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  AttributionControl,
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Compass, Layers, LocateFixed, Minus, Plus } from "lucide-react";

const MAPLIBRE_WORKER_PATH = "/workers/maplibre-gl-worker.mjs";

export const MAP_STYLES = {
  atlas: {
    id: "atlas",
    label: "Editorial Atlas",
    url: "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json",
  },
  terrain: {
    id: "terrain",
    label: "Detailed OSM",
    url: "https://tiles.openfreemap.org/styles/liberty",
  },
};

const MapContext = createContext(null);

export function useMap() {
  const ctx = useContext(MapContext);
  if (!ctx) {
    throw new Error("useMap must be used within a <Map> component");
  }
  return ctx;
}

/**
 * Composable mapcn-style MapLibre GL JS container for Next.js.
 */
export function Map({
  children,
  className = "",
  center = [84.4, 20.22],
  zoom = 6.15,
  pitch = 54,
  bearing = -14,
  minZoom = 5.2,
  maxZoom = 12,
  maxPitch = 68,
  maxBounds,
  mapStyle = MAP_STYLES.atlas.url,
  scrollZoom = false,
  onReady,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const [mapInstance, setMapInstance] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isStyleLoaded, setIsStyleLoaded] = useState(false);
  const [currentPitch, setCurrentPitch] = useState(pitch);
  const [currentBearing, setCurrentBearing] = useState(bearing);
  const initialStyleRef = useRef(mapStyle);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    setWorkerUrl(MAPLIBRE_WORKER_PATH);

    const map = new MapLibreMap({
      container,
      style: initialStyleRef.current,
      center,
      zoom,
      pitch,
      bearing,
      minZoom,
      maxZoom,
      maxPitch,
      maxBounds,
      scrollZoom,
      pitchWithRotate: true,
      dragRotate: true,
      attributionControl: false,
      canvasContextAttributes: { antialias: true },
    });

    map.addControl(
      new AttributionControl({ compact: true }),
      "bottom-left"
    );

    const handleLoad = () => {
      setIsLoaded(true);
      setIsStyleLoaded(true);
      onReadyRef.current?.(map);
    };

    const handleStyleLoad = () => {
      setIsLoaded(true);
      setIsStyleLoaded(true);
      setCurrentPitch(Math.round(map.getPitch()));
      setCurrentBearing(Math.round(map.getBearing()));
    };

    const handleMove = () => {
      setCurrentPitch(Math.round(map.getPitch()));
      setCurrentBearing(Math.round(map.getBearing()));
    };

    map.on("load", handleLoad);
    map.on("style.load", handleStyleLoad);
    map.on("move", handleMove);

    mapRef.current = map;
    setMapInstance(map);

    return () => {
      map.off("load", handleLoad);
      map.off("style.load", handleStyleLoad);
      map.off("move", handleMove);
      map.remove();
      mapRef.current = null;
      setMapInstance(null);
      setIsLoaded(false);
      setIsStyleLoaded(false);
    };
    // Initial mount options are intentionally captured once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || mapStyle === initialStyleRef.current) return;
    initialStyleRef.current = mapStyle;
    setIsStyleLoaded(false);
    map.setStyle(mapStyle);
  }, [mapStyle]);

  const contextValue = useMemo(
    () => ({
      map: mapInstance,
      isLoaded,
      isStyleLoaded,
      currentPitch,
      currentBearing,
    }),
    [mapInstance, isLoaded, isStyleLoaded, currentPitch, currentBearing]
  );

  return (
    <MapContext.Provider value={contextValue}>
      <div className={`relative h-full w-full overflow-hidden ${className}`}>
        <div ref={containerRef} className="h-full w-full" />
        {!isLoaded && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-gradient-to-br from-[#FBF7F0] via-[#F4EFE4] to-[#E6F4F2]">
            <div className="flex items-center gap-2.5 rounded-full border border-white/80 bg-white/85 px-4 py-2 text-xs font-medium text-ink shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 animate-ping rounded-full bg-brand-terracotta" />
              Loading interactive 3D Odisha atlas...
            </div>
          </div>
        )}
        {isLoaded ? children : null}
      </div>
    </MapContext.Provider>
  );
}

/**
 * Floating mapcn control dock (Zoom, 3D Tilt, Reset State View, Basemap Switch).
 */
export function MapControls({
  onResetView,
  activeStyleId,
  onToggleStyle,
  className = "",
}) {
  const { map, isLoaded, currentPitch, currentBearing } = useMap();

  const handleZoomIn = useCallback(() => {
    if (!map) return;
    map.zoomIn({ duration: 280 });
  }, [map]);

  const handleZoomOut = useCallback(() => {
    if (!map) return;
    map.zoomOut({ duration: 280 });
  }, [map]);

  const handleToggle3D = useCallback(() => {
    if (!map) return;
    const is3D = map.getPitch() > 20;
    map.easeTo({
      pitch: is3D ? 0 : 54,
      bearing: is3D ? 0 : -14,
      duration: 560,
    });
  }, [map]);

  const handleResetNorth = useCallback(() => {
    if (!map) return;
    if (onResetView) {
      onResetView(map);
      return;
    }
    map.easeTo({ bearing: 0, pitch: 46, duration: 520 });
  }, [map, onResetView]);

  if (!isLoaded) return null;

  const is3DActive = currentPitch > 20;

  return (
    <div
      className={`absolute right-3.5 top-3.5 z-20 flex flex-col gap-2 ${className}`}
    >
      {/* Zoom + 3D + Compass dock */}
      <div className="flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-white/92 text-ink shadow-[0_14px_30px_-14px_rgba(15,23,42,0.35)] backdrop-blur-md">
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in"
          title="Zoom in"
          className="flex h-8 w-8 items-center justify-center border-b border-ink/10 transition-colors hover:bg-brand-teal-soft/50 hover:text-brand-teal-deep"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out"
          title="Zoom out"
          className="flex h-8 w-8 items-center justify-center border-b border-ink/10 transition-colors hover:bg-brand-teal-soft/50 hover:text-brand-teal-deep"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={handleToggle3D}
          aria-label="Toggle 3D tilt view"
          title={is3DActive ? "Switch to flat 2D view" : "Switch to tilted 3D view"}
          className={`flex h-8 w-8 items-center justify-center border-b border-ink/10 text-[9.5px] font-bold tracking-tight transition-colors ${
            is3DActive
              ? "bg-brand-terracotta text-white"
              : "hover:bg-brand-teal-soft/50 hover:text-brand-teal-deep"
          }`}
        >
          3D
        </button>
        <button
          type="button"
          onClick={handleResetNorth}
          aria-label="Reset Odisha view"
          title="Reset Odisha view"
          className="flex h-8 w-8 items-center justify-center transition-colors hover:bg-brand-teal-soft/50 hover:text-brand-teal-deep"
        >
          <Compass
            className="h-3.5 w-3.5 transition-transform duration-300"
            style={{ transform: `rotate(${-currentBearing}deg)` }}
          />
        </button>
      </div>

      {/* Fit Odisha + Layer Switcher */}
      {onResetView && (
        <button
          type="button"
          onClick={() => map && onResetView(map)}
          aria-label="Fit entire Odisha map"
          title="Fit entire Odisha state"
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-ink/10 bg-white/92 text-ink shadow-[0_14px_30px_-14px_rgba(15,23,42,0.35)] backdrop-blur-md transition-colors hover:bg-brand-teal-soft/50 hover:text-brand-teal-deep"
        >
          <LocateFixed className="h-3.5 w-3.5" />
        </button>
      )}

      {onToggleStyle && (
        <button
          type="button"
          onClick={onToggleStyle}
          aria-label="Switch map style"
          title={
            activeStyleId === "atlas"
              ? "Switch to Detailed OSM terrain map"
              : "Switch to Editorial Atlas map"
          }
          className={`flex h-8 w-8 items-center justify-center rounded-xl border border-ink/10 shadow-[0_14px_30px_-14px_rgba(15,23,42,0.35)] backdrop-blur-md transition-colors ${
            activeStyleId === "terrain"
              ? "bg-ink text-white"
              : "bg-white/92 text-ink hover:bg-brand-teal-soft/50 hover:text-brand-teal-deep"
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

/**
 * GPS coordinate marker rendered declaratively via portal into MapLibre's DOM marker.
 */
export function MapMarker({ longitude, latitude, children, onClick, zIndex = 10 }) {
  const { map } = useMap();
  const [markerEl, setMarkerEl] = useState(null);
  const onClickRef = useRef(onClick);

  useEffect(() => {
    onClickRef.current = onClick;
  }, [onClick]);

  useEffect(() => {
    if (!map || longitude == null || latitude == null) return;

    const el = document.createElement("div");
    el.style.zIndex = String(zIndex);
    el.className = "cursor-pointer";

    const handleClick = (e) => {
      e.stopPropagation();
      onClickRef.current?.();
    };
    el.addEventListener("click", handleClick);

    const marker = new Marker({
      element: el,
      anchor: "center",
    })
      .setLngLat([longitude, latitude])
      .addTo(map);

    const frameId = requestAnimationFrame(() => {
      setMarkerEl(el);
    });

    return () => {
      cancelAnimationFrame(frameId);
      el.removeEventListener("click", handleClick);
      marker.remove();
      setMarkerEl(null);
    };
  }, [map, longitude, latitude, zIndex]);

  if (!markerEl) return null;
  return createPortal(children, markerEl);
}
