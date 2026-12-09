import {
  degreesToCardinal,
  getIconKey,
  getUvLevel,
  isRainyIconKey,
} from "./codes.js";
import { getCached, setCached } from "./cache.js";

export const WEATHER_PROVIDER = "weatherapi";
export const WEATHER_ATTRIBUTION = {
  label: "Powered by WeatherAPI.com",
  href: "https://www.weatherapi.com/",
};
export const WEATHER_CACHE_TTL_SECONDS = 600;
export const WEATHER_DEFAULT_DAYS = 3;

const DEFAULT_BASE_URL = "https://api.weatherapi.com/v1";
const inFlight = new Map();

export class WeatherProviderError extends Error {
  constructor(message, { code = "provider_error", status = 502 } = {}) {
    super(message);
    this.name = "WeatherProviderError";
    this.code = code;
    this.status = status;
  }
}

function round1(value) {
  return Number.isFinite(value) ? Math.round(value * 10) / 10 : null;
}

function toInt(value) {
  return Number.isFinite(value) ? Math.round(value) : null;
}

function pointKey(point, days) {
  return `${point.latitude.toFixed(3)},${point.longitude.toFixed(3)}:${days}`;
}

function normalize(payload, point) {
  if (!payload?.current || !payload?.location) {
    throw new WeatherProviderError("Weather provider returned an incomplete payload.", {
      code: "invalid_payload",
    });
  }

  const { location, current, forecast } = payload;
  const conditionCode = Number(current.condition?.code);
  const iconKey = getIconKey(conditionCode);
  const uvValue = current.uv == null ? null : Number(current.uv);
  const localEpoch =
    Number(location.localtime_epoch) ||
    Number(current.last_updated_epoch) ||
    Math.floor(Date.now() / 1000);

  const currentWeather = {
    tempC: round1(current.temp_c),
    feelsLikeC: round1(current.feelslike_c),
    conditionText: current.condition?.text || "",
    conditionCode: Number.isFinite(conditionCode) ? conditionCode : null,
    iconKey,
    isDay: Boolean(current.is_day),
    humidity: toInt(current.humidity),
    windKph: round1(current.wind_kph),
    windDegree: toInt(current.wind_degree),
    windDir:
      current.wind_dir || degreesToCardinal(Number(current.wind_degree)),
    gustKph: round1(current.gust_kph),
    precipMm: round1(current.precip_mm),
    cloud: toInt(current.cloud),
    uv: round1(uvValue),
    uvLevel: getUvLevel(uvValue),
    pressureMb: round1(current.pressure_mb),
    visibilityKm: round1(current.vis_km),
    lastUpdatedEpoch: Number(current.last_updated_epoch) || null,
    lastUpdated: Number(current.last_updated_epoch)
      ? new Date(Number(current.last_updated_epoch) * 1000).toISOString()
      : null,
  };

  const hours = (forecast?.forecastday || []).flatMap((day) => day.hour || []);
  const upcoming = hours.filter(
    (hour) => Number(hour.time_epoch) >= localEpoch - 60 * 60,
  );
  const hourlySource = upcoming.length ? upcoming : hours;

  const hourly = hourlySource.slice(0, 24).map((hour) => {
    const hourIconKey = getIconKey(hour.condition?.code);
    return {
      time: hour.time || null,
      timeEpoch: Number(hour.time_epoch) || null,
      tempC: round1(hour.temp_c),
      feelsLikeC: round1(hour.feelslike_c),
      conditionText: hour.condition?.text || "",
      iconKey: hourIconKey,
      isDay: Boolean(hour.is_day),
      chanceOfRain: toInt(hour.chance_of_rain),
      precipMm: round1(hour.precip_mm),
      windKph: round1(hour.wind_kph),
      humidity: toInt(hour.humidity),
      isRainy: isRainyIconKey(hourIconKey),
    };
  });

  const daily = (forecast?.forecastday || []).map((day) => {
    const dayIconKey = getIconKey(day.day?.condition?.code);
    return {
      date: day.date || null,
      dateEpoch: Number(day.date_epoch) || null,
      maxC: round1(day.day?.maxtemp_c),
      minC: round1(day.day?.mintemp_c),
      avgC: round1(day.day?.avgtemp_c),
      conditionText: day.day?.condition?.text || "",
      iconKey: dayIconKey,
      chanceOfRain: toInt(day.day?.daily_chance_of_rain),
      totalPrecipMm: round1(day.day?.totalprecip_mm),
      avgHumidity: toInt(day.day?.avghumidity),
      maxWindKph: round1(day.day?.maxwind_kph),
      uv: round1(day.day?.uv),
      sunrise: day.astro?.sunrise || null,
      sunset: day.astro?.sunset || null,
      isRainy: isRainyIconKey(dayIconKey),
    };
  });

  return {
    pointId: point.id,
    location: {
      name: location.name || null,
      region: location.region || null,
      country: location.country || null,
      latitude: Number(location.lat) || point.latitude,
      longitude: Number(location.lon) || point.longitude,
      timezone: location.tz_id || "Asia/Kolkata",
      localTime: location.localtime || null,
      localTimeEpoch: Number(location.localtime_epoch) || null,
    },
    current: currentWeather,
    hourly,
    daily,
  };
}

async function requestPoint(point, { apiKey, days, signal, baseUrl }) {
  const url = new URL(`${baseUrl}/forecast.json`);
  url.searchParams.set("key", apiKey);
  url.searchParams.set("q", `${point.latitude},${point.longitude}`);
  url.searchParams.set("days", String(days));
  url.searchParams.set("aqi", "no");
  url.searchParams.set("alerts", "no");

  const timeout = AbortSignal.timeout(8000);
  const combinedSignal = signal
    ? AbortSignal.any([signal, timeout])
    : timeout;

  let response;
  try {
    response = await fetch(url, {
      signal: combinedSignal,
      headers: { Accept: "application/json" },
    });
  } catch (error) {
    if (error?.name === "TimeoutError" || error?.name === "AbortError") {
      throw new WeatherProviderError("Weather request timed out.", {
        code: "timeout",
        status: 504,
      });
    }
    throw new WeatherProviderError("Could not reach the weather provider.", {
      code: "network_error",
      status: 502,
    });
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const providerMessage = payload?.error?.message;
    throw new WeatherProviderError(
      providerMessage || `Weather provider responded with ${response.status}.`,
      {
        code: response.status === 401 || response.status === 403
          ? "provider_auth_error"
          : "provider_error",
        status: response.status === 401 || response.status === 403 ? 503 : 502,
      },
    );
  }

  return normalize(payload, point);
}

export async function fetchWeatherPoint(
  point,
  { apiKey, days = WEATHER_DEFAULT_DAYS, signal, baseUrl = DEFAULT_BASE_URL } = {},
) {
  if (!apiKey) {
    throw new WeatherProviderError("Weather API key is not configured.", {
      code: "not_configured",
      status: 503,
    });
  }

  const key = pointKey(point, days);
  const cached = getCached(key);
  if (cached) return cached;

  if (inFlight.has(key)) return inFlight.get(key);

  const promise = requestPoint(point, { apiKey, days, signal, baseUrl })
    .then((result) => {
      setCached(key, result, WEATHER_CACHE_TTL_SECONDS * 1000);
      return result;
    })
    .finally(() => {
      inFlight.delete(key);
    });

  inFlight.set(key, promise);
  return promise;
}

export async function fetchWeatherForPoints(
  points,
  { apiKey, days = WEATHER_DEFAULT_DAYS, signal, baseUrl = DEFAULT_BASE_URL } = {},
) {
  const results = {};
  const errors = {};

  await Promise.all(
    points.map(async (point) => {
      try {
        results[point.id] = await fetchWeatherPoint(point, {
          apiKey,
          days,
          signal,
          baseUrl,
        });
      } catch (error) {
        const normalized =
          error instanceof WeatherProviderError
            ? error
            : new WeatherProviderError("Weather request failed.", {
                code: "provider_error",
              });
        errors[point.id] = {
          code: normalized.code,
          message: normalized.message,
        };
        results[point.id] = { error: errors[point.id] };
      }
    }),
  );

  return { results, errors };
}
