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

export default function AttractionShowcaseCard({
  place,
  districtName,
  weather,
  weatherStatus,
  index = 0,
}) {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const current = weather?.current;
  const isWeatherLoading = weatherStatus === "loading" || weatherStatus === "idle";

  return (
    <motion.article
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: reduced ? 0 : 0.46,
        delay: reduced ? 0 : 0.08 + index * 0.09,
        ease: EASE_EDITORIAL,
      }}
      className="group rounded-2xl border border-white/85 bg-white/82 p-2.5 shadow-[0_14px_32px_-24px_rgba(21,43,60,0.5)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-[0_20px_40px_-24px_rgba(240,154,86,0.4)] sm:p-3"
    >
      <div className="flex gap-3">
        <Link
          href={place.href}
          className="relative block h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-warm shadow-sm sm:h-[5.25rem] sm:w-[5.25rem]"
          aria-label={`View ${place.name}`}
        >
          <Image
            src={place.image}
            alt={`${place.name} in ${districtName}`}
            fill
            sizes="96px"
            className="img-vivid object-cover transition-transform duration-700 ease-out group-hover:scale-[1.09]"
          />
          {current ? (
            <span
              title={`Live weather at ${place.name}`}
              className="glass-pill absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 text-[9.5px] font-bold text-white tabular-nums"
            >
              <WeatherIcon
                iconKey={current.iconKey}
                isDay={current.isDay}
                className="h-3 w-3 text-brand-gold-bright"
              />
              {formatTemp(current.tempC)}
            </span>
          ) : null}
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <span className="rounded-full border border-brand-primary/25 bg-white/85 px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-brand-primary-dark">
              {place.category}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[9.5px] text-ink-muted">
              <Calendar className="h-3 w-3 text-brand-primary" />
              Best {place.bestTime}
            </span>
          </div>

          <Link href={place.href} className="mt-1.5 block">
            <h4 className="font-serif text-[1.15rem] font-medium leading-snug text-foreground transition-colors duration-300 group-hover:text-brand-primary">
              {place.name}
            </h4>
          </Link>

          <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-ink-muted">
            {place.description}
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <Link
              href={place.href}
              className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-brand-primary-dark transition-colors hover:text-brand-primary"
            >
              <span>View destination</span>
              <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-brand-secondary/10 bg-white/80 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-ink-muted transition-colors hover:border-brand-primary/30 hover:text-brand-primary-dark"
            >
              <span>{expanded ? "Hide info" : "Site info"}</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-200 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: EASE_EDITORIAL }}
            className="overflow-hidden"
          >
            <div className="mt-3 border-t border-brand-primary/10 pt-2.5">
              {isWeatherLoading ? (
                <p className="text-[10.5px] text-ink-muted">
                  Loading live site weather…
                </p>
              ) : current ? (
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 rounded-xl border border-white/85 bg-brand-teal-soft/45 px-3 py-2.5 text-[10.5px] text-ink-muted tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <WeatherIcon
                      iconKey={current.iconKey}
                      isDay={current.isDay}
                      className="h-3 w-3 text-brand-primary"
                    />
                    {formatTemp(current.tempC)}
                    {current.conditionText ? ` · ${current.conditionText}` : ""}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Droplets className="h-3 w-3 text-brand-teal-dark" />
                    Humidity {Number.isFinite(current.humidity) ? `${current.humidity}%` : "—"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Wind className="h-3 w-3 text-brand-teal-dark" />
                    Wind{" "}
                    {Number.isFinite(current.windKph)
                      ? `${Math.round(current.windKph)} km/h${current.windDir ? ` ${current.windDir}` : ""}`
                      : "—"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Thermometer className="h-3 w-3 text-brand-primary" />
                    Feels {formatTemp(current.feelsLikeC)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CloudRain className="h-3 w-3 text-brand-teal-dark" />
                    Rain {Number.isFinite(current.precipMm) ? `${current.precipMm} mm` : "—"}
                  </span>
                </div>
              ) : (
                <p className="text-[10.5px] text-ink-muted">
                  Live site weather is currently unavailable for {place.name}.
                </p>
              )}

              {Number.isFinite(place.latitude) && Number.isFinite(place.longitude) ? (
                <p className="mt-2 inline-flex items-center gap-1 text-[9.5px] text-ink-subtle">
                  <MapPin className="h-3 w-3 shrink-0 text-brand-primary" />
                  Site coordinates: {place.latitude.toFixed(3)}°N,{" "}
                  {place.longitude.toFixed(3)}°E
                  {weather?.location?.name ? ` · ${weather.location.name}` : ""}
                </p>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}
