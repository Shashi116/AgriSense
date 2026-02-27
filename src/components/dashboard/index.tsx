"use client";

import { getDashboardData } from "@/actions/dashboardActions";
import { searchLocations } from "@/actions/locationActions";
import type { LocationResult } from "@/services/locationService";
import { WeatherChart } from "@/components/dashboard/WeatherChart";
import { NavBar } from "@/components/layout/navbar";
import * as React from "react";

export default function Dashboard() {
  const [locations, setLocations] = React.useState<LocationResult[]>([]);
  const [selected, setSelected] = React.useState<LocationResult | null>(null);
  const [result, setResult] = React.useState<Awaited<
    ReturnType<typeof getDashboardData>
  > | null>(null);
  const [query, setQuery] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSearch = () => {
    setError(null);
    const trimmed = query.trim();
    if (!trimmed) return;

    setLoading(true);
    searchLocations(trimmed)
      .then((locs) => {
        setLocations(locs);
        setSelected(null);
        setResult(null);
        if (!locs.length) {
          setError("No matching locations found");
        }
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Search failed");
      })
      .finally(() => setLoading(false));
  };

  const handleSelect = (location: LocationResult) => {
    setSelected(location);
    setLoading(true);
    setError(null);

    getDashboardData(location)
      .then((data) => {
        setResult(data);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load data");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen">
      <NavBar
        title="Dashboard"
        enableSearch
        searchValue={query}
        onSearchValueChange={setQuery}
        onSearchSubmit={handleSearch}
        searchError={error}
        isSearching={loading}
      />

      <main className="mx-auto max-w-5xl px-4 pt-24">
        <div className="flex flex-col gap-4">
          {locations.length > 0 && (
            <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                Select a location
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Multiple matches found. Choose the closest one.
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {locations.map((loc) => (
                  <button
                    key={`${loc.lat}-${loc.lon}-${loc.display_name}`}
                    type="button"
                    onClick={() => handleSelect(loc)}
                    className={`w-full rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                      selected &&
                      selected.lat === loc.lat &&
                      selected.lon === loc.lon
                        ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950"
                        : "border-gray-200 hover:border-blue-400 dark:border-gray-800 dark:hover:border-blue-500"
                    }`}
                  >
                    <div className="font-medium text-gray-900 dark:text-white">
                      {loc.display_name}
                    </div>
                    <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      Lat: {loc.lat} · Lon: {loc.lon}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          <WeatherChart
            title="Forecast"
            subtitle={
              result?.location
                ? result.location.display_name
                : "Search a location in the navbar"
            }
          >
            {loading && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Loading dashboard data…
              </p>
            )}

            {error && (
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            )}

            {result && !loading && (
              <div className="space-y-6">
                <div className="text-sm text-gray-700 dark:text-gray-300">
                  <div>
                    <span className="font-medium">Lat:</span>{" "}
                    {result.location.lat}
                  </div>
                  <div>
                    <span className="font-medium">Lon:</span>{" "}
                    {result.location.lon}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    Crops (based on location)
                  </h3>
                  {result.crops.length ? (
                    <ul className="mt-2 list-disc pl-5 text-sm text-gray-700 dark:text-gray-300">
                      {result.crops.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      No crops mapped for this location yet.
                    </p>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <TimeBucketCard
                    title="Last month"
                    bucket={result.buckets.currentMonth}
                  />
                  <TimeBucketCard
                    title="Last 3–4 months (season)"
                    bucket={result.buckets.season}
                  />
                  <TimeBucketCard
                    title="Last year"
                    bucket={result.buckets.year}
                  />
                </div>

                <details className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-950">
                  <summary className="cursor-pointer text-sm font-medium text-gray-900 dark:text-white">
                    Raw Visual Crossing response
                  </summary>
                  <pre className="mt-3 max-h-64 overflow-auto text-xs text-gray-800 dark:text-gray-200">
                    {JSON.stringify(result.weatherRaw, null, 2)}
                  </pre>
                </details>
              </div>
            )}
          </WeatherChart>
        </div>
      </main>
    </div>
  );
}

type TimeBucketCardProps = {
  title: string;
  bucket: { datetime: string; temp?: number; precip?: number }[];
};

function TimeBucketCard({ title, bucket }: TimeBucketCardProps) {
  if (!bucket.length) {
    return (
      <section className="rounded-lg border border-gray-200 bg-white p-3 text-sm dark:border-gray-800 dark:bg-gray-950">
        <h3 className="font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          No data for this period.
        </p>
      </section>
    );
  }

  const latest = bucket[bucket.length - 1];

  return (
    <section className="rounded-lg border border-gray-200 bg-white p-3 text-sm dark:border-gray-800 dark:bg-gray-950">
      <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        Days: {bucket.length}
      </p>
      <div className="mt-2 space-y-1 text-xs text-gray-700 dark:text-gray-300">
        <div>
          <span className="font-medium">Latest date:</span> {latest.datetime}
        </div>
        {latest.temp !== undefined && (
          <div>
            <span className="font-medium">Temp:</span> {latest.temp}°C
          </div>
        )}
        {latest.precip !== undefined && (
          <div>
            <span className="font-medium">Precip:</span> {latest.precip} mm
          </div>
        )}
      </div>
    </section>
  );
}