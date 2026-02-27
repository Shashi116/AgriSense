"use server";

import { fetchWeather } from "@/services/weatherService";

export async function getWeather(lat: string, lon: string) {
  return fetchWeather(lat, lon);
}

