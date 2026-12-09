"use client";

import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSun,
  Moon,
  Snowflake,
  Sun,
} from "lucide-react";

export default function WeatherIcon({
  iconKey = "cloudy",
  isDay = true,
  className = "h-5 w-5",
}) {
  switch (iconKey) {
    case "clear":
      return isDay ? (
        <Sun className={className} aria-hidden="true" />
      ) : (
        <Moon className={className} aria-hidden="true" />
      );
    case "partlyCloudy":
      return isDay ? (
        <CloudSun className={className} aria-hidden="true" />
      ) : (
        <CloudMoon className={className} aria-hidden="true" />
      );
    case "fog":
      return <CloudFog className={className} aria-hidden="true" />;
    case "drizzle":
      return <CloudDrizzle className={className} aria-hidden="true" />;
    case "rain":
      return <CloudRain className={className} aria-hidden="true" />;
    case "thunder":
      return <CloudLightning className={className} aria-hidden="true" />;
    case "snow":
      return <Snowflake className={className} aria-hidden="true" />;
    case "sleet":
      return <CloudHail className={className} aria-hidden="true" />;
    case "cloudy":
    default:
      return <Cloud className={className} aria-hidden="true" />;
  }
}
