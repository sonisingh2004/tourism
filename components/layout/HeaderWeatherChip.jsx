"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WeatherIcon from "@/components/home/explorer/WeatherIcon";

const DEFAULT_TTL_MS = 10 * 60 * 1000;
const BHUBANESWAR_POINT = "bhubaneswar:20.2961,85.8245";

let cachedHeaderWeather = null;
let inFlightPromise = null;

function readMemoryCache() {
  if (!cachedHeaderWeather) return null;
  if (cachedHeaderWeather.expiresAt <= Date.now()) {
    cachedHeaderWeather = null;
    return null;
  }
  return cachedHeaderWeather.value;
}

async function loadHeaderWeather() {
  const cached = readMemoryCache();
  if (cached) return cached;

  if (inFlightPromise) return inFlightPromise;

  inFlightPromise = fetch(
    `/api/weather?points=${encodeURIComponent(BHUBANESWAR_POINT)}&days=1`
  )
    .then(async (res) => {
      if (!res.ok) return null;
      const payload = await res.json();
      const entry = payload?.results?.bhubaneswar;
      if (!entry || entry.error || !entry.current) return null;
      const ttlMs =
        Number.isFinite(payload?.cacheTtlSeconds) && payload.cacheTtlSeconds > 0
          ? payload.cacheTtlSeconds * 1000
          : DEFAULT_TTL_MS;
      cachedHeaderWeather = {
        value: entry,
        expiresAt: Date.now() + ttlMs,
      };
      return entry;
    })
    .catch(() => null)
    .finally(() => {
      inFlightPromise = null;
    });

  return inFlightPromise;
}

export default function HeaderWeatherChip({ isOverlay = false }) {
  const [weather, setWeather] = useState(() => readMemoryCache());

  useEffect(() => {
    let active = true;
    loadHeaderWeather().then((result) => {
      if (active && result) setWeather(result);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!weather?.current) {
    return null;
  }

  const { current } = weather;
  const temp = Number.isFinite(current.tempC) ? `${Math.round(current.tempC)}°C` : null;
  if (!temp) return null;

  const detailsTooltip = [
    `Bhubaneswar, Odisha: ${temp}`,
    current.conditionText || null,
    Number.isFinite(current.feelsLikeC)
      ? `Feels like ${Math.round(current.feelsLikeC)}°C`
      : null,
    Number.isFinite(current.humidity) ? `Humidity ${current.humidity}%` : null,
    "Click to explore 30 districts live weather",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <Link
        href="/#explore-map"
        title={detailsTooltip}
        aria-label={detailsTooltip}
        className={`group inline-flex items-center gap-1.5 font-medium transition-colors ${
          isOverlay
            ? "text-white/90 hover:text-brand-gold-bright"
            : "text-brand-secondary hover:text-brand-primary"
        }`}
      >
        <WeatherIcon
          iconKey={current.iconKey}
          isDay={current.isDay}
          className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110 ${
            isOverlay ? "text-brand-gold-bright" : "text-brand-primary"
          }`}
        />
        <span>Bhubaneswar</span>
        <span className="font-semibold tabular-nums">{temp}</span>
        {current.conditionText ? (
          <span
            className={`hidden max-w-[9rem] truncate 2xl:inline ${
              isOverlay ? "text-white/65" : "text-ink-muted"
            }`}
          >
            · {current.conditionText}
          </span>
        ) : null}
      </Link>
      <span
        aria-hidden="true"
        className={`h-3 w-px ${isOverlay ? "bg-white/20" : "bg-border-warm"}`}
      />
    </>
  );
}
