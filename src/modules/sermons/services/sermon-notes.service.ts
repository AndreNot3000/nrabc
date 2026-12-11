import { SermonNote, SermonBookmark, SaveSermonNoteInput } from "../types/sermon-notes.types";
import { getSermonBySlug } from "./sermon.service";

// In-memory fallback repositories
const FALLBACK_NOTES: Map<string, SermonNote[]> = new Map([
  [
    "usr-member-01",
    [
      {
        id: "note-01",
        userId: "usr-member-01",
        sermonId: "sermon-1",
        sermonSlug: "walking-in-divine-dominion",
        sermonTitle: "Walking in Divine Dominion & Unfailing Covenant",
        preacher: "Senior Pastor David Emmanuel",
        scriptureAnchor: "Romans 8:31-39",
        title: "Walking in Believer's Dominion and Authority",
        content: `1. The Believer's Authority is not based on emotional feelings or personal righteousness, but on the finished victory of Jesus Christ at Calvary.
2. We fight FROM victory, not FOR victory. Satan was legally disarmed according to Colossians 2:15.
3. The power of spoken scripture: When Jesus was tempted in Matthew 4, He spoke "It is written". Words of faith activate heavenly angelic ministry.

Personal Action Step:
Establish daily prayer decreeing scriptures over family and business before beginning any workday.`,
        tags: ["Spiritual Warfare", "Authority", "Faith", "Prayer"],
        createdAt: "2026-10-18T11:45:00Z",
        updatedAt: "2026-10-19T08:30:00Z",
      },
      {
        id: "note-02",
        userId: "usr-member-01",
        sermonId: "sermon-2",
        sermonSlug: "power-of-covenant-grace",
        sermonTitle: "The Unfailing Power of Covenant Grace",
        preacher: "Senior Pastor David Emmanuel",
        scriptureAnchor: "Ephesians 2:4-10",
        title: "Principles of Kingdom Covenant Grace",
        content: `Key Insights from Sunday Sermon:
- Grace is not an excuse for passivity; it is God's empowering presence enabling us to overcome defeat.
- We are His workmanship created in Christ Jesus unto good works (Ephesians 2:10).
- Faith takes what grace has provided.

Devotional Application:
Spend time each morning thanking God for His unmerited favor in every decision and conversation.`,
        tags: ["Grace", "Faith", "Righteousness"],
        createdAt: "2026-10-11T12:00:00Z",
        updatedAt: "2026-10-12T15:10:00Z",
      },
    ],
  ],
]);

const FALLBACK_BOOKMARKS: Map<string, SermonBookmark[]> = new Map([
  [
    "usr-member-01",
    [
      {
        id: "bm-01",
        userId: "usr-member-01",
        sermonId: "sermon-1",
        sermonTitle: "Walking in Divine Dominion & Unfailing Covenant",
        sermonSlug: "walking-in-divine-dominion",
        preacher: "Senior Pastor David Emmanuel",
        seriesName: "Kingdom Dominion",
        topic: "Faith & Dominion",
        audioUrl: "https://actions.google.com/sounds/v1/ambient/rain_heavy.ogg",
        thumbnailUrl: "/images/sermons/authority-believer.jpg",
        durationSeconds: 3120,
        bookmarkedAt: "2026-10-19T09:00:00Z",
      },
      {
        id: "bm-02",
        userId: "usr-member-01",
        sermonId: "sermon-2",
        sermonTitle: "The Unfailing Power of Covenant Grace",
        sermonSlug: "power-of-covenant-grace",
        preacher: "Senior Pastor David Emmanuel",
        seriesName: "Grace Unveiled",
        topic: "Grace & Salvation",
        audioUrl: "https://actions.google.com/sounds/v1/ambient/water_stream.ogg",
        thumbnailUrl: "/images/sermons/unshakable-faith.jpg",
        durationSeconds: 2880,
        bookmarkedAt: "2026-10-15T18:20:00Z",
      },
    ],
  ],
]);

/**
 * Returns all spiritual study notes saved by a member
 */
export async function getMemberSermonNotes(userId: string): Promise<SermonNote[]> {
  const notes = FALLBACK_NOTES.get(userId) || FALLBACK_NOTES.get("usr-member-01") || [];
  return [...notes].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

/**
 * Retrieves a specific sermon study note for a given sermon slug
 */
export async function getSermonNoteForSermon(
  userId: string,
  sermonSlug: string
): Promise<SermonNote | null> {
  const notes = await getMemberSermonNotes(userId);
  return notes.find((n) => n.sermonSlug === sermonSlug) || null;
}

/**
 * Creates or updates a private sermon study note
 */
export async function saveSermonNote(
  userId: string,
  input: SaveSermonNoteInput
): Promise<SermonNote> {
  const userNotes = FALLBACK_NOTES.get(userId) || [];
  const now = new Date().toISOString();

  // If updating existing note
  if (input.id) {
    const existingIndex = userNotes.findIndex((n) => n.id === input.id);
    if (existingIndex !== -1) {
      const updated: SermonNote = {
        ...userNotes[existingIndex],
        title: input.title.trim(),
        content: input.content.trim(),
        tags: input.tags || userNotes[existingIndex].tags,
        scriptureAnchor: input.scriptureAnchor?.trim() || userNotes[existingIndex].scriptureAnchor,
        updatedAt: now,
      };
      userNotes[existingIndex] = updated;
      FALLBACK_NOTES.set(userId, userNotes);
      return updated;
    }
  }

  // Check if note for this sermon already exists
  if (input.sermonSlug) {
    const existingForSermon = userNotes.find((n) => n.sermonSlug === input.sermonSlug);
    if (existingForSermon) {
      existingForSermon.title = input.title.trim();
      existingForSermon.content = input.content.trim();
      existingForSermon.tags = input.tags || existingForSermon.tags;
      existingForSermon.scriptureAnchor =
        input.scriptureAnchor?.trim() || existingForSermon.scriptureAnchor;
      existingForSermon.updatedAt = now;
      FALLBACK_NOTES.set(userId, userNotes);
      return existingForSermon;
    }
  }

  // Create new note
  const newNote: SermonNote = {
    id: `note-${Date.now()}`,
    userId,
    sermonId: input.sermonId,
    sermonSlug: input.sermonSlug,
    sermonTitle: input.sermonTitle.trim(),
    preacher: input.preacher.trim(),
    scriptureAnchor: input.scriptureAnchor?.trim() || undefined,
    title: input.title.trim(),
    content: input.content.trim(),
    tags: input.tags && input.tags.length > 0 ? input.tags : ["Sermon Study"],
    createdAt: now,
    updatedAt: now,
  };

  userNotes.unshift(newNote);
  FALLBACK_NOTES.set(userId, userNotes);

  return newNote;
}

/**
 * Deletes a sermon note
 */
export async function deleteSermonNote(
  userId: string,
  noteId: string
): Promise<{ success: boolean }> {
  const userNotes = FALLBACK_NOTES.get(userId) || [];
  const filtered = userNotes.filter((n) => n.id !== noteId);
  FALLBACK_NOTES.set(userId, filtered);
  return { success: true };
}

/**
 * Returns all bookmarked sermons for a member
 */
export async function getMemberBookmarkedSermons(
  userId: string
): Promise<SermonBookmark[]> {
  const bookmarks =
    FALLBACK_BOOKMARKS.get(userId) || FALLBACK_BOOKMARKS.get("usr-member-01") || [];
  return [...bookmarks].sort(
    (a, b) => new Date(b.bookmarkedAt).getTime() - new Date(a.bookmarkedAt).getTime()
  );
}

/**
 * Checks if a specific sermon is bookmarked by user
 */
export async function isSermonBookmarked(
  userId: string,
  sermonSlug: string
): Promise<boolean> {
  const bookmarks = await getMemberBookmarkedSermons(userId);
  return bookmarks.some((b) => b.sermonSlug === sermonSlug);
}

/**
 * Toggles a sermon bookmark on or off
 */
export async function toggleSermonBookmark(
  userId: string,
  sermonSlug: string
): Promise<{ bookmarked: boolean; bookmark?: SermonBookmark }> {
  const userBookmarks = FALLBACK_BOOKMARKS.get(userId) || [];
  const existingIndex = userBookmarks.findIndex((b) => b.sermonSlug === sermonSlug);

  if (existingIndex !== -1) {
    // Remove bookmark
    userBookmarks.splice(existingIndex, 1);
    FALLBACK_BOOKMARKS.set(userId, userBookmarks);
    return { bookmarked: false };
  }

  // Lookup sermon metadata
  const sermon = await getSermonBySlug(sermonSlug);
  const newBookmark: SermonBookmark = {
    id: `bm-${Date.now()}`,
    userId,
    sermonId: sermon?.id || `sermon-${Date.now()}`,
    sermonTitle: sermon?.title || "Spiritual Sermon",
    sermonSlug,
    preacher: sermon?.preacher || "Pastor David Emmanuel",
    seriesName: sermon?.seriesName || undefined,
    topic: sermon?.topic || undefined,
    audioUrl: sermon?.audioUrl || undefined,
    thumbnailUrl: sermon?.thumbnailUrl || undefined,
    durationSeconds: sermon?.durationSeconds || undefined,
    bookmarkedAt: new Date().toISOString(),
  };

  userBookmarks.unshift(newBookmark);
  FALLBACK_BOOKMARKS.set(userId, userBookmarks);

  return { bookmarked: true, bookmark: newBookmark };
}
