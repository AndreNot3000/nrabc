"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/modules/auth/services/session.service";
import {
  saveSermonNote,
  deleteSermonNote,
  toggleSermonBookmark,
} from "../services/sermon-notes.service";
import {
  saveSermonNoteSchema,
  toggleBookmarkSchema,
} from "../validation/sermon-notes.schema";

export interface ActionResult<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

/**
 * Server Action: Save personal sermon study note
 */
export async function saveSermonNoteAction(
  formData: Record<string, any>
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  const validated = saveSermonNoteSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please provide a valid note title and content.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const note = await saveSermonNote(userId, validated.data);
    revalidatePath("/portal");
    revalidatePath("/portal/notes");
    if (validated.data.sermonSlug) {
      revalidatePath(`/sermons/${validated.data.sermonSlug}`);
    }

    return {
      success: true,
      message: "Study note saved to your personal spiritual journal.",
      data: note,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to save sermon note.",
    };
  }
}

/**
 * Server Action: Delete personal sermon note
 */
export async function deleteSermonNoteAction(
  noteId: string
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  try {
    await deleteSermonNote(userId, noteId);
    revalidatePath("/portal");
    revalidatePath("/portal/notes");

    return {
      success: true,
      message: "Note removed from your spiritual journal.",
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to delete note.",
    };
  }
}

/**
 * Server Action: Toggle bookmark for a sermon
 */
export async function toggleSermonBookmarkAction(
  sermonSlug: string
): Promise<ActionResult<{ bookmarked: boolean }>> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  const validated = toggleBookmarkSchema.safeParse({ sermonSlug });
  if (!validated.success) {
    return {
      success: false,
      message: "Invalid sermon slug.",
    };
  }

  try {
    const result = await toggleSermonBookmark(userId, validated.data.sermonSlug);
    revalidatePath("/portal");
    revalidatePath("/portal/notes");
    revalidatePath(`/sermons/${sermonSlug}`);

    return {
      success: true,
      message: result.bookmarked
        ? "Sermon saved to your bookmarks."
        : "Sermon removed from bookmarks.",
      data: { bookmarked: result.bookmarked },
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to toggle bookmark.",
    };
  }
}
