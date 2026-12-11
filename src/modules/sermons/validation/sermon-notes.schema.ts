import { z } from "zod";

export const saveSermonNoteSchema = z.object({
  id: z.string().optional(),
  sermonId: z.string().optional(),
  sermonSlug: z.string().optional(),
  sermonTitle: z.string().min(2, "Sermon title is required."),
  preacher: z.string().min(2, "Preacher name is required."),
  scriptureAnchor: z.string().optional(),
  title: z.string().min(2, "Please enter a note title."),
  content: z.string().min(5, "Note content must be at least 5 characters."),
  tags: z.array(z.string()).optional().default([]),
});

export type SaveSermonNoteSchemaType = z.infer<typeof saveSermonNoteSchema>;

export const toggleBookmarkSchema = z.object({
  sermonSlug: z.string().min(1, "Sermon slug is required."),
});

export type ToggleBookmarkSchemaType = z.infer<typeof toggleBookmarkSchema>;
