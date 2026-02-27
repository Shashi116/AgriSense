const CROP_URL = process.env.NEXT_PUBLIC_CROP_URL;

type CropMap = Record<string, string[]>;

let cachedCropMap: CropMap | null = null;

async function loadCropMap(): Promise<CropMap> {
  if (!CROP_URL) return {};
  if (cachedCropMap) return cachedCropMap;

  const res = await fetch(CROP_URL, { cache: "no-store" });
  if (!res.ok) return {};

  const data: unknown = await res.json();
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return {};
  }

  cachedCropMap = data as CropMap;
  return cachedCropMap;
}

export async function fetchCrops(location: string) {
  const map = await loadCropMap();

  if (map[location]) return map[location];

  const lower = location.toLowerCase();
  const match = Object.entries(map).find(
    ([key]) => key.toLowerCase() === lower,
  );

  return match ? match[1] : [];
}

