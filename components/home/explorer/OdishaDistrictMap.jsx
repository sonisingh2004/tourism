"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Plane,
} from "lucide-react";
import { ODISHA_DISTRICTS } from "@/data/odishaDistricts";
import { ODISHA_DISTRICTS_GEOJSON } from "@/data/odishaDistrictsGeoJson";
import {
  MAP_STYLES,
  Map as MapCanvas,
  MapControls,
  MapMarker,
  useMap,
} from "@/components/ui/map";

const ODISHA_BOUNDS = [
  [81.32, 17.74],
  [87.55, 22.6],
];

const REGION_LEGEND = {
  east: { label: "East", color: "#0D9488", altColor: "#0F766E", height: 4200 },
  central: { label: "Central", color: "#EAB308", altColor: "#CA8A04", height: 6400 },
  north: { label: "North", color: "#10B981", altColor: "#059669", height: 9600 },
  west: { label: "West", color: "#F97316", altColor: "#EA580C", height: 8200 },
  south: { label: "South", color: "#2563EB", altColor: "#1D4ED8", height: 11200 },
};

const BBI_HUB = [85.8179, 20.2444];
const DEFAULT_3D_PITCH = 54;
const DEFAULT_3D_BEARING = -14;

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const PREVIEW_WIDTH = 248;
const PREVIEW_HEIGHT = 228;

const CENTROIDS_GEOJSON = {
  type: "FeatureCollection",
  features: ODISHA_DISTRICTS_GEOJSON.features.map((feature) => ({
    type: "Feature",
    properties: {
      id: feature.properties.id,
      name: feature.properties.name,
      region: feature.properties.region,
    },
    geometry: {
      type: "Point",
      coordinates: [
        feature.properties.centroidLng,
        feature.properties.centroidLat,
      ],
    },
  })),
};

function shortName(name) {
  return name.split(" (")[0];
}

function positionPreview(previewEl, stageEl, x, y) {
  if (!previewEl || !stageEl) return;
  const rect = stageEl.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const maxX = Math.max(10, rect.width - PREVIEW_WIDTH - 10);
  const maxY = Math.max(10, rect.height - PREVIEW_HEIGHT - 10);
  let left = x + 18;
  if (left > maxX) left = x - PREVIEW_WIDTH - 18;
  left = Math.min(Math.max(10, left), maxX);
  let top = y + 14;
  if (top > maxY) top = y - PREVIEW_HEIGHT - 14;
  top = Math.min(Math.max(10, top), maxY);
  previewEl.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
}

function fitBoundsWithTilt(
  map,
  bounds,
  {
    padding,
    pitch = DEFAULT_3D_PITCH,
    bearing = DEFAULT_3D_BEARING,
    maxZoom,
    duration = 750,
  } = {}
) {
  const cam = map.cameraForBounds(bounds, { padding, bearing });
  if (!cam) return;
  const target = {
    center: cam.center,
    zoom: maxZoom ? Math.min(cam.zoom, maxZoom) : cam.zoom,
    pitch,
    bearing,
  };
  if (duration === 0) {
    map.jumpTo(target);
  } else {
    map.easeTo({ ...target, duration, essential: true });
  }
}

function haversineKm(fromLngLat, toLngLat) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(toLngLat[1] - fromLngLat[1]);
  const dLon = toRad(toLngLat[0] - fromLngLat[0]);
  const lat1 = toRad(fromLngLat[1]);
  const lat2 = toRad(toLngLat[1]);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return Math.round(6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function buildExtrusionColorExpression(selectedId, hoveredId, regionFilter) {
  const isOddFeature = ["==", ["%", ["coalesce", ["id"], 0], 2], 1];
  return [
    "case",
    ["==", ["get", "id"], selectedId],
    "#E11D48",
    ["==", ["get", "id"], hoveredId || ""],
    "#7C3AED",
    ...(regionFilter !== "all"
      ? [["!=", ["get", "region"], regionFilter], "#CBD5E1"]
      : []),
    [
      "match",
      ["get", "region"],
      "east",
      ["case", isOddFeature, REGION_LEGEND.east.altColor, REGION_LEGEND.east.color],
      "central",
      ["case", isOddFeature, REGION_LEGEND.central.altColor, REGION_LEGEND.central.color],
      "north",
      ["case", isOddFeature, REGION_LEGEND.north.altColor, REGION_LEGEND.north.color],
      "west",
      ["case", isOddFeature, REGION_LEGEND.west.altColor, REGION_LEGEND.west.color],
      "south",
      ["case", isOddFeature, REGION_LEGEND.south.altColor, REGION_LEGEND.south.color],
      "#94A3B8",
    ],
  ];
}

function buildExtrusionHeightExpression(selectedId, hoveredId, regionFilter) {
  const isOddFeature = ["==", ["%", ["coalesce", ["id"], 0], 2], 1];
  return [
    "case",
    ["==", ["get", "id"], selectedId],
    34000,
    ["==", ["get", "id"], hoveredId || ""],
    22000,
    ...(regionFilter !== "all"
      ? [["!=", ["get", "region"], regionFilter], 1400]
      : []),
    [
      "+",
      [
        "match",
        ["get", "region"],
        "east",
        REGION_LEGEND.east.height,
        "central",
        REGION_LEGEND.central.height,
        "north",
        REGION_LEGEND.north.height,
        "west",
        REGION_LEGEND.west.height,
        "south",
        REGION_LEGEND.south.height,
        5000,
      ],
      ["case", isOddFeature, 1400, 0],
    ],
  ];
}

function computeRegionBounds(regionFilter) {
  if (regionFilter === "all") return ODISHA_BOUNDS;
  const matches = ODISHA_DISTRICTS_GEOJSON.features.filter(
    (f) => f.properties.region === regionFilter
  );
  if (!matches.length) return ODISHA_BOUNDS;
  let minLng = 1e9;
  let minLat = 1e9;
  let maxLng = -1e9;
  let maxLat = -1e9;
  for (const f of matches) {
    const [bMinLng, bMinLat, bMaxLng, bMaxLat] = f.properties.bbox;
    minLng = Math.min(minLng, bMinLng);
    minLat = Math.min(minLat, bMinLat);
    maxLng = Math.max(maxLng, bMaxLng);
    maxLat = Math.max(maxLat, bMaxLat);
  }
  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}

/**
 * Registers GeoJSON 3D extrusion layers, borders, district labels & interactions on MapLibre.
 */
function OdishaDistrictLayers({
  selectedId,
  hoveredId,
  regionFilter,
  selectedDistrict,
  onSelect,
  onHover,
  onPointerMove,
}) {
  const { map, isStyleLoaded } = useMap();
  const reduced = useReducedMotion();
  const onSelectRef = useRef(onSelect);
  const onHoverRef = useRef(onHover);
  const onPointerMoveRef = useRef(onPointerMove);
  const hasFittedInitialRef = useRef(false);
  const prevSelectionRef = useRef({ selectedId, regionFilter });

  useEffect(() => {
    onSelectRef.current = onSelect;
    onHoverRef.current = onHover;
    onPointerMoveRef.current = onPointerMove;
  }, [onSelect, onHover, onPointerMove]);

  useEffect(() => {
    if (!map || !isStyleLoaded) return;

    map.setLight({
      anchor: "viewport",
      color: "#FFF7EB",
      intensity: 0.55,
      position: [1.4, 210, 48],
    });

    if (!map.getSource("odisha-terrain-dem")) {
      map.addSource("odisha-terrain-dem", {
        type: "raster-dem",
        tiles: [
          "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",
        ],
        tileSize: 256,
        encoding: "terrarium",
        maxzoom: 12,
      });
    }

    if (!map.getSource("odisha-districts")) {
      map.addSource("odisha-districts", {
        type: "geojson",
        data: ODISHA_DISTRICTS_GEOJSON,
      });
    }

    if (!map.getSource("odisha-district-centroids")) {
      map.addSource("odisha-district-centroids", {
        type: "geojson",
        data: CENTROIDS_GEOJSON,
      });
    }

    if (!map.getLayer("odisha-terrain-hillshade")) {
      map.addLayer({
        id: "odisha-terrain-hillshade",
        type: "hillshade",
        source: "odisha-terrain-dem",
        paint: {
          "hillshade-exaggeration": 0.65,
          "hillshade-shadow-color": "#475569",
          "hillshade-highlight-color": "#FFFDF8",
          "hillshade-accent-color": "#94A3B8",
        },
      });
    }

    if (!map.getLayer("odisha-districts-extrusion")) {
      map.addLayer({
        id: "odisha-districts-extrusion",
        type: "fill-extrusion",
        source: "odisha-districts",
        paint: {
          "fill-extrusion-color": buildExtrusionColorExpression(
            selectedId,
            hoveredId,
            regionFilter
          ),
          "fill-extrusion-height": buildExtrusionHeightExpression(
            selectedId,
            hoveredId,
            regionFilter
          ),
          "fill-extrusion-base": 0,
          "fill-extrusion-opacity": 0.9,
          "fill-extrusion-vertical-gradient": true,
          "fill-extrusion-height-transition": { duration: 300, delay: 0 },
          "fill-extrusion-color-transition": { duration: 220, delay: 0 },
        },
      });
    }

    if (!map.getLayer("odisha-districts-labels")) {
      map.addLayer({
        id: "odisha-districts-labels",
        type: "symbol",
        source: "odisha-district-centroids",
        layout: {
          "text-field": ["get", "name"],
          "text-size": [
            "interpolate",
            ["linear"],
            ["zoom"],
            5.5,
            10,
            7.5,
            12.5,
          ],
          "text-font": ["Noto Sans Regular"],
          "text-pitch-alignment": "viewport",
          "text-allow-overlap": false,
          "text-padding": 4,
        },
        paint: {
          "text-color": [
            "case",
            ["==", ["get", "id"], selectedId],
            "#FFFFFF",
            "#0F172A",
          ],
          "text-halo-color": [
            "case",
            ["==", ["get", "id"], selectedId],
            "#881337",
            "rgba(255, 255, 255, 0.94)",
          ],
          "text-halo-width": 1.6,
        },
      });
    }

    if (!hasFittedInitialRef.current) {
      hasFittedInitialRef.current = true;
      fitBoundsWithTilt(map, ODISHA_BOUNDS, {
        padding: { top: 44, bottom: 38, left: 26, right: 56 },
        pitch: DEFAULT_3D_PITCH,
        bearing: DEFAULT_3D_BEARING,
        duration: 0,
      });
    }

    const handleMouseMove = (event) => {
      const feature = event.features?.[0];
      if (!feature?.properties?.id) return;
      map.getCanvas().style.cursor = "pointer";
      onPointerMoveRef.current?.(event.point.x, event.point.y);
      onHoverRef.current?.(feature.properties.id);
    };

    const handleMouseLeave = () => {
      map.getCanvas().style.cursor = "";
      onHoverRef.current?.(null);
    };

    const handleClick = (event) => {
      const feature = event.features?.[0];
      if (!feature?.properties?.id) return;
      onSelectRef.current?.(feature.properties.id);
    };

    map.on("mousemove", "odisha-districts-extrusion", handleMouseMove);
    map.on("mouseleave", "odisha-districts-extrusion", handleMouseLeave);
    map.on("click", "odisha-districts-extrusion", handleClick);

    return () => {
      map.off("mousemove", "odisha-districts-extrusion", handleMouseMove);
      map.off("mouseleave", "odisha-districts-extrusion", handleMouseLeave);
      map.off("click", "odisha-districts-extrusion", handleClick);
    };
    // Paint updates are handled in the effect below to avoid re-adding listeners on hover.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, isStyleLoaded]);

  useEffect(() => {
    if (!map || !isStyleLoaded) return;
    if (map.getLayer("odisha-districts-extrusion")) {
      map.setPaintProperty(
        "odisha-districts-extrusion",
        "fill-extrusion-color",
        buildExtrusionColorExpression(selectedId, hoveredId, regionFilter)
      );
      map.setPaintProperty(
        "odisha-districts-extrusion",
        "fill-extrusion-height",
        buildExtrusionHeightExpression(selectedId, hoveredId, regionFilter)
      );
    }
    if (map.getLayer("odisha-districts-labels")) {
      map.setPaintProperty("odisha-districts-labels", "text-color", [
        "case",
        ["==", ["get", "id"], selectedId],
        "#FFFFFF",
        "#0F172A",
      ]);
      map.setPaintProperty("odisha-districts-labels", "text-halo-color", [
        "case",
        ["==", ["get", "id"], selectedId],
        "#881337",
        "rgba(255, 255, 255, 0.94)",
      ]);
    }
  }, [map, isStyleLoaded, selectedId, hoveredId, regionFilter]);

  useEffect(() => {
    if (!map || !isStyleLoaded) return;
    const prev = prevSelectionRef.current;
    const regionChanged = prev.regionFilter !== regionFilter;
    const districtChanged = prev.selectedId !== selectedId;
    prevSelectionRef.current = { selectedId, regionFilter };

    if (regionChanged) {
      fitBoundsWithTilt(map, computeRegionBounds(regionFilter), {
        padding: { top: 52, bottom: 44, left: 36, right: 60 },
        pitch: DEFAULT_3D_PITCH,
        bearing: DEFAULT_3D_BEARING,
        maxZoom: regionFilter === "all" ? 6.5 : 7.4,
        duration: reduced ? 0 : 750,
      });
      return;
    }

    if (districtChanged) {
      const feature = ODISHA_DISTRICTS_GEOJSON.features.find(
        (f) => f.properties.id === selectedId
      );
      if (feature) {
        map.flyTo({
          center: [
            feature.properties.centroidLng,
            feature.properties.centroidLat,
          ],
          zoom: Math.max(map.getZoom(), regionFilter === "all" ? 6.65 : 7.15),
          pitch: Math.max(map.getPitch(), DEFAULT_3D_PITCH),
          bearing: map.getPitch() > 10 ? map.getBearing() : DEFAULT_3D_BEARING,
          duration: reduced ? 0 : 700,
          essential: true,
        });
      }
    }
  }, [map, isStyleLoaded, selectedId, regionFilter, reduced]);

  const routeFeature = useMemo(
    () =>
      ODISHA_DISTRICTS_GEOJSON.features.find(
        (f) => f.properties.id === selectedId
      ),
    [selectedId]
  );

  const glowPathRef = useRef(null);
  const corePathRef = useRef(null);
  const bbiRingRef = useRef(null);
  const targetRingRef = useRef(null);

  useEffect(() => {
    if (!map || !isStyleLoaded || !routeFeature) return undefined;
    const isGateway = selectedId === "khordha";
    const destLngLat = [
      routeFeature.properties.centroidLng,
      routeFeature.properties.centroidLat,
    ];

    const syncArc = () => {
      if (
        !glowPathRef.current ||
        !corePathRef.current ||
        !bbiRingRef.current ||
        !targetRingRef.current
      ) {
        return;
      }
      if (isGateway) {
        glowPathRef.current.setAttribute("d", "");
        corePathRef.current.setAttribute("d", "");
        const p = map.project(BBI_HUB);
        bbiRingRef.current.setAttribute("cx", String(p.x));
        bbiRingRef.current.setAttribute("cy", String(p.y));
        bbiRingRef.current.setAttribute("opacity", "1");
        targetRingRef.current.setAttribute("opacity", "0");
        return;
      }

      const start = map.project(BBI_HUB);
      const end = map.project(destLngLat);
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const dist = Math.hypot(dx, dy);
      const arcLift = Math.min(82, Math.max(24, dist * 0.34));
      const cx = (start.x + end.x) / 2;
      const cy = (start.y + end.y) / 2 - arcLift;
      const d = `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;

      glowPathRef.current.setAttribute("d", d);
      corePathRef.current.setAttribute("d", d);
      bbiRingRef.current.setAttribute("cx", String(start.x));
      bbiRingRef.current.setAttribute("cy", String(start.y));
      bbiRingRef.current.setAttribute("opacity", "1");
      targetRingRef.current.setAttribute("cx", String(end.x));
      targetRingRef.current.setAttribute("cy", String(end.y));
      targetRingRef.current.setAttribute("opacity", "1");
    };

    syncArc();
    if (!reduced && !isGateway && corePathRef.current) {
      const length = corePathRef.current.getTotalLength?.() || 240;
      corePathRef.current.animate?.(
        [
          { strokeDasharray: `0 ${length}`, opacity: 0.2 },
          { strokeDasharray: `${length} 0`, opacity: 1 },
        ],
        { duration: 680, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    }

    map.on("move", syncArc);
    map.on("resize", syncArc);
    return () => {
      map.off("move", syncArc);
      map.off("resize", syncArc);
    };
  }, [map, isStyleLoaded, routeFeature, selectedId, reduced]);

  // Real GPS markers for attractions + elevated BBI route arc
  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      >
        <defs>
          <linearGradient id="odisha-route-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="50%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#F43F5E" />
          </linearGradient>
        </defs>
        <path
          ref={glowPathRef}
          fill="none"
          stroke="#FBBF24"
          strokeWidth="6"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
        <path
          ref={corePathRef}
          fill="none"
          stroke="url(#odisha-route-grad)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle
          ref={bbiRingRef}
          r="5"
          fill="#FCD34D"
          stroke="#0F172A"
          strokeWidth="2"
          opacity="0"
        />
        <circle
          ref={targetRingRef}
          r="4.5"
          fill="#E11D48"
          stroke="#FFFFFF"
          strokeWidth="2"
          opacity="0"
        />
      </svg>

      {selectedDistrict?.places?.map((place, index) => (
        <MapMarker
          key={`${selectedDistrict.id}-${place.name}`}
          longitude={place.longitude}
          latitude={place.latitude}
          zIndex={30 + index}
        >
          <div className="group relative flex flex-col items-center">
            <Link
              href={place.href}
              className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/90 bg-ink/90 px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap text-white shadow-[0_8px_20px_-4px_rgba(15,23,42,0.55)] backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:bg-brand-terracotta"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-ochre" />
              <span>{place.name.split(" &")[0]}</span>
              <ArrowUpRight className="h-2.5 w-2.5 opacity-80" />
            </Link>
            <div className="mt-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-brand-terracotta shadow-sm" />
          </div>
        </MapMarker>
      ))}
    </>
  );
}

export default function OdishaDistrictMap({
  selectedId,
  hoveredId,
  regionFilter,
  onSelect,
  onHover,
  onStepDistrict,
  embeddedInFrame = false,
}) {
  const [styleId, setStyleId] = useState("atlas");
  const reduced = useReducedMotion();
  const stageRef = useRef(null);
  const previewRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const setPreviewNode = useCallback((node) => {
    previewRef.current = node;
    if (node) {
      positionPreview(
        node,
        stageRef.current,
        pointerRef.current.x,
        pointerRef.current.y
      );
    }
  }, []);

  const handleMapPointerMove = useCallback((x, y) => {
    pointerRef.current = { x, y };
    if (previewRef.current) {
      positionPreview(previewRef.current, stageRef.current, x, y);
    }
  }, []);

  const handleResetView = useCallback(
    (map) => {
      fitBoundsWithTilt(map, ODISHA_BOUNDS, {
        padding: { top: 44, bottom: 38, left: 26, right: 56 },
        pitch: DEFAULT_3D_PITCH,
        bearing: DEFAULT_3D_BEARING,
        duration: reduced ? 0 : 750,
      });
    },
    [reduced]
  );

  const handleToggleStyle = useCallback(() => {
    setStyleId((prev) => (prev === "atlas" ? "terrain" : "atlas"));
  }, []);

  const selectedDistrict = useMemo(
    () => ODISHA_DISTRICTS.find((district) => district.id === selectedId),
    [selectedId]
  );
  const hoveredDistrict = hoveredId
    ? ODISHA_DISTRICTS.find((district) => district.id === hoveredId)
    : null;

  const selectedDistanceKm = useMemo(() => {
    const feature = ODISHA_DISTRICTS_GEOJSON.features.find(
      (f) => f.properties.id === selectedId
    );
    if (!feature) return null;
    if (selectedId === "khordha") return 0;
    return haversineKm(BBI_HUB, [
      feature.properties.centroidLng,
      feature.properties.centroidLat,
    ]);
  }, [selectedId]);

  const attractionCount = useMemo(
    () =>
      ODISHA_DISTRICTS.reduce(
        (total, district) => total + district.places.length,
        0
      ),
    []
  );

  if (!selectedDistrict) return null;

  const statusLabel = hoveredDistrict
    ? `${hoveredDistrict.name} · ${hoveredDistrict.regionLabel}`
    : `Selected · ${selectedDistrict.name}`;

  return (
    <div
      className={
        embeddedInFrame
          ? "flex flex-1 flex-col"
          : "glass-card flex flex-col rounded-3xl"
      }
    >
      {/* Interactive status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/8 bg-white/70 px-4 py-2.5 text-xs text-ink-muted backdrop-blur-md sm:px-6">
        <span className="inline-flex items-center gap-2 font-medium text-ink">
          <Compass className="h-3.5 w-3.5 text-brand-primary" />
          Drag to tilt &amp; rotate 3D terrain · Click any district
        </span>
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-brand-secondary shadow-sm"
          aria-live="polite"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              hoveredDistrict
                ? "bg-brand-secondary"
                : "animate-pulse bg-brand-primary"
            }`}
          />
          {statusLabel}
        </span>
      </div>

      {/* 3D MapLibre GIS Map Stage */}
      <div
        ref={stageRef}
        className={`relative w-full overflow-hidden bg-[#ECE6DA] ${
          embeddedInFrame
            ? "h-[400px] sm:h-[460px] lg:h-full lg:min-h-0 lg:flex-1"
            : "h-[420px] sm:h-[500px] lg:h-[540px]"
        }`}
      >
        <MapCanvas
          center={[84.4, 20.22]}
          zoom={6.15}
          pitch={DEFAULT_3D_PITCH}
          bearing={DEFAULT_3D_BEARING}
          minZoom={5.2}
          maxZoom={11.5}
          mapStyle={MAP_STYLES[styleId].url}
          scrollZoom={false}
        >
          <OdishaDistrictLayers
            selectedId={selectedId}
            hoveredId={hoveredId}
            regionFilter={regionFilter}
            selectedDistrict={selectedDistrict}
            onSelect={onSelect}
            onHover={onHover}
            onPointerMove={handleMapPointerMove}
          />
          <MapControls
            onResetView={handleResetView}
            activeStyleId={styleId}
            onToggleStyle={handleToggleStyle}
          />
        </MapCanvas>

        {/* Floating BBI Flight/Travel Arc Badge */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 hidden sm:block">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-[#0F172A]/82 px-3 py-1.5 text-[10.5px] font-medium text-white shadow-[0_12px_28px_-12px_rgba(15,23,42,0.75)] backdrop-blur-md">
            <Plane className="h-3 w-3 text-brand-gold-bright" />
            {selectedId === "khordha" ? (
              <span>Bhubaneswar (BBI) · State Air &amp; Rail Hub</span>
            ) : (
              <span>
                BBI Hub →{" "}
                <strong className="font-semibold text-brand-gold-bright">
                  {shortName(selectedDistrict.name)}
                </strong>
                {selectedDistanceKm ? ` · ~${selectedDistanceKm} km` : ""}
              </span>
            )}
          </div>
        </div>

        {/* Cursor-following district preview card */}
        {hoveredDistrict && hoveredDistrict.id !== selectedDistrict.id ? (
          <div
            ref={setPreviewNode}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-30 hidden w-[15.5rem] will-change-transform md:block"
          >
            <motion.div
              key={hoveredDistrict.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: EASE_EDITORIAL }}
              className="glass-dark-strong overflow-hidden rounded-2xl border border-brand-gold-bright/35 p-2.5 shadow-[0_24px_50px_-22px_rgba(4,16,26,0.85)]"
            >
              <div className="relative h-[5.5rem] w-full overflow-hidden rounded-xl bg-surface-dark">
                <Image
                  src={
                    hoveredDistrict.places?.[0]?.image ||
                    "/images/temple-city-heritage.jpg"
                  }
                  alt=""
                  fill
                  sizes="240px"
                  className="img-vivid object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#04101A]/78 via-transparent to-transparent"
                />
                <span className="absolute top-2 left-2 rounded-full border border-white/25 bg-[#04101A]/55 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-brand-gold-bright backdrop-blur-md">
                  {hoveredDistrict.regionLabel}
                </span>
                <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#04101A]/55 px-2 py-0.5 text-[8.5px] font-semibold text-white/85 backdrop-blur-md">
                  <MapPin className="h-2.5 w-2.5 text-brand-gold-bright" />
                  {hoveredDistrict.headquarters}
                </span>
              </div>
              <div className="px-1 pt-2.5 pb-1 text-white">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-serif text-[1.25rem] font-medium leading-tight">
                    {shortName(hoveredDistrict.name)}
                  </h4>
                  <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border border-brand-gold-bright/35 bg-brand-gold-bright/15 px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.1em] text-brand-gold-bright">
                    {hoveredDistrict.places.length} sites
                    <ArrowUpRight className="h-2.5 w-2.5" />
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-white/70">
                  {hoveredDistrict.tagline}
                </p>
                <p className="mt-2 border-t border-white/12 pt-1.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Click to explore weather &amp; attractions
                </p>
              </div>
            </motion.div>
          </div>
        ) : null}
      </div>

      {/* Bottom Legend + Step Controls */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-t border-white/70 bg-white/60 px-4 py-2.5 text-[11px] text-ink-muted backdrop-blur-xl sm:px-6 ${
          embeddedInFrame ? "lg:rounded-bl-3xl" : "rounded-b-3xl"
        }`}
      >
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
          {Object.entries(REGION_LEGEND).map(([key, config]) => (
            <span key={key} className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: config.color }}
              />
              <span>{config.label}</span>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-semibold text-brand-secondary">
            30 Districts · {attractionCount} Attractions
          </span>
          {onStepDistrict ? (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onStepDistrict(-1)}
                aria-label="Previous district"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/85 bg-white/85 text-brand-secondary shadow-sm backdrop-blur-md transition-colors hover:border-brand-primary/40 hover:text-brand-primary"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onStepDistrict(1)}
                aria-label="Next district"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/85 bg-white/85 text-brand-secondary shadow-sm backdrop-blur-md transition-colors hover:border-brand-primary/40 hover:text-brand-primary"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
