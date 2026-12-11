"use client";

import * as React from "react";
import Link from "next/link";
import { SermonNote } from "../types/sermon-notes.types";
import { saveSermonNoteAction } from "../actions/sermon-notes.actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  BookOpen,
  Save,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Sparkles,
  Loader2,
  Tag,
  PenLine,
} from "lucide-react";

interface SermonInlineNotesEditorProps {
  sermonId: string;
  sermonSlug: string;
  sermonTitle: string;
  preacher: string;
  scriptureAnchor?: string;
  initialNote?: SermonNote | null;
}

export function SermonInlineNotesEditor({
  sermonId,
  sermonSlug,
  sermonTitle,
  preacher,
  scriptureAnchor = "",
  initialNote = null,
}: SermonInlineNotesEditorProps) {
  const [noteId, setNoteId] = React.useState<string | undefined>(initialNote?.id);
  const [title, setTitle] = React.useState(initialNote?.title || `Notes: ${sermonTitle}`);
  const [scripture, setScripture] = React.useState(
    initialNote?.scriptureAnchor || scriptureAnchor || ""
  );
  const [content, setContent] = React.useState(initialNote?.content || "");
  const [tagsInput, setTagsInput] = React.useState(
    initialNote?.tags?.join(", ") || "Sermon Study, Faith"
  );

  const [isLoading, setIsLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const res = await saveSermonNoteAction({
      id: noteId,
      sermonId,
      sermonSlug,
      sermonTitle,
      preacher,
      scriptureAnchor: scripture,
      title,
      content,
      tags,
    });
    setIsLoading(false);

    if (res.success && res.data) {
      const saved = res.data as SermonNote;
      setNoteId(saved.id);
      setSuccessMessage("Study note saved to your private journal.");
      setTimeout(() => setSuccessMessage(null), 4000);
    } else {
      setErrorMessage(res.message);
    }
  };

  return (
    <Card variant="glass" className="overflow-hidden border border-gold/30 space-y-4">
      <CardHeader className="border-b border-white/5 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <PenLine className="h-4 w-4 text-gold" />
              <CardTitle className="text-lg">My Private Sermon Study Notes</CardTitle>
            </div>
            <CardDescription className="text-xs">
              Jot down revelations, scriptures, and personal action steps while watching or listening.
            </CardDescription>
          </div>

          <Link
            href="/portal/notes"
            className="text-xs text-gold hover:underline inline-flex items-center gap-1 self-start sm:self-auto font-medium"
          >
            <span>View All Notes in Sanctuary</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-1">
        {successMessage && (
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2.5 text-emerald-400 text-xs animate-in fade-in">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-2.5 text-rose-400 text-xs animate-in fade-in">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                Note Heading *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                Scripture Anchors (Optional)
              </label>
              <input
                type="text"
                value={scripture}
                onChange={(e) => setScripture(e.target.value)}
                placeholder="e.g. Luke 10:19, Ephesians 6:10"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
              Study Notes & Revelations *
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows={6}
              placeholder="Record the key biblical points, Greek/Hebrew word meanings, personal promptings of the Holy Spirit, or life applications..."
              className="w-full px-3.5 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50 resize-y leading-relaxed font-light font-mono"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Tag className="h-3 w-3 text-gold" />
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Comma separated tags e.g. Faith, Healing"
                className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-[11px] focus:outline-none focus:border-gold/50 w-64"
              />
            </div>

            <Button
              type="submit"
              variant="gold"
              size="sm"
              disabled={isLoading}
              className="text-xs gap-1.5 text-black shadow-gold-sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Saving Note...
                </>
              ) : (
                <>
                  <Save className="h-3.5 w-3.5" />
                  Save to Spiritual Journal
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
