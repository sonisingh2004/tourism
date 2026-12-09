import { NextResponse } from "next/server";
import {
  WEATHER_ATTRIBUTION,
  WEATHER_CACHE_TTL_SECONDS,
  WEATHER_DEFAULT_DAYS,
  WEATHER_PROVIDER,
  fetchWeatherForPoints,
} from "@/lib/weather/provider";

const MAX_POINTS = 8;
const MAX_DAYS = 3;
const POINT_PATTERN =
  /^([a-zA-Z0-9_-]{1,64}):(-?\d{1,2}(?:\.\d{1,6})?),(-?\d{1,3}(?:\.\d{1,6})?)$/;

function parsePoints(raw) {
  if (!raw) {
    return { error: "missing_points", message: "Add a points query parameter." };
  }

  const parts = raw.split(";").filter(Boolean);
  if (!parts.length) {
    return { error: "missing_points", message: "Add at least one weather point." };
  }
  if (parts.length > MAX_POINTS) {
    return {
      error: "too_many_points",
      message: `Request at most ${MAX_POINTS} points at a time.`,
    };
  }

  const points = [];
  const seen = new Set();

  for (const part of parts) {
    const match = part.match(POINT_PATTERN);
    if (!match) {
      return {
        error: "invalid_point",
        message: `Could not read the point "${part}".`,
      };
    }

    const id = match[1];
    const latitude = Number(match[2]);
    const longitude = Number(match[3]);

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return {
        error: "invalid_coordinates",
        message: `Coordinates for "${id}" are outside the valid range.`,
      };
    }

    if (seen.has(id)) {
      return {
        error: "duplicate_point",
        message: `The point id "${id}" was repeated.`,
      };
    }
    seen.add(id);

    points.push({
      id,
      latitude: Math.round(latitude * 1000) / 1000,
      longitude: Math.round(longitude * 1000) / 1000,
    });
  }

  return { points };
}

function parseDays(raw) {
  if (raw == null || raw === "") return WEATHER_DEFAULT_DAYS;
  const value = Number(raw);
  if (!Number.isInteger(value)) return WEATHER_DEFAULT_DAYS;
  return Math.min(Math.max(value, 1), MAX_DAYS);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const parsed = parsePoints(searchParams.get("points"));

  if (parsed.error) {
    return NextResponse.json(
      { error: parsed.error, message: parsed.message },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error: "not_configured",
        message:
          "Live weather is not configured yet. Add WEATHER_API_KEY to the environment.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const days = parseDays(searchParams.get("days"));
  const { results, errors } = await fetchWeatherForPoints(parsed.points, {
    apiKey,
    days,
    signal: request.signal,
    baseUrl: process.env.WEATHER_API_BASE_URL || undefined,
  });

  const degraded = Object.keys(errors).length > 0;

  return NextResponse.json(
    {
      provider: WEATHER_PROVIDER,
      attribution: WEATHER_ATTRIBUTION,
      requestedAt: new Date().toISOString(),
      cacheTtlSeconds: WEATHER_CACHE_TTL_SECONDS,
      degraded,
      results,
    },
    {
      headers: {
        "Cache-Control": `public, s-maxage=${WEATHER_CACHE_TTL_SECONDS}, stale-while-revalidate=${WEATHER_CACHE_TTL_SECONDS * 2}`,
      },
    },
  );
}
