const OPENMETEO_BASE_URL =
  process.env.NEXT_PUBLIC_OPENMETEO_URL ??
  "https://api.open-meteo.com/v1/forecast";

export type VisualCrossingDay = {
  datetime: string;
  temp?: number;
  precip?: number;
  soiltemp?: number;
  soilmoisture?: number;
};

export type VisualCrossingResponse = {
  days: VisualCrossingDay[];
};

export async function fetchWeather(
  lat: string,
  lon: string,
): Promise<VisualCrossingResponse> {
  const url = `${OPENMETEO_BASE_URL}?latitude=${lat}&longitude=${lon}&past_days=93&daily=temperature_2m_mean,precipitation_sum&timezone=auto`;

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Weather fetch failed (${res.status}): ${text}`);
  }

  const json = (await res.json()) as {
    daily?: {
      time?: string[];
      temperature_2m_mean?: number[];
      precipitation_sum?: number[];
    };
  };

  const time = json.daily?.time ?? [];
  const temps = json.daily?.temperature_2m_mean ?? [];
  const precip = json.daily?.precipitation_sum ?? [];

  const days: VisualCrossingDay[] = time.map((t, idx) => ({
    datetime: t,
    temp: temps[idx],
    precip: precip[idx],
  }));

  return { days };
}

export type WeatherBuckets = {
  currentMonth: VisualCrossingDay[];
  season: VisualCrossingDay[];
  year: VisualCrossingDay[];
};

export function buildWeatherBuckets(
  data: VisualCrossingResponse,
): WeatherBuckets {
  const now = new Date();
  const msPerDay = 1000 * 60 * 60 * 24;

  const inRange = (maxAgeDays: number) =>
    (data.days ?? []).filter((day) => {
      const dt = new Date(day.datetime);
      const diffDays = (now.getTime() - dt.getTime()) / msPerDay;
      return diffDays >= 0 && diffDays <= maxAgeDays;
    });

  return {
    currentMonth: inRange(30),
    season: inRange(120),
    year: inRange(365),
  };
}

