"use server";

import { fetchCrops } from "@/services/cropService";

export async function getCrops(location: string) {
  return fetchCrops(location);
}

