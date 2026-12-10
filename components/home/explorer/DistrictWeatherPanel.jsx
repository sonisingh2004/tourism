"use client";

import { useState } from "react";
import {
  AlertCircle,
  Cloud,
  CloudRain,
  Compass,
  Droplets,
  RefreshCw,
  Sun,
  Sunrise,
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
        <span className="text-xs font-medium text-ink-subtle">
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
  const [view, setView] = useState("hourly");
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
              <p className="text-sm font-semibold text-brand-secondary">
                District weather unavailable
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
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-warm bg-background px-3 py-1.5 text-xs font-semibold text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary cursor-pointer"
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
  const hasHourly = hourly.length > 0;
  const hasDaily = daily.length > 0;
  const activeView =
    hasHourly && (view === "hourly" || !hasDaily) ? "hourly" : "daily";
  const locationSuffix =
    location?.name &&
    location.name.toLowerCase() !== district.headquarters.toLowerCase()
      ? ` (${location.name})`
      : "";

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
            label: "UV index",
            value: current.uvLevel
              ? `${current.uv} · ${current.uvLevel.label}`
              : `${current.uv}`,
            icon: Sun,
          },
        ]
      : []),
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.28, ease: EASE_EDITORIAL }}
      className="border-b border-border-warm bg-surface-warm/75 px-5 py-5 sm:px-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-secondary">
          <Compass className="h-3.5 w-3.5 text-brand-primary" />
          <span>
            Live weather · {district.headquarters}
            {locationSuffix}
          </span>
        </p>

        <div className="flex items-center gap-2">
          {updatedTime ? (
            <span className="font-mono text-[10px] font-medium text-ink-muted">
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

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border-warm bg-background text-brand-primary shadow-[0_6px_18px_-12px_rgba(23,61,50,0.45)]">
            <WeatherIcon
              iconKey={current.iconKey}
              isDay={current.isDay}
              className="h-7 w-7"
            />
          </div>

          <div>
            <p className="font-serif text-[2.75rem] font-semibold leading-none tracking-tight text-brand-secondary tabular-nums">
              {formatTempPrecise(current.tempC)}
            </p>
            <p className="mt-1.5 text-sm font-medium text-foreground">
              {current.conditionText || "Current observation"}
            </p>
          </div>
        </div>

        {Number.isFinite(current.feelsLikeC) ? (
          <div className="text-right">
            <p className="text-[11px] font-medium text-ink-muted">Feels like</p>
            <p className="font-serif text-xl font-semibold text-brand-secondary tabular-nums">
              {Math.round(current.feelsLikeC)}°C
            </p>
          </div>
        ) : null}
      </div>

      {hasHourly || hasDaily ? (
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-foreground">
              {activeView === "hourly"
                ? "Next 24 hours"
                : `Next ${daily.length} days`}
            </p>

            {hasHourly && hasDaily ? (
              <div
                role="group"
                aria-label="Forecast range"
                className="inline-flex rounded-full border border-border-warm bg-background p-0.5"
              >
                {[
                  { id: "hourly", label: "24 hr" },
                  { id: "daily", label: `${daily.length}-day` },
                ].map((option) => {
                  const isActive = activeView === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setView(option.id)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "bg-brand-secondary text-background"
                          : "text-ink-muted hover:text-brand-secondary"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: EASE_EDITORIAL }}
              className="mt-3"
            >
              {activeView === "hourly" ? (
                <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                  {hourly.slice(0, 24).map((slot, idx) => (
                    <div
                      key={slot.timeEpoch || slot.time || idx}
                      className="flex w-[4.75rem] shrink-0 flex-col items-center rounded-sm border border-border-warm bg-background px-2 py-2.5 text-center"
                    >
                      <span className="text-[11px] font-medium text-ink-muted tabular-nums">
                        {formatHourLabel(slot)}
                      </span>
                      <WeatherIcon
                        iconKey={slot.iconKey}
                        isDay={slot.isDay}
                        className="my-2 h-5 w-5 text-brand-primary"
                      />
                      <span className="text-sm font-semibold text-brand-secondary tabular-nums">
                        {formatTemp(slot.tempC)}
                      </span>
                      <span className="mt-1 text-[10px] font-medium text-ink-subtle tabular-nums">
                        {Number.isFinite(slot.chanceOfRain)
                          ? `${slot.chanceOfRain}% rain`
                          : "—"}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {daily.map((day, index) => (
                    <div
                      key={day.date || index}
                      className="rounded-sm border border-border-warm bg-background p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-foreground">
                          {formatDayLabel(day, index)}
                        </p>
                        <WeatherIcon
                          iconKey={day.iconKey}
                          isDay
                          className="h-4 w-4 shrink-0 text-brand-primary"
                        />
                      </div>
                      <p className="mt-2 font-serif text-lg font-semibold text-brand-secondary tabular-nums">
                        {formatTemp(day.maxC)}{" "}
                        <span className="text-sm font-medium text-ink-subtle">
                          / {formatTemp(day.minC)}
                        </span>
                      </p>
                      <p className="mt-1 truncate text-[11px] text-ink-muted">
                        {day.conditionText}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2 text-[10px] font-medium text-ink-subtle tabular-nums">
                        <span>
                          {Number.isFinite(day.chanceOfRain)
                            ? `${day.chanceOfRain}% rain`
                            : ""}
                        </span>
                        {day.sunrise ? (
                          <span className="hidden items-center gap-1 sm:inline-flex">
                            <Sunrise className="h-3 w-3" />
                            {day.sunrise}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      ) : null}

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border-warm/80 pt-4 sm:grid-cols-3">
        {metrics.map((metric) => {
          const MetricIcon = metric.icon;
          return (
            <div key={metric.label} className="min-w-0">
              <dt className="flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
                <MetricIcon className="h-3.5 w-3.5 text-brand-primary/80" />
                <span className="truncate">{metric.label}</span>
              </dt>
              <dd className="mt-0.5 truncate text-sm font-semibold text-foreground tabular-nums">
                {metric.value}
              </dd>
            </div>
          );
        })}
      </dl>

      {attribution?.label ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] text-ink-subtle">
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
