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
      className="border-b border-white/70 bg-white/55 px-4 py-4 backdrop-blur-xl sm:px-5"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10.5px] font-medium text-ink-muted">
          Fetching live weather for {districtName}
        </span>
        <span className="h-3 w-16 animate-pulse rounded-full bg-border-warm/80" />
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 animate-pulse rounded-full bg-white/80" />
          <div className="space-y-1.5">
            <div className="h-7 w-20 animate-pulse rounded-lg bg-white/85" />
            <div className="h-3 w-28 animate-pulse rounded-full bg-white/70" />
          </div>
        </div>
        <div className="hidden space-y-1.5 text-right sm:block">
          <div className="ml-auto h-3 w-20 animate-pulse rounded-sm bg-border-warm/60" />
          <div className="ml-auto h-3 w-16 animate-pulse rounded-sm bg-border-warm/60" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-11 animate-pulse rounded-xl bg-white/70"
          />
        ))}
      </div>
    </div>
  );
}

const RAIN_STREAKS = [
  { left: "14%", delay: 0, duration: 1.35 },
  { left: "32%", delay: 0.45, duration: 1.2 },
  { left: "54%", delay: 0.2, duration: 1.4 },
  { left: "73%", delay: 0.7, duration: 1.25 },
  { left: "88%", delay: 0.35, duration: 1.3 },
];

const NIGHT_STARS = [
  { right: "18%", top: "14%", size: 3, delay: 0 },
  { right: "28%", top: "24%", size: 2, delay: 0.8 },
  { right: "9%", top: "28%", size: 2.5, delay: 1.4 },
  { right: "40%", top: "12%", size: 2, delay: 0.4 },
];

function getSkyTone(iconKey, isDay) {
  if (!isDay) {
    return {
      isNight: true,
      panelClass:
        "border-b border-white/15 bg-gradient-to-br from-[#0B1E38] via-[#122D4F] to-[#1A3B63] text-white",
    };
  }
  if (
    iconKey === "rain" ||
    iconKey === "drizzle" ||
    iconKey === "thunder" ||
    iconKey === "sleet"
  ) {
    return {
      isNight: false,
      panelClass:
        "border-b border-white/75 bg-gradient-to-br from-[#EFF7F9] via-[#E1EFF3] to-[#CFE5EC]",
    };
  }
  if (iconKey === "clear") {
    return {
      isNight: false,
      panelClass:
        "border-b border-white/75 bg-gradient-to-br from-[#FFFBF0] via-[#FFF4DA] to-[#FFE8BD]",
    };
  }
  return {
    isNight: false,
    panelClass:
      "border-b border-white/75 bg-gradient-to-br from-white/90 via-[#F4F8F7] to-brand-teal-soft/55",
  };
}

function WeatherAtmosphere({ iconKey, isDay, reduced }) {
  if (reduced) return null;

  if (!isDay) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-brand-teal-bright/15 blur-2xl" />
        {NIGHT_STARS.map((star, idx) => (
          <motion.span
            key={idx}
            animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.9, 1.25, 0.9] }}
            transition={{
              duration: 2.8,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              right: star.right,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            className="absolute rounded-full bg-brand-gold-bright shadow-[0_0_8px_rgba(252,211,77,0.9)]"
          />
        ))}
      </div>
    );
  }

  if (
    iconKey === "rain" ||
    iconKey === "drizzle" ||
    iconKey === "thunder" ||
    iconKey === "sleet"
  ) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {RAIN_STREAKS.map((drop, idx) => (
          <motion.span
            key={idx}
            animate={{ y: ["-20%", "145%"], opacity: [0, 0.55, 0] }}
            transition={{
              duration: drop.duration,
              delay: drop.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ left: drop.left }}
            className="absolute top-0 h-8 w-px rotate-12 bg-gradient-to-b from-transparent via-brand-teal-dark/35 to-transparent"
          />
        ))}
      </div>
    );
  }

  if (iconKey === "clear") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.72, 0.45] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-14 -right-12 h-44 w-44 rounded-full bg-gradient-to-br from-[#FCD34D]/55 via-[#FB923C]/25 to-transparent blur-2xl"
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ x: ["-6%", "6%", "-6%"] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-8 right-0 h-28 w-56 rounded-full bg-white/55 blur-2xl"
      />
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
      <div className="border-b border-white/70 bg-white/55 px-4 py-4 backdrop-blur-xl sm:px-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
            <div>
              <p className="text-[13px] font-semibold text-brand-secondary">
                Live weather unavailable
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
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-brand-primary/25 bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold text-brand-primary-dark shadow-sm backdrop-blur-md transition-colors hover:border-brand-primary/50 hover:text-brand-primary"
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
  const sky = getSkyTone(current.iconKey, current.isDay);
  const isNight = sky.isNight;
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
      label: "Wind speed",
      value: Number.isFinite(current.windKph)
        ? `${Math.round(current.windKph)} km/h${current.windDir ? ` ${current.windDir}` : ""}`
        : "—",
      icon: Wind,
    },
    {
      label: "Feels like",
      value: Number.isFinite(current.feelsLikeC)
        ? `${Math.round(current.feelsLikeC)}°C`
        : "—",
      icon: Compass,
    },
    {
      label: "Rainfall",
      value: Number.isFinite(current.precipMm) ? `${current.precipMm} mm` : "—",
      icon: CloudRain,
    },
    {
      label: "Cloud cover",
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
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.42, delay: reduced ? 0 : 0.05, ease: EASE_EDITORIAL }}
      className={`relative overflow-hidden px-4 py-4 backdrop-blur-xl sm:px-5 ${sky.panelClass}`}
      aria-live="polite"
    >
      <WeatherAtmosphere
        iconKey={current.iconKey}
        isDay={current.isDay}
        reduced={reduced}
      />
      <div className="relative z-10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${
            isNight ? "text-brand-gold-bright" : "text-brand-teal-dark"
          }`}
        >
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-primary-bright opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-primary-bright shadow-[0_0_8px_rgba(240,154,86,0.9)]" />
          </span>
          <span>
            Live weather · {district.headquarters}
            {locationSuffix}
          </span>
        </p>

        <div className="flex items-center gap-2">
          {updatedTime ? (
            <span
              className={`font-mono text-[9.5px] font-medium ${
                isNight ? "text-white/70" : "text-ink-muted"
              }`}
            >
              Updated {updatedTime} IST
            </span>
          ) : null}
          <button
            type="button"
            onClick={onRetry}
            aria-label={`Refresh weather for ${district.name}`}
            title="Refresh live weather"
            className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border shadow-sm transition-colors ${
              isNight
                ? "border-white/25 bg-white/10 text-brand-gold-bright hover:border-brand-gold-bright"
                : "border-brand-primary/20 bg-white/85 text-brand-primary-dark hover:border-brand-primary/50 hover:text-brand-primary"
            }`}
          >
            <RefreshCw className="h-2.5 w-2.5" />
          </button>
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl border ${
              isNight
                ? "border-white/25 bg-white/10 text-brand-gold-bright shadow-[0_12px_28px_-14px_rgba(252,211,77,0.5)]"
                : "glow-teal border-white/80 bg-gradient-to-br from-[#FDF3E1] via-white to-brand-teal-soft text-brand-primary shadow-[0_14px_30px_-18px_rgba(82,123,120,0.5)]"
            }`}
          >
            <WeatherIcon
              iconKey={current.iconKey}
              isDay={current.isDay}
              className="h-[26px] w-[26px]"
            />
          </div>

          <div>
            <p
              className={`font-serif text-[2.6rem] font-medium leading-none tracking-tight tabular-nums ${
                isNight
                  ? "text-white"
                  : "text-brand-secondary drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]"
              }`}
            >
              {formatTempPrecise(current.tempC)}
            </p>
            <p
              className={`mt-1.5 text-[13px] font-semibold ${
                isNight ? "text-white/85" : "text-foreground"
              }`}
            >
              {current.conditionText || "Current observation"}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p
            className={`text-[9.5px] font-semibold uppercase tracking-[0.16em] ${
              isNight ? "text-white/60" : "text-ink-muted"
            }`}
          >
            Local time
          </p>
          <p
            className={`mt-0.5 font-serif text-lg font-medium ${
              isNight ? "text-brand-gold-bright" : "text-brand-secondary"
            }`}
          >
            {location?.localTime
              ? location.localTime.split(" ")[1] || location.localTime
              : "—"}
          </p>
        </div>
      </div>

      {/* Primary weather metrics */}
      <dl
        className={`mt-4 grid grid-cols-3 gap-2.5 border-t pt-3.5 ${
          isNight ? "border-white/15" : "border-border-warm/80"
        }`}
      >
        {metrics.slice(0, 6).map((metric) => {
          const MetricIcon = metric.icon;
          return (
            <div
              key={metric.label}
              className={`min-w-0 rounded-xl border px-2.5 py-2 backdrop-blur-md transition-colors ${
                isNight
                  ? "border-white/15 bg-white/10 hover:border-brand-gold-bright/45"
                  : "border-white/85 bg-white/85 shadow-[0_10px_24px_-20px_rgba(21,43,60,0.45)] hover:border-brand-primary/30"
              }`}
            >
              <dt
                className={`flex items-center gap-1 text-[9.5px] font-medium uppercase tracking-[0.08em] ${
                  isNight ? "text-white/65" : "text-ink-muted"
                }`}
              >
                <MetricIcon
                  className={`h-3 w-3 shrink-0 ${
                    isNight ? "text-brand-gold-bright" : "text-brand-primary"
                  }`}
                />
                <span className="truncate">{metric.label}</span>
              </dt>
              <dd
                className={`mt-0.5 truncate text-[12.5px] font-bold tabular-nums ${
                  isNight ? "text-white" : "text-brand-secondary"
                }`}
              >
                {metric.value}
              </dd>
            </div>
          );
        })}
      </dl>

      {hasHourly || hasDaily ? (
        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p
              className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                isNight ? "text-white/70" : "text-ink-muted"
              }`}
            >
              {activeView === "hourly"
                ? "Next 24 hours"
                : `Next ${daily.length} days`}
            </p>

            {hasHourly && hasDaily ? (
              <div
                role="group"
                aria-label="Forecast range"
                className={`inline-flex rounded-full border p-0.5 shadow-sm backdrop-blur-md ${
                  isNight
                    ? "border-white/20 bg-white/10"
                    : "border-white/85 bg-white/80"
                }`}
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
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                        isActive
                          ? isNight
                            ? "bg-brand-gold-bright text-[#0F172A]"
                            : "bg-gradient-to-r from-brand-secondary to-[#1F465A] text-white shadow-[0_6px_14px_-8px_rgba(21,43,60,0.6)]"
                          : isNight
                            ? "text-white/75 hover:text-white"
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
              className="mt-2.5"
            >
              {activeView === "hourly" ? (
                <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                  {hourly.slice(0, 24).map((slot, idx) => (
                    <div
                      key={slot.timeEpoch || slot.time || idx}
                      className="flex w-[4.6rem] shrink-0 flex-col items-center rounded-xl border border-white/85 bg-white/90 px-2 py-2 text-center shadow-[0_10px_22px_-18px_rgba(21,43,60,0.4)] backdrop-blur-md transition-colors hover:border-brand-primary/35"
                    >
                      <span className="text-[10px] font-medium text-ink-muted tabular-nums">
                        {formatHourLabel(slot)}
                      </span>
                      <WeatherIcon
                        iconKey={slot.iconKey}
                        isDay={slot.isDay}
                        className="my-1.5 h-[18px] w-[18px] text-brand-primary"
                      />
                      <span className="text-[12.5px] font-semibold text-brand-secondary tabular-nums">
                        {formatTemp(slot.tempC)}
                      </span>
                      <span className="mt-0.5 text-[9px] font-medium text-ink-subtle tabular-nums">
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
                      className="rounded-xl border border-white/85 bg-white/90 p-2.5 shadow-[0_10px_22px_-18px_rgba(21,43,60,0.4)] backdrop-blur-md"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-semibold text-foreground">
                          {formatDayLabel(day, index)}
                        </p>
                        <WeatherIcon
                          iconKey={day.iconKey}
                          isDay
                          className="h-4 w-4 shrink-0 text-brand-primary"
                        />
                      </div>
                      <p className="mt-1.5 font-serif text-lg font-medium text-brand-secondary tabular-nums">
                        {formatTemp(day.maxC)}{" "}
                        <span className="text-sm font-medium text-ink-subtle">
                          / {formatTemp(day.minC)}
                        </span>
                      </p>
                      <p className="mt-0.5 truncate text-[10px] text-ink-muted">
                        {day.conditionText}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between gap-2 text-[9.5px] font-medium text-ink-subtle tabular-nums">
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

      {attribution?.label ? (
        <div
          className={`mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[9.5px] ${
            isNight
              ? "border-white/15 text-white/65"
              : "border-brand-primary/10 text-ink-subtle"
          }`}
        >
          <span>
            District coordinates ({district.latitude.toFixed(2)}°N,{" "}
            {district.longitude.toFixed(2)}°E)
          </span>
          {attribution.href ? (
            <a
              href={attribution.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-2 transition-colors ${
                isNight
                  ? "decoration-white/25 hover:text-white"
                  : "decoration-border-warm hover:text-brand-secondary"
              }`}
            >
              {attribution.label}
            </a>
          ) : (
            <span>{attribution.label}</span>
          )}
        </div>
      ) : null}
      </div>
    </motion.div>
  );
}
