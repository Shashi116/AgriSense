"use server";

import {
  fetchLocation,
  fetchLocations,
  type LocationResult,
} from "@/services/locationService";

export async function getLocation(location: string) {
  const data = await fetchLocation(location);
  if (!data) throw new Error("Location not found");
  return data;
}

export async function searchLocations(
  query: string,
): Promise<LocationResult[]> {
  return fetchLocations(query);
}

