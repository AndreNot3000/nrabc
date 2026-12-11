import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import { getSermonBySlug, getRelatedSermons } from "@/modules/sermons/services/sermon.service";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { getSessionUser } from "@/modules/auth/services/session.service";
import {
  isSermonBookmarked,
  getSermonNoteForSermon,
} from "@/modules/sermons/services/sermon-notes.service";
import { SermonMediaPlayer } from "@/modules/sermons/components/SermonMediaPlayer";
import { SermonShareBar } from "@/modules/sermons/components/SermonShareBar";
import { SermonStudyNotes } from "@/modules/sermons/components/SermonStudyNotes";
import { SermonBookmarkButton } from "@/modules/sermons/components/SermonBookmarkButton";
import { SermonInlineNotesEditor } from "@/modules/sermons/components/SermonInlineNotesEditor";
import { RelatedSermons } from "@/modules/sermons/components/RelatedSermons";
import { ArrowLeft, Calendar, User, BookOpen, Clock, Heart, Radio } from "lucide-react";

interface SermonDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: SermonDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sermon = await getSermonBySlug(slug);

  if (!sermon) {
    return { title: "Sermon Not Found" };
  }

  return {
    title: `${sermon.title} | ${sermon.preacher}`,
    description:
      sermon.description ||
      `Watch and listen to "${sermon.title}" preached by ${sermon.preacher} at New Revelation Assembly.`,
    openGraph: {
      title: sermon.title,
      description: sermon.description || "",
      type: "article",
    },
  };
}

export default async function SermonDetailPage({ params }: SermonDetailPageProps) {
  const { slug } = await params;
  const sermon = await getSermonBySlug(slug);

  if (!sermon) {
    notFound();
  }

  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  const [relatedSermons, churchConfig, bookmarked, userNote] = await Promise.all([
    getRelatedSermons(sermon.id, sermon.seriesName, 3),
    getChurchProfile(),
    isSermonBookmarked(userId, sermon.slug),
    getSermonNoteForSermon(userId, sermon.slug),
  ]);

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(sermon.publishedAt));

  const minutes = sermon.durationSeconds ? Math.floor(sermon.durationSeconds / 60) : 45;

  return (
    <div className="py-16 md:py-24 space-y-16">
      <Container className="space-y-10">
        {/* Back Link & Breadcrumbs */}
        {/* Back Link & Breadcrumbs & Bookmark Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
          <Link
            href="/sermons"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Sermon Library</span>
          </Link>

          <div className="flex items-center gap-3">
            {sermon.seriesName && (
              <Link
                href={`/sermons?series=${encodeURIComponent(sermon.seriesName)}`}
                className="text-xs text-gold hover:underline font-mono hidden sm:inline"
              >
                Part of "{sermon.seriesName}" Series
              </Link>
            )}

            <SermonBookmarkButton
              sermonSlug={sermon.slug}
              initialBookmarked={bookmarked}
            />
          </div>
        </div>

        {/* Header Title & Metadata */}
        <div className="space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            {sermon.seriesName && <Badge variant="gold">{sermon.seriesName}</Badge>}
            {sermon.topic && <Badge variant="neutral">{sermon.topic}</Badge>}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            {sermon.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 pt-1">
            <span className="flex items-center gap-1.5 text-white font-medium">
              <User className="h-4 w-4 text-gold" />
              {sermon.preacher}
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-gold" />
              {formattedDate}
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-gold" />
              {minutes} mins
            </span>
            {sermon.scripture && (
              <>
                <span>&bull;</span>
                <span className="flex items-center gap-1.5 font-mono text-gold">
                  <BookOpen className="h-4 w-4" />
                  {sermon.scripture}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Dedicated Media Player (Video & Audio with speed controls) */}
        <SermonMediaPlayer sermon={sermon} />

        {/* Social Share Bar */}
        <SermonShareBar title={sermon.title} preacher={sermon.preacher} />

        {/* Personal Study Notes Editor for Members */}
        <SermonInlineNotesEditor
          sermonId={sermon.id}
          sermonSlug={sermon.slug}
          sermonTitle={sermon.title}
          preacher={sermon.preacher}
          scriptureAnchor={sermon.scripture || ""}
          initialNote={userNote}
        />

        {/* Official Study Notes & Key Takeaways */}
        <SermonStudyNotes sermon={sermon} />

        {/* Related Sermons from the Same Series */}
        <RelatedSermons sermons={relatedSermons} seriesName={sermon.seriesName} />
      </Container>
    </div>
  );
}
