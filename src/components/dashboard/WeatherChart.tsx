"use client";

import * as React from "react";

type WeatherChartProps = {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
};

export function WeatherChart({
  title = "Weather",
  subtitle = "Coming soon",
  children,
}: WeatherChartProps) {
  return (
    <section className="w-full rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            {title}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
        </div>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

