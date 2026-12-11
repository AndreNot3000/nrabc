import { NextRequest } from "next/server";
import { generatePodcastRssFeed } from "@/modules/sermons/services/podcast-feed.service";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const origin = request.nextUrl.origin;
    const xml = await generatePodcastRssFeed(origin);

    return new Response(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Error generating root podcast feed:", error);
    return new Response("Error generating podcast RSS feed", { status: 500 });
  }
}
