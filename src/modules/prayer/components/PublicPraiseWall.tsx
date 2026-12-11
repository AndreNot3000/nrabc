"use client";

import * as React from "react";
import { PrayerRequestItem, PrayerCategory, PRAYER_CATEGORIES } from "../types/prayer.types";
import { incrementPrayCountAction } from "../actions/prayer.actions";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Heart,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  User,
  Quote,
  Share2,
  Clock,
} from "lucide-react";

interface PublicPraiseWallProps {
  initialPrayers: PrayerRequestItem[];
}

export function PublicPraiseWall({ initialPrayers }: PublicPraiseWallProps) {
  const [prayers, setPrayers] = React.useState<PrayerRequestItem[]>(initialPrayers);
  const [selectedCategory, setSelectedCategory] = React.useState<PrayerCategory | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [prayedMap, setPrayedMap] = React.useState<Record<string, boolean>>({});
  const [copySuccess, setCopySuccess] = React.useState<string | null>(null);

  // Filter prayers by category and search
  const filteredPrayers = React.useMemo(() => {
    return prayers.filter((item) => {
      const matchesCategory =
        selectedCategory === "ALL" || item.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.content.toLowerCase().includes(q) ||
        (item.title && item.title.toLowerCase().includes(q)) ||
        item.submitterName.toLowerCase().includes(q) ||
        (item.praiseReportText && item.praiseReportText.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [prayers, selectedCategory, searchQuery]);

  // Handle "I Prayed for This" click
  const handlePrayClick = async (prayerId: string) => {
    if (prayedMap[prayerId]) return; // prevent spamming

    // Optimistic UI update
    setPrayedMap((prev) => ({ ...prev, [prayerId]: true }));
    setPrayers((prev) =>
      prev.map((p) => (p.id === prayerId ? { ...p, prayCount: p.prayCount + 1 } : p))
    );

    // Call server action
    await incrementPrayCountAction(prayerId);
  };

  const handleShare = (prayer: PrayerRequestItem) => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(
        `"${prayer.content}" - Join in prayer on the NRABC Praise Wall: ${window.location.origin}/prayer`
      );
      setCopySuccess(prayer.id);
      setTimeout(() => setCopySuccess(null), 3000);
    }
  };

  const categoriesList: (PrayerCategory | "ALL")[] = [
    "ALL",
    "HEALING",
    "FAMILY",
    "DELIVERANCE",
    "FINANCIAL",
    "SALVATION",
    "GUIDANCE",
    "PRAISE",
    "GENERAL",
  ];

  return (
    <div id="praise-wall-section" className="space-y-8 scroll-mt-24">
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-gold text-xs font-semibold tracking-wider uppercase mb-1">
            <Sparkles className="h-4 w-4" />
            <span>Community Faith Agreement</span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-white tracking-tight">
            Praise Wall & Intercession Board
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-xl font-light">
            Stand in spiritual agreement with brothers and sisters worldwide or rejoice with those who have received breakthroughs. Click &ldquo;I Prayed for This&rdquo; to send encouragement.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prayers or praises..."
            className="w-full rounded-xl bg-white/[0.03] border border-white/10 pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500 pointer-events-none" />
        </div>
      </div>

      {/* CATEGORY FILTER PILLS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categoriesList.map((catKey) => {
          const isSelected = selectedCategory === catKey;
          const label =
            catKey === "ALL"
              ? "All Petitions & Praises"
              : PRAYER_CATEGORIES[catKey]?.label;

          return (
            <button
              key={catKey}
              onClick={() => setSelectedCategory(catKey)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium shrink-0 transition-all ${
                isSelected
                  ? "bg-gold text-black font-semibold shadow-gold-sm"
                  : "bg-white/[0.03] text-slate-400 border border-white/10 hover:border-gold/40 hover:text-white"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* PRAYER CARDS GRID */}
      {filteredPrayers.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
          <p className="text-sm text-slate-400 font-light">
            No petitions or praise reports match your current filter criteria.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedCategory("ALL");
              setSearchQuery("");
            }}
            className="text-xs text-gold border-gold/30"
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrayers.map((prayer) => {
            const catMeta = PRAYER_CATEGORIES[prayer.category];
            const isPraise = prayer.status === "PRAISE_REPORT";
            const hasPrayed = !!prayedMap[prayer.id];

            return (
              <Card
                key={prayer.id}
                className={`relative flex flex-col justify-between transition-all duration-300 hover:translate-y-[-2px] ${
                  isPraise
                    ? "border-gold/30 bg-gradient-to-b from-[#161926]/90 to-[#0F111B]/90 shadow-gold-sm"
                    : "border-white/10 bg-[#0F111B]/80 hover:border-white/20"
                }`}
              >
                <div className="p-6 space-y-4">
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                        catMeta?.badgeColor || "border-white/10 text-slate-300"
                      }`}
                    >
                      {catMeta?.label || prayer.category}
                    </span>

                    {isPraise ? (
                      <Badge variant="gold" className="text-[10px] gap-1 px-2 py-0.5 shadow-gold-sm">
                        <Sparkles className="h-3 w-3" />
                        Praise Report
                      </Badge>
                    ) : (
                      <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        At the Altar
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  {prayer.title && (
                    <h3 className="font-serif text-lg font-semibold text-white leading-snug">
                      {prayer.title}
                    </h3>
                  )}

                  {/* Original Petition Content */}
                  <div className="relative text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    <Quote className="h-4 w-4 text-gold/40 mb-1 inline mr-1" />
                    <span>{prayer.content}</span>
                  </div>

                  {/* Praise Report Highlight (Answered Miracle) */}
                  {isPraise && prayer.praiseReportText && (
                    <div className="p-3.5 rounded-xl bg-gold/10 border border-gold/30 text-gold-light space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-gold uppercase tracking-wider">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>The Testimony:</span>
                      </div>
                      <p className="text-xs text-slate-200 italic leading-relaxed">
                        &ldquo;{prayer.praiseReportText}&rdquo;
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Footer: Submitter & Interactions */}
                <div className="p-6 pt-0 border-t border-white/5 mt-auto">
                  <div className="flex items-center justify-between pt-4 gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="h-7 w-7 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                        {prayer.submitterName[0]}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-200 truncate">
                          {prayer.submitterName}
                        </p>
                        <p className="text-[10px] text-slate-500 font-mono">
                          {new Date(prayer.createdAt).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </div>

                    {/* "I Prayed for This" Button */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleShare(prayer)}
                        title="Copy share link"
                        className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-xs"
                      >
                        <Share2 className="h-3.5 w-3.5" />
                      </button>

                      <Button
                        variant={hasPrayed ? "gold" : "secondary"}
                        size="sm"
                        onClick={() => handlePrayClick(prayer.id)}
                        disabled={hasPrayed}
                        className={`text-xs gap-1.5 transition-all ${
                          hasPrayed
                            ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                            : "hover:border-rose-400/40 hover:text-rose-300"
                        }`}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 transition-transform ${
                            hasPrayed
                              ? "fill-rose-400 text-rose-400 scale-110"
                              : "text-slate-400 group-hover:text-rose-400"
                          }`}
                        />
                        <span>{prayer.prayCount}</span>
                      </Button>
                    </div>
                  </div>

                  {copySuccess === prayer.id && (
                    <p className="text-[10px] text-emerald-400 mt-2 text-right">
                      Link copied to clipboard!
                    </p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
