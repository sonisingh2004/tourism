"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  CloudRain,
  Droplets,
  MapPin,
  Thermometer,
  Wind,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import WeatherIcon from "./WeatherIcon";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function formatTemp(value) {
  return Number.isFinite(value) ? `${Math.round(value)}°C` : "—";
}

function AttractionWeatherSummary({
  place,
  weather,
  weatherStatus,
  expanded,
  onToggleExpand,
}) {
  const reduced = useReducedMotion();

  if (weatherStatus === "loading" || weatherStatus === "idle") {
    return (
      <div className="mt-2.5 flex items-center gap-2 text-[11px] text-ink-subtle">
        <span className="h-3.5 w-3.5 animate-pulse rounded-full bg-border-warm" />
        <span className="h-3 w-32 animate-pulse rounded-sm bg-border-warm/70" />
      </div>
    );
  }

  const current = weather?.current;
  if (!current) {
    return (
      <p className="mt-2.5 text-[11px] text-ink-subtle">
        Site weather currently unavailable
      </p>
    );
  }

  const windSummary = Number.isFinite(current.windKph)
    ? `${Math.round(current.windKph)} km/h${current.windDir ? ` ${current.windDir}` : ""}`
    : null;

  return (
    <div className="mt-2.5 border-t border-border-warm/75 pt-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-ink-muted tabular-nums">
          <span className="inline-flex items-center gap-1 font-semibold text-brand-secondary">
            <WeatherIcon
              iconKey={current.iconKey}
              isDay={current.isDay}
              className="h-3.5 w-3.5 text-brand-primary"
            />
            <span>{formatTemp(current.tempC)}</span>
            {current.conditionText ? (
              <span className="font-medium text-foreground">
                · {current.conditionText}
              </span>
            ) : null}
          </span>

          {Number.isFinite(current.humidity) ? (
            <span className="inline-flex items-center gap-1">
              <Droplets className="h-3 w-3 text-brand-primary/75" />
              {current.humidity}%
            </span>
          ) : null}

          {windSummary ? (
            <span className="inline-flex items-center gap-1">
              <Wind className="h-3 w-3 text-brand-secondary/75" />
              {windSummary}
            </span>
          ) : null}
        </div>

        <button
          type="button"
          aria-expanded={expanded}
          onClick={onToggleExpand}
          className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-secondary transition-colors hover:text-brand-primary cursor-pointer"
        >
          <span>{expanded ? "Hide" : "Site Info"}</span>
          <ChevronDown
            className={`h-3 w-3 transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduced ? 0 : 0.2, ease: EASE_EDITORIAL }}
            className="overflow-hidden"
          >
            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 rounded-sm border border-border-warm bg-surface-warm/75 px-2.5 py-2 text-[10.5px] text-ink-muted tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Thermometer className="h-3 w-3 text-brand-primary" />
                Feels {formatTemp(current.feelsLikeC)}
              </span>
              <span className="inline-flex items-center gap-1">
                <CloudRain className="h-3 w-3 text-brand-primary" />
                Rain {Number.isFinite(current.precipMm) ? `${current.precipMm} mm` : "—"}
              </span>
              {Number.isFinite(place.latitude) && Number.isFinite(place.longitude) ? (
                <span className="col-span-2 inline-flex items-center gap-1 text-[10px] text-ink-subtle">
                  <MapPin className="h-3 w-3 shrink-0 text-brand-secondary" />
                  Site coordinates: {place.latitude.toFixed(3)}°N,{" "}
                  {place.longitude.toFixed(3)}°E
                  {weather?.location?.name ? ` · ${weather.location.name}` : ""}
                </span>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function AttractionShowcaseCard({
  place,
  districtName,
  weather,
  weatherStatus,
  index = 0,
  variant = "grid", // "lead" | "split" | "grid"
}) {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();

  const current = weather?.current;
  const isLead = variant === "lead";
  const isSplit = variant === "split";

  return (
    <motion.article
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.34,
        delay: reduced ? 0 : index * 0.06,
        ease: EASE_EDITORIAL,
      }}
      className={`group flex flex-col overflow-hidden rounded-sm border border-border-warm bg-background/60 transition-colors hover:border-brand-primary/50 ${
        isSplit ? "sm:flex-row" : ""
      }`}
    >
      {/* Prominent editorial photography */}
      <Link
        href={place.href}
        className={`relative block shrink-0 overflow-hidden bg-surface-warm ${
          isLead
            ? "aspect-[16/9] w-full"
            : isSplit
              ? "aspect-[16/10] w-full sm:aspect-auto sm:w-44"
              : "aspect-[16/10] w-full"
        }`}
      >
        <Image
          src={place.image}
          alt={`${place.name} in ${districtName}`}
          fill
          sizes={
            isLead
              ? "(max-width: 1280px) 100vw, 520px"
              : "(max-width: 640px) 100vw, 260px"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
        />

        {/* Category label over photography */}
        <span className="absolute left-3 top-3 rounded-full bg-surface-dark/80 px-2.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-background backdrop-blur-xs">
          {place.category}
        </span>

        {/* Distinct attraction-site live temperature badge */}
        {current ? (
          <span
            title={`Live weather at ${place.name}`}
            className="glass-surface-light absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/60 px-2.5 py-1 text-[11px] font-semibold text-brand-secondary shadow-sm tabular-nums"
          >
            <WeatherIcon
              iconKey={current.iconKey}
              isDay={current.isDay}
              className="h-3.5 w-3.5 text-brand-primary"
            />
            <span>{formatTemp(current.tempC)}</span>
          </span>
        ) : null}
      </Link>

      {/* Editorial content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-medium text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3 text-brand-primary" />
              Best: {place.bestTime}
            </span>
          </div>

          <Link href={place.href} className="mt-1 block">
            <h4
              className={`font-serif font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-primary ${
                isLead ? "text-xl" : "text-lg"
              }`}
            >
              {place.name}
            </h4>
          </Link>

          <p
            className={`mt-1 text-xs leading-relaxed text-ink-muted ${
              isLead ? "line-clamp-2" : "line-clamp-3"
            }`}
          >
            {place.description}
          </p>

          <AttractionWeatherSummary
            place={place}
            weather={weather}
            weatherStatus={weatherStatus}
            expanded={expanded}
            onToggleExpand={() => setExpanded((prev) => !prev)}
          />
        </div>

        <Link
          href={place.href}
          className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-secondary transition-colors hover:text-brand-primary"
        >
          <span>Explore Destination</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}
