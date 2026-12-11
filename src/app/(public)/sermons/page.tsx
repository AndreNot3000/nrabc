import * as React from "react";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import Link from "next/link";
import { getSermons } from "@/modules/sermons/services/sermon.service";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { SermonFilterBar } from "@/modules/sermons/components/SermonFilterBar";
import { SermonCard } from "@/modules/sermons/components/SermonCard";
import { SermonPagination } from "@/modules/sermons/components/SermonPagination";
import { PodcastSubscribeButton } from "@/modules/sermons/components/PodcastSubscribeButton";
import { PlayCircle, Radio, Sparkles, BookOpen, Headphones, Rss } from "lucide-react";

export const metadata = {
  title: "Sermon Library & Media Archive | Biblical Teachings",
  description:
    "Explore our complete sermon library. Search by series, speaker, scripture, and topic. Stream video broadcasts and download study guides.",
};

interface SermonsPageProps {
  searchParams: Promise<{
    query?: string;
    series?: string;
    preacher?: string;
    topic?: string;
    page?: string;
  }>;
}

export default async function SermonsPage({ searchParams }: SermonsPageProps) {
  const resolvedParams = await searchParams;
  const page = resolvedParams.page ? parseInt(resolvedParams.page, 10) : 1;

  const [sermonData, churchConfig] = await Promise.all([
    getSermons({
      query: resolvedParams.query,
      series: resolvedParams.series,
      preacher: resolvedParams.preacher,
      topic: resolvedParams.topic,
      page,
      limit: 6,
    }),
    getChurchProfile(),
  ]);

  return (
    <div className="py-20 md:py-28 space-y-16">
      {/* ------------------------------------------------------------- */}
      {/* 1. HERO HEADER                                                */}
      {/* ------------------------------------------------------------- */}
      <Container className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge variant="gold" className="gap-2">
          <BookOpen className="h-3.5 w-3.5 text-gold" />
          The Word of Life
        </Badge>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight leading-tight">
          Sermon Library & Media Archive
        </h1>
        <p className="text-slate-300 text-lg sm:text-xl font-light leading-relaxed">
          Deepen your walk with Christ through life-changing biblical messages preached at {churchConfig.name}.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <PodcastSubscribeButton churchName={churchConfig.name} variant="outline" size="default" />
          <Link href="/live">
            <Button variant="secondary" size="default" className="gap-2">
              <Radio className="h-4 w-4 text-gold" />
              Church Online Live
            </Button>
          </Link>
        </div>
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 2. SEARCH & FILTER INTERFACE                                  */}
      {/* ------------------------------------------------------------- */}
      <Container size="wide" className="space-y-10">
        <SermonFilterBar
          seriesList={sermonData.allSeries}
          preachersList={sermonData.allPreachers}
          topicsList={sermonData.allTopics}
          totalResults={sermonData.total}
        />

        {/* Sermon Grid */}
        {sermonData.sermons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sermonData.sermons.map((sermon) => (
              <SermonCard key={sermon.id} sermon={sermon} />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-16 text-center space-y-4 max-w-md mx-auto border border-white/10">
            <div className="h-14 w-14 rounded-full bg-gold/10 text-gold border border-gold/20 mx-auto flex items-center justify-center">
              <PlayCircle className="h-7 w-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">No Sermons Found</h3>
            <p className="text-xs text-slate-400">
              No messages matched your current search filters. Try clearing your search term or selecting another series.
            </p>
            <div className="pt-2">
              <Link href="/sermons">
                <Button variant="outline" size="sm">
                  Reset All Filters
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Pagination */}
        <SermonPagination
          currentPage={sermonData.page}
          totalPages={sermonData.totalPages}
        />
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 3. PODCAST & LIVESTREAM BANNER                                */}
      {/* ------------------------------------------------------------- */}
      <Container>
        <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-[#12141F] via-[#161928] to-[#0D0F17] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-gold-sm">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <Badge variant="live" className="text-xs">Never Miss a Service</Badge>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Listen on the Go or Watch This Sunday
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Our Sunday services broadcast live each weekend with real-time prayer and digital worship notes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <PodcastSubscribeButton
              churchName={churchConfig.name}
              variant="outline"
              size="lg"
            />
            <Link href="/live">
              <Button variant="gold" size="lg" className="gap-2">
                <Radio className="h-4 w-4 fill-black" />
                Church Online Sanctuary
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
