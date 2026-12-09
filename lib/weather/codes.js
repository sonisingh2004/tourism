/**
 * WeatherAPI.com condition codes grouped into the icon families used by the UI.
 * The provider also returns human-readable condition text, so this module only
 * decides which icon/visual family to show.
 */
const ICON_FAMILIES = {
  clear: [1000],
  partlyCloudy: [1003],
  cloudy: [1006, 1009],
  fog: [1030, 1135, 1147],
  drizzle: [1072, 1150, 1153, 1168, 1171],
  rain: [1063, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246],
  thunder: [1087, 1261, 1264, 1273, 1276, 1279, 1282],
  snow: [1066, 1114, 1117, 1210, 1213, 1216, 1219, 1222, 1225, 1255, 1258],
  sleet: [1069, 1204, 1207, 1237, 1249, 1252],
};

const CODE_TO_KEY = new Map();
for (const [key, codes] of Object.entries(ICON_FAMILIES)) {
  for (const code of codes) CODE_TO_KEY.set(code, key);
}

export function getIconKey(code) {
  return CODE_TO_KEY.get(Number(code)) || "cloudy";
}

const CARDINALS = [
  "N",
  "NNE",
  "NE",
  "ENE",
  "E",
  "ESE",
  "SE",
  "SSE",
  "S",
  "SSW",
  "SW",
  "WSW",
  "W",
  "WNW",
  "NW",
  "NNW",
];

export function degreesToCardinal(degrees) {
  if (!Number.isFinite(degrees)) return null;
  const normalized = ((degrees % 360) + 360) % 360;
  return CARDINALS[Math.round(normalized / 22.5) % 16];
}

export function getUvLevel(uv) {
  if (!Number.isFinite(uv) || uv < 0) return null;
  if (uv < 3) return { key: "low", label: "Low" };
  if (uv < 6) return { key: "moderate", label: "Moderate" };
  if (uv < 8) return { key: "high", label: "High" };
  if (uv < 11) return { key: "very-high", label: "Very High" };
  return { key: "extreme", label: "Extreme" };
}

export function isRainyIconKey(key) {
  return key === "rain" || key === "drizzle" || key === "thunder" || key === "sleet";
}
