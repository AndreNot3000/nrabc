import * as React from "react";
import { getSessionUser } from "@/modules/auth/services/session.service";
import {
  getMemberSermonNotes,
  getMemberBookmarkedSermons,
} from "@/modules/sermons/services/sermon-notes.service";
import { MemberNotesHubView } from "@/modules/sermons/components/MemberNotesHubView";

export const metadata = {
  title: "My Spiritual Notes & Bookmarks | Member Sanctuary",
  description:
    "Review your personal sermon study notes, biblical revelations, and bookmarked messages.",
};

export default async function MemberNotesPage() {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  const [notes, bookmarks] = await Promise.all([
    getMemberSermonNotes(userId),
    getMemberBookmarkedSermons(userId),
  ]);

  return (
    <div className="py-2">
      <MemberNotesHubView
        initialNotes={notes}
        initialBookmarks={bookmarks}
      />
    </div>
  );
}
