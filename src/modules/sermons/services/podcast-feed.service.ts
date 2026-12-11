import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { getPodcastSermons, SermonItem } from "./sermon.service";

/**
 * Clean and escape XML entities safely
 */
function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Format duration in seconds to HH:MM:SS or MM:SS format required by iTunes
 */
function formatDurationToRss(seconds?: number | null): string {
  if (!seconds || seconds <= 0) return "45:00";
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const pad = (n: number) => n.toString().padStart(2, "0");

  if (hrs > 0) {
    return `${hrs}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

/**
 * Estimate byte size of 128 kbps MP3 stream (16,000 bytes per second)
 */
function estimateAudioByteSize(seconds?: number | null): number {
  const duration = seconds && seconds > 0 ? seconds : 2700;
  return Math.round(duration * 16000);
}

/**
 * Generates standards-compliant RSS 2.0 XML with iTunes & Content namespaces
 */
export async function generatePodcastRssFeed(baseUrl?: string): Promise<string> {
  const [church, sermons] = await Promise.all([
    getChurchProfile(),
    getPodcastSermons(100),
  ]);

  const origin = (
    baseUrl ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://newrevelation.org"
  ).replace(/\/$/, "");

  const feedUrl = `${origin}/api/podcast.xml`;
  const channelLink = `${origin}/sermons`;
  const channelTitle = `${church.name} Podcast`;
  const channelDescription =
    church.description ||
    `Weekly life-transforming sermons, biblical expositions, and faith teachings from ${church.name}.`;
  const channelAuthor = church.name;
  const channelEmail = church.email || "podcast@newrevelation.org";
  const channelImage =
    church.logoUrl && church.logoUrl.startsWith("http")
      ? church.logoUrl
      : `${origin}/images/podcast-cover.jpg`;
  const copyrightYear = new Date().getFullYear();
  const buildDate = new Date().toUTCString();

  const xmlItems = sermons
    .map((sermon: SermonItem) => {
      const sermonUrl = `${origin}/sermons/${sermon.slug}`;
      const audioUrl = sermon.audioUrl || `${origin}/audio/${sermon.slug}.mp3`;
      const byteSize = estimateAudioByteSize(sermon.durationSeconds);
      const formattedDuration = formatDurationToRss(sermon.durationSeconds);
      const pubDate = new Date(sermon.publishedAt).toUTCString();
      const itemThumbnail =
        sermon.thumbnailUrl && sermon.thumbnailUrl.startsWith("http")
          ? sermon.thumbnailUrl
          : channelImage;

      const fullDescription = [
        sermon.description,
        sermon.scripture ? `Scripture Anchor: ${sermon.scripture}` : null,
        sermon.seriesName ? `Series: ${sermon.seriesName}` : null,
        sermon.topic ? `Topic: ${sermon.topic}` : null,
        `Speaker: ${sermon.preacher}`,
        `Recorded at ${church.name}. Visit ${sermonUrl} for study notes, video replay, and discussion questions.`,
      ]
        .filter(Boolean)
        .join("\n\n");

      return `    <item>
      <title><![CDATA[${sermon.title}]]></title>
      <itunes:title><![CDATA[${sermon.title}]]></itunes:title>
      <itunes:episodeType>full</itunes:episodeType>
      <itunes:author><![CDATA[${sermon.preacher}]]></itunes:author>
      <itunes:summary><![CDATA[${sermon.description || sermon.title}]]></itunes:summary>
      <description><![CDATA[${fullDescription}]]></description>
      <content:encoded><![CDATA[<p>${escapeXml(sermon.description || sermon.title)}</p>${
        sermon.scripture
          ? `<p><strong>Scripture:</strong> ${escapeXml(sermon.scripture)}</p>`
          : ""
      }${
        sermon.seriesName
          ? `<p><strong>Series:</strong> ${escapeXml(sermon.seriesName)}</p>`
          : ""
      }<p><a href="${sermonUrl}">Access Complete Study Notes &amp; Video</a></p>]]></content:encoded>
      <link>${sermonUrl}</link>
      <guid isPermaLink="false">${sermon.id || sermon.slug}</guid>
      <pubDate>${pubDate}</pubDate>
      <enclosure url="${escapeXml(audioUrl)}" length="${byteSize}" type="audio/mpeg" />
      <itunes:duration>${formattedDuration}</itunes:duration>
      <itunes:explicit>false</itunes:explicit>
      <itunes:image href="${escapeXml(itemThumbnail)}" />
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[${channelTitle}]]></title>
    <link>${channelLink}</link>
    <language>en-us</language>
    <copyright><![CDATA[© ${copyrightYear} ${church.name}. All rights reserved.]]></copyright>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    <itunes:subtitle><![CDATA[${church.motto}]]></itunes:subtitle>
    <itunes:author><![CDATA[${channelAuthor}]]></itunes:author>
    <itunes:summary><![CDATA[${channelDescription}]]></itunes:summary>
    <description><![CDATA[${channelDescription}]]></description>
    <itunes:owner>
      <itunes:name><![CDATA[${church.name}]]></itunes:name>
      <itunes:email><![CDATA[${channelEmail}]]></itunes:email>
    </itunes:owner>
    <itunes:image href="${escapeXml(channelImage)}" />
    <itunes:category text="Religion &amp; Spirituality">
      <itunes:category text="Christianity" />
    </itunes:category>
    <itunes:explicit>false</itunes:explicit>
    <itunes:type>episodic</itunes:type>
    <lastBuildDate>${buildDate}</lastBuildDate>
${xmlItems}
  </channel>
</rss>`;
}
