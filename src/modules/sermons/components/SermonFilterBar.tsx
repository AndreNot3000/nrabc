"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search, X, Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/shared/components/Button";

interface SermonFilterBarProps {
  seriesList: string[];
  preachersList: string[];
  topicsList: string[];
  totalResults: number;
}

export function SermonFilterBar({
  seriesList,
  preachersList,
  topicsList,
  totalResults,
}: SermonFilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentQuery = searchParams.get("query") || "";
  const currentSeries = searchParams.get("series") || "ALL";
  const currentPreacher = searchParams.get("preacher") || "ALL";
  const currentTopic = searchParams.get("topic") || "ALL";

  const [searchTerm, setSearchTerm] = React.useState(currentQuery);

  // Sync internal search term when URL changes
  React.useEffect(() => {
    setSearchTerm(currentQuery);
  }, [currentQuery]);

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "ALL") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page"); // Reset to page 1 on filter change
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters("query", searchTerm.trim());
  };

  const handleClearAll = () => {
    setSearchTerm("");
    router.push(pathname);
  };

  const hasActiveFilters =
    Boolean(currentQuery) ||
    currentSeries !== "ALL" ||
    currentPreacher !== "ALL" ||
    currentTopic !== "ALL";

  return (
    <div className="space-y-4">
      {/* Search & Filters Row */}
      <div className="glass-card-gold rounded-2xl p-4 sm:p-6 border border-gold/25 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search Form (5 cols) */}
          <form onSubmit={handleSearchSubmit} className="md:col-span-5 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gold" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search sermons, scriptures, topics, preachers..."
              className="w-full rounded-xl bg-black/60 border border-white/10 pl-10 pr-9 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  updateFilters("query", "");
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </form>

          {/* Series Dropdown (3 cols) */}
          <div className="md:col-span-3">
            <select
              value={currentSeries}
              onChange={(e) => updateFilters("series", e.target.value)}
              className="w-full rounded-xl bg-black/60 border border-white/10 px-3 py-2.5 text-xs text-white focus:border-gold focus:outline-none"
            >
              <option value="ALL">All Sermon Series</option>
              {seriesList.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Preacher Dropdown (2 cols) */}
          <div className="md:col-span-2">
            <select
              value={currentPreacher}
              onChange={(e) => updateFilters("preacher", e.target.value)}
              className="w-full rounded-xl bg-black/60 border border-white/10 px-3 py-2.5 text-xs text-white focus:border-gold focus:outline-none"
            >
              <option value="ALL">All Preachers</option>
              {preachersList.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Topic Dropdown (2 cols) */}
          <div className="md:col-span-2">
            <select
              value={currentTopic}
              onChange={(e) => updateFilters("topic", e.target.value)}
              className="w-full rounded-xl bg-black/60 border border-white/10 px-3 py-2.5 text-xs text-white focus:border-gold focus:outline-none"
            >
              <option value="ALL">All Topics</option>
              {topicsList.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter Summary & Active Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5 text-xs">
          <div className="text-slate-400">
            Showing <strong className="text-white font-mono">{totalResults}</strong>{" "}
            {totalResults === 1 ? "sermon" : "sermons"}
          </div>

          {hasActiveFilters && (
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-gold font-medium">Active Filters:</span>
              {currentQuery && (
                <span className="bg-gold/15 text-gold border border-gold/30 px-2 py-0.5 rounded text-[11px] flex items-center gap-1">
                  "{currentQuery}"
                  <button onClick={() => updateFilters("query", "")}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {currentSeries !== "ALL" && (
                <span className="bg-white/10 text-slate-200 border border-white/10 px-2 py-0.5 rounded text-[11px] flex items-center gap-1">
                  Series: {currentSeries}
                  <button onClick={() => updateFilters("series", "ALL")}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {currentPreacher !== "ALL" && (
                <span className="bg-white/10 text-slate-200 border border-white/10 px-2 py-0.5 rounded text-[11px] flex items-center gap-1">
                  Speaker: {currentPreacher}
                  <button onClick={() => updateFilters("preacher", "ALL")}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {currentTopic !== "ALL" && (
                <span className="bg-white/10 text-slate-200 border border-white/10 px-2 py-0.5 rounded text-[11px] flex items-center gap-1">
                  Topic: {currentTopic}
                  <button onClick={() => updateFilters("topic", "ALL")}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}

              <button
                type="button"
                onClick={handleClearAll}
                className="text-xs text-red-400 hover:underline ml-2"
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
