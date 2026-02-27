"use server";

import type { LocationResult } from "@/services/locationService";
import {
  buildWeatherBuckets,
  fetchWeather,
  type VisualCrossingResponse,
  type WeatherBuckets,
} from "@/services/weatherService";
import { fetchCrops } from "@/services/cropService";

export type DashboardData = {
  location: LocationResult;
  crops: string[];
  weatherRaw: VisualCrossingResponse;
  buckets: WeatherBuckets;
};

export async function getDashboardData(
  location: LocationResult,
): Promise<DashboardData> {
  const [weatherRaw, crops] = await Promise.all([
    fetchWeather(location.lat, location.lon),
    fetchCrops(location.display_name),
  ]);

  const buckets = buildWeatherBuckets(weatherRaw);

  return {
    location,
    crops,
    weatherRaw,
    buckets,
  };
}

