"use client";

import { useTheme } from "next-themes";
import { useCallback } from "react";
import { BsFillMoonFill, BsFillSunFill } from "react-icons/bs";
import { Button, SearchBar } from "../common";
import { useRouter } from "next/navigation";

interface NavBarProps {
  title: string;
  enableSearch?: boolean;
  searchValue?: string;
  onSearchValueChange?: (value: string) => void;
  onSearchSubmit?: () => void;
  searchError?: string | null;
  isSearching?: boolean;
}

export function NavBar({
  title = "Dashboard",
  enableSearch = false,
  searchValue = "",
  onSearchValueChange,
  onSearchSubmit,
  searchError,
  isSearching,
}: NavBarProps) {
  const { theme, setTheme } = useTheme();
  const dashboard = useRouter();

  const handleNavDashboard = () => {
    dashboard.push("/dashboard");
  };

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return (
    <div className="flex flex-col gap-3 p-4 border-b border-gray-200 dark:border-gray-800 fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 sm:flex-row sm:items-center sm:justify-between">
      <h1
        className="text-2xl font-bold light:text-gray-200 dark:text-white cursor-pointer hover:opacity-80 transition"
        onClick={handleNavDashboard}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            handleNavDashboard();
          }
        }}
      >
        {title}
      </h1>

      {enableSearch && (
        <form
          className="flex w-full flex-col gap-2 sm:w-auto sm:flex-1 sm:flex-row sm:items-center sm:px-6"
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit?.();
          }}
        >
          <div className="flex-1">
            <SearchBar
              value={searchValue}
              onChange={(v) => onSearchValueChange?.(v)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button
              label="Search"
              type="submit"
              isLoading={isSearching}
              disabled={isSearching}
            />
            {searchError && (
              <span className="text-sm text-red-600 dark:text-red-400">
                {searchError}
              </span>
            )}
          </div>
        </form>
      )}

      <Button
        variant={"primaryDark"}
        onClick={toggleTheme}
        size="sm"
        className="relative w-10 h-10 flex items-center justify-center rounded bg-gray-200 dark:bg-gray-800 text-black dark:text-white transition-colors duration-300"
      >
        <BsFillSunFill
          className={`absolute transition-all duration-500 transform 
            ${
              theme === "dark"
                ? "opacity-0 rotate-90 scale-0"
                : "opacity-100 rotate-0 scale-100"
            }`}
        />
        <BsFillMoonFill
          className={`absolute transition-all duration-500 transform 
            ${
              theme === "dark"
                ? "opacity-100 rotate-0 scale-100"
                : "opacity-0 -rotate-90 scale-0"
            }`}
        />
      </Button>
    </div>
  );
}
