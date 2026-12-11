import * as React from "react";
import { SermonItem } from "../services/sermon.service";
import { SermonCard } from "./SermonCard";
import { Badge } from "@/shared/components/Badge";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

interface RelatedSermonsProps {
  sermons: SermonItem[];
  seriesName?: string | null;
}

export function RelatedSermons({ sermons, seriesName }: RelatedSermonsProps) {
  if (!sermons || sermons.length === 0) return null;

  return (
    <div className="space-y-6 pt-12 border-t border-white/5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="gold" className="text-[10px]">
            Continue Learning
          </Badge>
          <h3 className="font-serif text-2xl font-bold text-white">
            {seriesName ? `More from "${seriesName}"` : "Related Biblical Messages"}
          </h3>
        </div>

        <Link
          href={seriesName ? `/sermons?series=${encodeURIComponent(seriesName)}` : "/sermons"}
          className="text-xs text-gold hover:underline flex items-center gap-1 font-semibold"
        >
          View all series messages <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sermons.map((s) => (
          <SermonCard key={s.id} sermon={s} />
        ))}
      </div>
    </div>
  );
}
