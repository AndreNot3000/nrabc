export interface SermonNote {
  id: string;
  userId: string;
  sermonId?: string;
  sermonSlug?: string;
  sermonTitle: string;
  preacher: string;
  scriptureAnchor?: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SermonBookmark {
  id: string;
  userId: string;
  sermonId: string;
  sermonTitle: string;
  sermonSlug: string;
  preacher: string;
  seriesName?: string;
  topic?: string;
  audioUrl?: string;
  thumbnailUrl?: string;
  durationSeconds?: number;
  bookmarkedAt: string;
}

export interface SaveSermonNoteInput {
  id?: string;
  sermonId?: string;
  sermonSlug?: string;
  sermonTitle: string;
  preacher: string;
  scriptureAnchor?: string;
  title: string;
  content: string;
  tags?: string[];
}
