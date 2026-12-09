"use client";

import { useCallback, useEffect, useState } from "react";

const DEFAULT_TTL_MS = 10 * 60 * 1000;
const clientWeatherCache = new Map();

function getCachedEntry(districtId) {
  const entry = clientWeatherCache.get(districtId);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    clientWeatherCache.delete(districtId);
    return null;
  }
  return entry.value;
}

function setCachedEntry(districtId, value, ttlSeconds) {
  const ttlMs =
    Number.isFinite(ttlSeconds) && ttlSeconds > 0
      ? ttlSeconds * 1000
      : DEFAULT_TTL_MS;

  if (clientWeatherCache.size > 40) {
    const oldestKey = clientWeatherCache.keys().next().value;
    if (oldestKey) clientWeatherCache.delete(oldestKey);
  }

  clientWeatherCache.set(districtId, {
    value,
    expiresAt: Date.now() + ttlMs,
  });
}

function formatCoord(value) {
  return Number(value).toFixed(4);
}

export function buildWeatherPointsQuery(district) {
  if (!district) return "";
  const points = [
    `district:${formatCoord(district.latitude)},${formatCoord(district.longitude)}`,
  ];

  // /api/weather accepts up to 8 points total (1 district + up to 7 places).
  (district.places || []).slice(0, 7).forEach((place, index) => {
    if (Number.isFinite(place.latitude) && Number.isFinite(place.longitude)) {
      points.push(
        `place-${index}:${formatCoord(place.latitude)},${formatCoord(place.longitude)}`
      );
    }
  });

  return points.join(";");
}

function normalizeResponse(payload, district) {
  const results = payload?.results || {};
  const districtEntry = results.district || null;
  const districtWeather =
    districtEntry && !districtEntry.error && districtEntry.current
      ? districtEntry
      : null;
  const districtError = districtEntry?.error || null;

  const placesWeather = (district?.places || []).map((_, index) => {
    const entry = results[`place-${index}`] || null;
    if (!entry) return null;
    if (entry.error) return { error: entry.error };
    return entry.current ? entry : null;
  });

  return {
    districtWeather,
    districtError,
    placesWeather,
    attribution: payload?.attribution || null,
    requestedAt: payload?.requestedAt || null,
    degraded: Boolean(payload?.degraded),
  };
}

export function useDistrictWeather(district) {
  const districtId = district?.id || "";
  const [reloadNonce, setReloadNonce] = useState(0);
  const [asyncState, setAsyncState] = useState({
    requestKey: "",
    status: "idle",
    data: null,
    error: null,
  });

  const requestKey = `${districtId}:${reloadNonce}`;
  const cached = reloadNonce === 0 && districtId ? getCachedEntry(districtId) : null;

  useEffect(() => {
    if (!district || cached) return undefined;

    const query = buildWeatherPointsQuery(district);
    if (!query) return undefined;

    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(
          `/api/weather?points=${encodeURIComponent(query)}&days=3`,
          { signal: controller.signal }
        );

        let payload = null;
        try {
          payload = await response.json();
        } catch {
          payload = null;
        }

        if (controller.signal.aborted) return;

        if (!response.ok) {
          setAsyncState({
            requestKey,
            status: "error",
            data: null,
            error: {
              code: payload?.error || "request_failed",
              message:
                payload?.message ||
                "Live weather could not be loaded right now.",
            },
          });
          return;
        }

        const normalized = normalizeResponse(payload, district);
        if (normalized.districtWeather && !normalized.degraded) {
          setCachedEntry(district.id, normalized, payload?.cacheTtlSeconds);
        }

        if (!normalized.districtWeather && normalized.districtError) {
          setAsyncState({
            requestKey,
            status: "error",
            data: normalized,
            error: normalized.districtError,
          });
          return;
        }

        setAsyncState({
          requestKey,
          status: "ready",
          data: normalized,
          error: null,
        });
      } catch (err) {
        if (controller.signal.aborted || err?.name === "AbortError") return;
        setAsyncState({
          requestKey,
          status: "error",
          data: null,
          error: {
            code: "network_error",
            message: "Unable to reach the weather service.",
          },
        });
      }
    }

    load();

    return () => {
      controller.abort();
    };
  }, [district, cached, requestKey]);

  const retry = useCallback(() => {
    if (districtId) clientWeatherCache.delete(districtId);
    setReloadNonce((n) => n + 1);
  }, [districtId]);

  if (!district) {
    return { status: "idle", data: null, error: null, retry };
  }

  if (cached) {
    return { status: "ready", data: cached, error: null, retry };
  }

  if (asyncState.requestKey !== requestKey) {
    return { status: "loading", data: null, error: null, retry };
  }

  return {
    status: asyncState.status,
    data: asyncState.data,
    error: asyncState.error,
    retry,
  };
}
