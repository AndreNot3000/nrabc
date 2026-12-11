import { prisma } from "@/shared/db/prisma";

export interface SermonItem {
  id: string;
  title: string;
  slug: string;
  preacher: string;
  scripture?: string | null;
  seriesName?: string | null;
  topic?: string | null;
  description?: string | null;
  videoUrl?: string | null;
  audioUrl?: string | null;
  thumbnailUrl?: string | null;
  publishedAt: Date;
  durationSeconds?: number | null;
  isFeatured?: boolean;
}

export interface SermonQueryParams {
  query?: string;
  series?: string;
  preacher?: string;
  topic?: string;
  page?: number;
  limit?: number;
}

export interface SermonQueryResult {
  sermons: SermonItem[];
  total: number;
  page: number;
  totalPages: number;
  allSeries: string[];
  allPreachers: string[];
  allTopics: string[];
}

// Fallback Sermon Library for seamless development & demonstration
const FALLBACK_SERMONS: SermonItem[] = [
  {
    id: "sermon-1",
    title: "Walking in Divine Dominion & Unfailing Covenant",
    slug: "walking-in-divine-dominion",
    preacher: "Senior Pastor David Emmanuel",
    scripture: "Romans 8:31-39",
    seriesName: "Kingdom Dominion",
    topic: "Faith & Dominion",
    description:
      "Discover the believer’s covenant authority in Christ. Learn how to stand unwavering amid economic or personal storms, fully assured that if God is for us, nothing can prevail against us.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    audioUrl: "https://example.com/audio/dominion.mp3",
    publishedAt: new Date("2026-10-18"),
    durationSeconds: 3120, // 52 mins
    isFeatured: true,
  },
  {
    id: "sermon-2",
    title: "The Unfailing Power of Covenant Grace",
    slug: "power-of-covenant-grace",
    preacher: "Senior Pastor David Emmanuel",
    scripture: "Ephesians 2:4-10",
    seriesName: "Grace Unveiled",
    topic: "Grace & Salvation",
    description:
      "Grace is not an excuse for passivity—it is God's empowering presence enabling you to live above sin, overcome defeat, and produce righteousness through faith.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    audioUrl: "https://example.com/audio/grace.mp3",
    publishedAt: new Date("2026-10-11"),
    durationSeconds: 2880, // 48 mins
    isFeatured: false,
  },
  {
    id: "sermon-3",
    title: "Cultivating a Secret Place of Fervent Prayer",
    slug: "cultivating-secret-place-of-prayer",
    preacher: "Pastor Emmanuel Okonkwo",
    scripture: "Matthew 6:5-15",
    seriesName: "Spiritual Disciplines",
    topic: "Prayer & Fasting",
    description:
      "Public power is birthed in private prayer. Learn how to build an intimate, distraction-free sanctuary in your home where God’s presence fuels your daily decisions.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    audioUrl: "https://example.com/audio/prayer.mp3",
    publishedAt: new Date("2026-10-04"),
    durationSeconds: 2700, // 45 mins
    isFeatured: false,
  },
  {
    id: "sermon-4",
    title: "Building Godly Foundations for the Christian Family",
    slug: "godly-foundations-christian-family",
    preacher: "Pastor Mrs. Grace Emmanuel",
    scripture: "Joshua 24:14-15",
    seriesName: "Covenant Homes",
    topic: "Family & Marriage",
    description:
      "Practical, spirit-guided wisdom on nurturing marital intimacy, raising godly children in a secular culture, and establishing generational blessings.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    audioUrl: "https://example.com/audio/family.mp3",
    publishedAt: new Date("2026-09-27"),
    durationSeconds: 3300, // 55 mins
    isFeatured: false,
  },
  {
    id: "sermon-5",
    title: "The Holy Spirit: Your Indispensable Helper",
    slug: "holy-spirit-indispensable-helper",
    preacher: "Pastor Emmanuel Okonkwo",
    scripture: "John 14:16-26",
    seriesName: "Spiritual Disciplines",
    topic: "Holy Spirit",
    description:
      "You were never created to navigate this life alone. Unpack the supernatural ministry of the Holy Spirit as your Counselor, Comforter, and Guide in every decision.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    audioUrl: "https://example.com/audio/holyspirit.mp3",
    publishedAt: new Date("2026-09-20"),
    durationSeconds: 2940, // 49 mins
    isFeatured: false,
  },
  {
    id: "sermon-6",
    title: "Kingdom Generosity & Supernatural Provision",
    slug: "kingdom-generosity-supernatural-provision",
    preacher: "Senior Pastor David Emmanuel",
    scripture: "2 Corinthians 9:6-11",
    seriesName: "Kingdom Dominion",
    topic: "Stewardship & Giving",
    description:
      "Understanding biblical stewardship, honoring God with firstfruits, and stepping into the open-heaven blessing of seedtime and harvest.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    audioUrl: "https://example.com/audio/giving.mp3",
    publishedAt: new Date("2026-09-13"),
    durationSeconds: 3060, // 51 mins
    isFeatured: false,
  },
];

export async function getSermons(params: SermonQueryParams = {}): Promise<SermonQueryResult> {
  const { query, series, preacher, topic, page = 1, limit = 6 } = params;

  try {
    const where: any = {};

    if (query && query.trim()) {
      where.OR = [
        { title: { contains: query, mode: "insensitive" } },
        { preacher: { contains: query, mode: "insensitive" } },
        { seriesName: { contains: query, mode: "insensitive" } },
        { scripture: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
      ];
    }

    if (series && series !== "ALL") {
      where.seriesName = series;
    }

    if (preacher && preacher !== "ALL") {
      where.preacher = preacher;
    }

    if (topic && topic !== "ALL") {
      where.topic = topic;
    }

    const [dbSermons, count] = await Promise.all([
      prisma.sermon.findMany({
        where,
        orderBy: { publishedAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.sermon.count({ where }),
    ]);

    if (count > 0) {
      // Gather distinct series, preachers, topics
      const [allSeries, allPreachers, allTopics] = await Promise.all([
        prisma.sermon.findMany({ select: { seriesName: true }, distinct: ["seriesName"] }),
        prisma.sermon.findMany({ select: { preacher: true }, distinct: ["preacher"] }),
        prisma.sermon.findMany({ select: { topic: true }, distinct: ["topic"] }),
      ]);

      return {
        sermons: dbSermons,
        total: count,
        page,
        totalPages: Math.ceil(count / limit),
        allSeries: allSeries.map((s) => s.seriesName).filter(Boolean) as string[],
        allPreachers: allPreachers.map((p) => p.preacher).filter(Boolean) as string[],
        allTopics: allTopics.map((t) => t.topic).filter(Boolean) as string[],
      };
    }
  } catch (error) {
    console.warn("Database unavailable for sermons; serving curated fallback catalog.");
  }

  // Fallback in-memory search and filtering
  let filtered = [...FALLBACK_SERMONS];

  if (query && query.trim()) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.preacher.toLowerCase().includes(q) ||
        s.seriesName?.toLowerCase().includes(q) ||
        s.scripture?.toLowerCase().includes(q) ||
        s.description?.toLowerCase().includes(q)
    );
  }

  if (series && series !== "ALL") {
    filtered = filtered.filter((s) => s.seriesName === series);
  }

  if (preacher && preacher !== "ALL") {
    filtered = filtered.filter((s) => s.preacher === preacher);
  }

  if (topic && topic !== "ALL") {
    filtered = filtered.filter((s) => s.topic === topic);
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const paginated = filtered.slice((page - 1) * limit, page * limit);

  const allSeries = Array.from(new Set(FALLBACK_SERMONS.map((s) => s.seriesName).filter(Boolean))) as string[];
  const allPreachers = Array.from(new Set(FALLBACK_SERMONS.map((s) => s.preacher).filter(Boolean))) as string[];
  const allTopics = Array.from(new Set(FALLBACK_SERMONS.map((s) => s.topic).filter(Boolean))) as string[];

  return {
    sermons: paginated,
    total,
    page,
    totalPages,
    allSeries,
    allPreachers,
    allTopics,
  };
}

export async function getSermonBySlug(slug: string): Promise<SermonItem | null> {
  try {
    const s = await prisma.sermon.findUnique({ where: { slug } });
    if (s) return s;
  } catch (error) {
    console.warn("Database offline; querying fallback catalog for slug:", slug);
  }

  return FALLBACK_SERMONS.find((s) => s.slug === slug) || null;
}

export async function getRelatedSermons(
  currentId: string,
  seriesName?: string | null,
  limit: number = 3
): Promise<SermonItem[]> {
  try {
    const related = await prisma.sermon.findMany({
      where: {
        id: { not: currentId },
        ...(seriesName ? { seriesName } : {}),
      },
      orderBy: { publishedAt: "desc" },
      take: limit,
    });
    if (related.length > 0) return related;
  } catch (error) {
    console.warn("Database offline; querying fallback related sermons.");
  }

  // Fallback matching
  return FALLBACK_SERMONS.filter(
    (s) => s.id !== currentId && (!seriesName || s.seriesName === seriesName)
  ).slice(0, limit);
}

export async function getPodcastSermons(limit: number = 100): Promise<SermonItem[]> {
  try {
    const podcastSermons = await prisma.sermon.findMany({
      where: {
        audioUrl: { not: null },
      },
      orderBy: { publishedAt: "desc" },
      take: limit,
    });
    if (podcastSermons.length > 0) return podcastSermons;
  } catch (error) {
    console.warn("Database offline; querying fallback catalog for podcast feed.");
  }

  return FALLBACK_SERMONS.filter((s) => Boolean(s.audioUrl)).slice(0, limit);
}
