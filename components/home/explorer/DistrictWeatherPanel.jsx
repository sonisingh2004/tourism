"use client";

import { useState } from "react";
import {
  AlertCircle,
  ChevronDown,
  Cloud,
  CloudRain,
  Compass,
  Droplets,
  RefreshCw,
  Sun,
  Sunrise,
  Sunset,
  Wind,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import WeatherIcon from "./WeatherIcon";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function formatTemp(value) {
  return Number.isFinite(value) ? `${Math.round(value)}°` : "—";
}

function formatTempPrecise(value) {
  return Number.isFinite(value) ? `${value.toFixed(1)}°C` : "—";
}

function formatUpdatedTime(isoString) {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function formatHourLabel(hour) {
  if (hour?.timeEpoch) {
    return new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      hour12: true,
      timeZone: "Asia/Kolkata",
    }).format(new Date(hour.timeEpoch * 1000));
  }
  if (hour?.time && hour.time.includes(" ")) {
    return hour.time.split(" ")[1];
  }
  return "—";
}

function formatDayLabel(day, index) {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  if (day?.dateEpoch) {
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date(day.dateEpoch * 1000));
  }
  return day?.date || "—";
}

function WeatherLoadingSkeleton({ districtName }) {
  return (
    <div
      aria-live="polite"
      aria-busy="true"
      className="border-b border-border-warm bg-surface-warm/75 px-5 py-4 sm:px-6"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">
          Fetching live weather for {districtName}
        </span>
        <span className="h-3 w-16 animate-pulse rounded-full bg-border-warm/80" />
      </div>

      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 animate-pulse rounded-full bg-border-warm/70" />
          <div className="space-y-1.5">
            <div className="h-7 w-20 animate-pulse rounded-sm bg-border-warm/80" />
            <div className="h-3 w-28 animate-pulse rounded-sm bg-border-warm/60" />
          </div>
        </div>
        <div className="hidden space-y-1.5 text-right sm:block">
          <div className="ml-auto h-3 w-24 animate-pulse rounded-sm bg-border-warm/60" />
          <div className="ml-auto h-3 w-20 animate-pulse rounded-sm bg-border-warm/60" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-11 animate-pulse rounded-sm bg-background/70"
          />
        ))}
      </div>
    </div>
  );
}

export default function DistrictWeatherPanel({
  district,
  status,
  weather,
  attribution,
  error,
  onRetry,
}) {
  const [forecastView, setForecastView] = useState(null); // null | "hourly" | "daily"
  const reduced = useReducedMotion();

  if (status === "loading" || status === "idle") {
    return <WeatherLoadingSkeleton districtName={district.name} />;
  }

  if (status === "error" || !weather?.current) {
    return (
      <div className="border-b border-border-warm bg-surface-warm/75 px-5 py-4 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-secondary">
                District Weather Unavailable
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                {error?.message ||
                  `Live weather observations for ${district.name} could not be retrieved right now.`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRetry}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-warm bg-background px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Retry</span>
          </button>
        </div>
      </div>
    );
  }

  const { current, hourly = [], daily = [], location } = weather;
  const updatedTime = formatUpdatedTime(current.lastUpdated);

  const metrics = [
    {
      label: "Humidity",
      value: Number.isFinite(current.humidity) ? `${current.humidity}%` : "—",
      icon: Droplets,
    },
    {
      label: "Wind",
      value: Number.isFinite(current.windKph)
        ? `${Math.round(current.windKph)} km/h${current.windDir ? ` ${current.windDir}` : ""}`
        : "—",
      icon: Wind,
    },
    {
      label: "Rainfall",
      value: Number.isFinite(current.precipMm) ? `${current.precipMm} mm` : "—",
      icon: CloudRain,
    },
    {
      label: "Cloud",
      value: Number.isFinite(current.cloud) ? `${current.cloud}%` : "—",
      icon: Cloud,
    },
    ...(Number.isFinite(current.uv)
      ? [
          {
            label: "UV Index",
            value: current.uvLevel
              ? `${current.uv} · ${current.uvLevel.label}`
              : `${current.uv}`,
            icon: Sun,
          },
        ]
      : []),
  ];

  const toggleForecast = (mode) => {
    setForecastView((prev) => (prev === mode ? null : mode));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.28, ease: EASE_EDITORIAL }}
      className="border-b border-border-warm bg-surface-warm/75 px-5 py-4 sm:px-6"
    >
      {/* Scope & freshness header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
        <span className="inline-flex items-center gap-1.5 text-brand-secondary">
          <Compass className="h-3 w-3 text-brand-primary" />
          <span>
            District Live Weather · {district.headquarters}
            {location?.name &&
            location.name.toLowerCase() !== district.headquarters.toLowerCase()
              ? ` (${location.name})`
              : ""}
          </span>
        </span>

        <div className="flex items-center gap-2">
          {updatedTime ? (
            <span className="font-mono text-[10px] font-medium tracking-normal text-ink-muted">
              Updated {updatedTime} IST
            </span>
          ) : null}
          <button
            type="button"
            onClick={onRetry}
            aria-label={`Refresh weather for ${district.name}`}
            title="Refresh live weather"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-border-warm bg-background/80 text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary cursor-pointer"
          >
            <RefreshCw className="h-2.5 w-2.5" />
          </button>
        </div>
      </div>

      {/* Primary temperature + condition */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border-warm bg-background text-brand-primary shadow-[0_6px_18px_-12px_rgba(23,61,50,0.45)]">
            <WeatherIcon
              iconKey={current.iconKey}
              isDay={current.isDay}
              className="h-6 w-6"
            />
          </div>

          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif text-[2.2rem] font-semibold leading-none tracking-tight text-brand-secondary tabular-nums">
                {formatTempPrecise(current.tempC)}
              </span>
              {Number.isFinite(current.feelsLikeC) ? (
                <span className="text-xs font-medium text-ink-muted tabular-nums">
                  Feels like {formatTemp(current.feelsLikeC)}C
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-xs font-medium text-foreground">
              {current.conditionText || "Current observation"}
            </p>
          </div>
        </div>

        {/* Forecast quick toggles */}
        {hourly.length > 0 || daily.length > 0 ? (
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="District weather forecast"
          >
            {hourly.length > 0 ? (
              <button
                type="button"
                aria-expanded={forecastView === "hourly"}
                onClick={() => toggleForecast("hourly")}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  forecastView === "hourly"
                    ? "border-brand-secondary bg-brand-secondary text-background"
                    : "border-border-warm bg-background text-brand-secondary hover:border-brand-primary/60"
                }`}
              >
                <span>24-Hr</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${
                    forecastView === "hourly" ? "rotate-180" : ""
                  }`}
                />
              </button>
            ) : null}
            {daily.length > 0 ? (
              <button
                type="button"
                aria-expanded={forecastView === "daily"}
                onClick={() => toggleForecast("daily")}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  forecastView === "daily"
                    ? "border-brand-secondary bg-brand-secondary text-background"
                    : "border-border-warm bg-background text-brand-secondary hover:border-brand-primary/60"
                }`}
              >
                <span>{daily.length}-Day</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${
                    forecastView === "daily" ? "rotate-180" : ""
                  }`}
                />
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Atmospheric metric strip */}
      <dl className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border-warm/80 pt-3 sm:grid-cols-5">
        {metrics.map((metric) => {
          const MetricIcon = metric.icon;
          return (
            <div key={metric.label} className="min-w-0">
              <dt className="flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                <MetricIcon className="h-3 w-3 text-brand-primary/80" />
                <span className="truncate">{metric.label}</span>
              </dt>
              <dd className="mt-0.5 truncate text-xs font-semibold text-foreground tabular-nums">
                {metric.value}
              </dd>
            </div>
          );
        })}
      </dl>

      {/* Secondary Forecast Drawer (24-Hr or 3-Day) */}
      <AnimatePresence initial={false}>
        {forecastView ? (
          <motion.div
            key={forecastView}
            initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: EASE_EDITORIAL }}
            className="overflow-hidden"
          >
            <div className="mt-3.5 border-t border-border-warm/80 pt-3">
              {forecastView === "hourly" ? (
                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                  {hourly.slice(0, 24).map((slot, idx) => (
                    <div
                      key={slot.timeEpoch || slot.time || idx}
                      className="flex min-w-[4.5rem] shrink-0 flex-col items-center rounded-sm border border-border-warm bg-background/85 px-2 py-2 text-center"
                    >
                      <span className="text-[10px] font-semibold text-ink-muted tabular-nums">
                        {formatHourLabel(slot)}
                      </span>
                      <WeatherIcon
                        iconKey={slot.iconKey}
                        isDay={slot.isDay}
                        className="my-1.5 h-4 w-4 text-brand-primary"
                      />
                      <span className="text-xs font-bold text-brand-secondary tabular-nums">
                        {formatTemp(slot.tempC)}
                      </span>
                      <span className="mt-0.5 text-[9.5px] font-medium text-ink-subtle tabular-nums">
                        {Number.isFinite(slot.chanceOfRain)
                          ? `${slot.chanceOfRain}% rain`
                          : "—"}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-1.5">
                  {daily.map((day, index) => (
                    <div
                      key={day.date || index}
                      className="flex items-center justify-between gap-2 rounded-sm border border-border-warm bg-background/85 px-3 py-2 text-xs"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <WeatherIcon
                          iconKey={day.iconKey}
                          isDay
                          className="h-4 w-4 shrink-0 text-brand-primary"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground">
                            {formatDayLabel(day, index)}
                          </p>
                          <p className="truncate text-[10.5px] text-ink-muted">
                            {day.conditionText}
                            {day.sunrise && day.sunset ? (
                              <span className="hidden sm:inline">
                                {" "}
                                · <Sunrise className="inline h-3 w-3" />{" "}
                                {day.sunrise} /{" "}
                                <Sunset className="inline h-3 w-3" />{" "}
                                {day.sunset}
                              </span>
                            ) : null}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 text-right tabular-nums">
                        <span className="text-[10.5px] font-medium text-ink-subtle">
                          {Number.isFinite(day.chanceOfRain)
                            ? `${day.chanceOfRain}% rain`
                            : ""}
                        </span>
                        <span className="font-semibold text-brand-secondary">
                          {formatTemp(day.minC)} – {formatTemp(day.maxC)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Attribution */}
      {attribution?.label ? (
        <div className="mt-2.5 flex items-center justify-between text-[9.5px] text-ink-subtle">
          <span>
            District coordinates ({district.latitude.toFixed(2)}°N,{" "}
            {district.longitude.toFixed(2)}°E)
          </span>
          {attribution.href ? (
            <a
              href={attribution.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border-warm underline-offset-2 transition-colors hover:text-brand-secondary"
            >
              {attribution.label}
            </a>
          ) : (
            <span>{attribution.label}</span>
          )}
        </div>
      ) : null}
    </motion.div>
  );
}
