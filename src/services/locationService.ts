export type LocationResult = {
  lat: string;
  lon: string;
  display_name: string;
};

const GEOCODE_BASE_URL =
  process.env.NEXT_PUBLIC_GEOCODE_URL ??
  "https://nominatim.openstreetmap.org/search";

export async function fetchLocations(
  location: string,
  limit = 5,
): Promise<LocationResult[]> {
  const url = `${GEOCODE_BASE_URL}?q=${encodeURIComponent(
    location,
  )}&format=json&limit=${limit}`;

  const res = await fetch(url, {
    headers: { "User-Agent": "AgriSense" },
    cache: "no-store",
  });

  const data: unknown = await res.json();
  if (!Array.isArray(data) || data.length === 0) return [];

  return (data as Partial<LocationResult>[]).flatMap((item) => {
    if (!item?.lat || !item?.lon || !item?.display_name) return [];
    return [
      {
        lat: String(item.lat),
        lon: String(item.lon),
        display_name: String(item.display_name),
      },
    ];
  });
}

export async function fetchLocation(
  location: string,
): Promise<LocationResult | null> {
  const list = await fetchLocations(location, 1);
  return list[0] ?? null;
}
