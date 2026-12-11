"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search, X, Calendar, Filter, Layers } from "lucide-react";
import { Badge } from "@/shared/components/Badge";

interface EventFilterBarProps {
  categories: string[];
  totalResults: number;
}

export function EventFilterBar({
  categories,
  totalResults,
}: EventFilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "ALL";
  const currentQuery = searchParams.get("query") || "";
  const currentTimeframe = searchParams.get("timeframe") || "all";

  const [searchTerm, setSearchTerm] = React.useState(currentQuery);

  React.useEffect(() => {
    setSearchTerm(currentQuery);
  }, [currentQuery]);

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "ALL" && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters("query", searchTerm.trim());
  };

  const clearSearch = () => {
    setSearchTerm("");
    updateFilters("query", "");
  };

  return (
    <div className="space-y-6">
      {/* Category Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
        {categories.map((cat) => {
          const isActive = currentCategory === cat;
          const label = cat === "ALL" ? "All Gatherings" : cat.replace(/_/g, " ");

          return (
            <button
              key={cat}
              onClick={() => updateFilters("category", cat)}
              className={`px-4 py-2 rounded-xl font-medium transition-colors shrink-0 ${
                isActive
                  ? "bg-gold text-black font-semibold shadow-gold-sm"
                  : "bg-white/[0.03] text-slate-300 hover:text-white hover:bg-white/[0.08] border border-white/5"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Search & Timeframe Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search events by title, speaker, theme, or venue..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-gold/50 transition-colors"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </form>

        {/* Timeframe Switcher & Count */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 text-xs">
            <button
              type="button"
              onClick={() => updateFilters("timeframe", "all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                currentTimeframe === "all"
                  ? "bg-white/10 text-white font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              All Upcoming
            </button>
            <button
              type="button"
              onClick={() => updateFilters("timeframe", "this-month")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                currentTimeframe === "this-month"
                  ? "bg-white/10 text-white font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              This Month
            </button>
          </div>

          <span className="text-xs text-slate-400 font-mono hidden md:inline">
            Showing <strong className="text-white">{totalResults}</strong> events
          </span>
        </div>
      </div>
    </div>
  );
}
