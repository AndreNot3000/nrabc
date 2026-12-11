"use client";

import * as React from "react";
import Link from "next/link";
import { SermonNote, SermonBookmark } from "../types/sermon-notes.types";
import {
  saveSermonNoteAction,
  deleteSermonNoteAction,
  toggleSermonBookmarkAction,
} from "../actions/sermon-notes.actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  BookOpen,
  Bookmark,
  Search,
  Plus,
  Trash2,
  Printer,
  Calendar,
  ExternalLink,
  Play,
  Pause,
  Clock,
  Sparkles,
  Tag,
  PenLine,
  X,
  CheckCircle2,
  AlertCircle,
  Save,
  Loader2,
  Volume2,
} from "lucide-react";

interface MemberNotesHubViewProps {
  initialNotes: SermonNote[];
  initialBookmarks: SermonBookmark[];
}

export function MemberNotesHubView({
  initialNotes,
  initialBookmarks,
}: MemberNotesHubViewProps) {
  const [notes, setNotes] = React.useState<SermonNote[]>(initialNotes);
  const [bookmarks, setBookmarks] = React.useState<SermonBookmark[]>(initialBookmarks);
  const [activeTab, setActiveTab] = React.useState<"NOTES" | "BOOKMARKS">("NOTES");
  const [searchQuery, setSearchQuery] = React.useState("");

  // Modal / Drawer state for creating / editing note
  const [editingNote, setEditingNote] = React.useState<SermonNote | null>(null);
  const [isCreatingNew, setIsCreatingNew] = React.useState(false);

  // Form states
  const [formTitle, setFormTitle] = React.useState("");
  const [formSermonTitle, setFormSermonTitle] = React.useState("");
  const [formPreacher, setFormPreacher] = React.useState("");
  const [formScripture, setFormScripture] = React.useState("");
  const [formContent, setFormContent] = React.useState("");
  const [formTags, setFormTags] = React.useState("");

  const [isLoading, setIsLoading] = React.useState(false);
  const [message, setMessage] = React.useState<string | null>(null);
  const [playingAudioUrl, setPlayingAudioUrl] = React.useState<string | null>(null);

  // Filter notes based on search query
  const filteredNotes = notes.filter((n) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      n.title.toLowerCase().includes(q) ||
      n.sermonTitle.toLowerCase().includes(q) ||
      (n.scriptureAnchor && n.scriptureAnchor.toLowerCase().includes(q)) ||
      n.content.toLowerCase().includes(q) ||
      n.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  // Filter bookmarks based on search query
  const filteredBookmarks = bookmarks.filter((b) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      b.sermonTitle.toLowerCase().includes(q) ||
      b.preacher.toLowerCase().includes(q) ||
      (b.seriesName && b.seriesName.toLowerCase().includes(q))
    );
  });

  const handleOpenEdit = (note: SermonNote) => {
    setEditingNote(note);
    setIsCreatingNew(false);
    setFormTitle(note.title);
    setFormSermonTitle(note.sermonTitle);
    setFormPreacher(note.preacher);
    setFormScripture(note.scriptureAnchor || "");
    setFormContent(note.content);
    setFormTags(note.tags.join(", "));
  };

  const handleOpenCreate = () => {
    setEditingNote(null);
    setIsCreatingNew(true);
    setFormTitle("");
    setFormSermonTitle("General Bible Study");
    setFormPreacher("Pastor David Emmanuel");
    setFormScripture("");
    setFormContent("");
    setFormTags("Study, Revelation");
  };

  const handleCloseModal = () => {
    setEditingNote(null);
    setIsCreatingNew(false);
  };

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    const tags = formTags
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const res = await saveSermonNoteAction({
      id: editingNote?.id,
      sermonTitle: formSermonTitle,
      preacher: formPreacher,
      scriptureAnchor: formScripture,
      title: formTitle,
      content: formContent,
      tags,
    });
    setIsLoading(false);

    if (res.success && res.data) {
      const saved = res.data as SermonNote;
      setNotes((prev) => {
        const existingIdx = prev.findIndex((n) => n.id === saved.id);
        if (existingIdx !== -1) {
          const copy = [...prev];
          copy[existingIdx] = saved;
          return copy;
        }
        return [saved, ...prev];
      });

      handleCloseModal();
      setMessage("Study note saved to your spiritual journal.");
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    if (!confirm("Are you sure you want to delete this study note?")) return;
    setIsLoading(true);
    const res = await deleteSermonNoteAction(noteId);
    setIsLoading(false);

    if (res.success) {
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
      setMessage("Note deleted.");
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const handleRemoveBookmark = async (slug: string) => {
    const res = await toggleSermonBookmarkAction(slug);
    if (res.success) {
      setBookmarks((prev) => prev.filter((b) => b.sermonSlug !== slug));
      setMessage("Sermon removed from bookmarks.");
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const toggleAudio = (audioUrl?: string) => {
    if (!audioUrl) return;
    if (playingAudioUrl === audioUrl) {
      setPlayingAudioUrl(null);
    } else {
      setPlayingAudioUrl(audioUrl);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* ------------------------------------------------------------- */}
      {/* 1. HEADER                                                     */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-gold" />
            <h1 className="font-serif text-3xl font-bold text-white tracking-tight">
              Spiritual Notes & Saved Sermons
            </h1>
          </div>
          <p className="text-sm text-slate-300">
            Your personal discipleship archive: review biblical study notes, revelations, and bookmarked sermons.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="text-xs gap-1.5"
            title="Print study notes"
          >
            <Printer className="h-3.5 w-3.5 text-gold" />
            Print Journal
          </Button>

          <Button
            type="button"
            variant="gold"
            size="sm"
            onClick={handleOpenCreate}
            className="text-xs gap-1.5 text-black shadow-gold-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            New Study Note
          </Button>
        </div>
      </div>

      {message && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-xs animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 2. CONTROLS: TABS + SEARCH BAR                                */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        {/* Tabs */}
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setActiveTab("NOTES")}
            className={`px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-1.5 ${
              activeTab === "NOTES"
                ? "bg-gold text-black font-semibold shadow-gold-sm"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <PenLine className="h-3.5 w-3.5" />
            <span>My Study Notes ({notes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("BOOKMARKS")}
            className={`px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-1.5 ${
              activeTab === "BOOKMARKS"
                ? "bg-gold text-black font-semibold shadow-gold-sm"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>Bookmarked Messages ({bookmarks.length})</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes, scriptures, tags..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
          />
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. CONTENT TABS                                               */}
      {/* ------------------------------------------------------------- */}

      {/* TAB A: STUDY NOTES */}
      {activeTab === "NOTES" && (
        <div className="space-y-4">
          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredNotes.map((note) => (
                <Card
                  key={note.id}
                  variant="glass"
                  className="overflow-hidden border border-white/5 hover:border-gold/30 transition-all flex flex-col justify-between group"
                >
                  <CardHeader className="border-b border-white/5 pb-4 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] uppercase text-gold block">
                          {note.sermonTitle}
                        </span>
                        <CardTitle className="text-base text-white font-serif leading-snug">
                          {note.title}
                        </CardTitle>
                      </div>

                      <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(note)}
                          className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                          title="Edit note"
                        >
                          <PenLine className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteNote(note.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors"
                          title="Delete note"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {note.scriptureAnchor && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-300 font-mono">
                        <BookOpen className="h-3 w-3 text-gold" />
                        <span>{note.scriptureAnchor}</span>
                      </div>
                    )}
                  </CardHeader>

                  <CardContent className="pt-4 pb-4 space-y-4 text-xs text-slate-300">
                    <p className="leading-relaxed whitespace-pre-line font-light font-mono line-clamp-6">
                      {note.content}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/5">
                      {note.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] text-slate-400 font-mono"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>

                  <div className="px-6 py-3 bg-white/[0.02] border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                    <span>
                      {new Date(note.updatedAt).toLocaleDateString()} • {note.preacher}
                    </span>

                    {note.sermonSlug && (
                      <Link
                        href={`/sermons/${note.sermonSlug}`}
                        className="text-gold hover:underline inline-flex items-center gap-1 text-[11px]"
                      >
                        <span>Listen Sermon</span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card variant="glass" className="p-12 text-center space-y-3">
              <BookOpen className="h-10 w-10 text-slate-600 mx-auto" />
              <h4 className="font-serif text-base text-white">No Spiritual Notes Found</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                {searchQuery
                  ? "No notes matched your search query. Try another keyword."
                  : "You have not saved any personal sermon notes yet. Click below to start your spiritual journal."}
              </p>
              <Button
                variant="gold"
                size="sm"
                onClick={handleOpenCreate}
                className="text-xs text-black"
              >
                Create First Study Note
              </Button>
            </Card>
          )}
        </div>
      )}

      {/* TAB B: BOOKMARKED SERMONS */}
      {activeTab === "BOOKMARKS" && (
        <div className="space-y-4">
          {filteredBookmarks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredBookmarks.map((bm) => {
                const isPlaying = playingAudioUrl === bm.audioUrl;

                return (
                  <Card
                    key={bm.id}
                    variant="glass"
                    className="overflow-hidden border border-white/5 hover:border-gold/30 transition-all flex flex-col justify-between"
                  >
                    <div className="p-6 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          {bm.seriesName && (
                            <Badge variant="gold" className="text-[10px] uppercase">
                              {bm.seriesName}
                            </Badge>
                          )}
                          <h4 className="font-serif text-lg font-bold text-white leading-snug pt-1">
                            {bm.sermonTitle}
                          </h4>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveBookmark(bm.sermonSlug)}
                          className="p-1.5 text-gold hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors"
                          title="Remove bookmark"
                        >
                          <Bookmark className="h-4 w-4 fill-gold" />
                        </button>
                      </div>

                      <div className="text-xs text-slate-300 space-y-1">
                        <p className="font-medium text-slate-200">
                          Preacher: {bm.preacher}
                        </p>
                        {bm.topic && (
                          <span className="text-[11px] text-slate-400 block font-mono">
                            Topic: {bm.topic}
                          </span>
                        )}
                      </div>

                      {/* Embedded Audio Player */}
                      {bm.audioUrl && (
                        <div className="pt-2">
                          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-xs text-slate-300">
                              <Volume2 className="h-4 w-4 text-gold" />
                              <span className="text-[11px] font-mono">
                                {isPlaying ? "Playing Audio..." : "Stream Audio"}
                              </span>
                            </div>

                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => toggleAudio(bm.audioUrl)}
                              className="text-xs gap-1.5 h-8 px-3"
                            >
                              {isPlaying ? (
                                <>
                                  <Pause className="h-3.5 w-3.5 text-gold" /> Pause
                                </>
                              ) : (
                                <>
                                  <Play className="h-3.5 w-3.5 text-gold fill-gold" /> Play Audio
                                </>
                              )}
                            </Button>
                          </div>

                          {isPlaying && (
                            <div className="pt-2 animate-in fade-in">
                              <audio
                                src={bm.audioUrl}
                                controls
                                autoPlay
                                className="w-full h-8 rounded-lg"
                              />
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="px-6 py-3.5 bg-white/[0.02] border-t border-white/5 flex items-center justify-between text-xs">
                      <span className="text-slate-400 text-[11px]">
                        Saved {new Date(bm.bookmarkedAt).toLocaleDateString()}
                      </span>

                      <Link
                        href={`/sermons/${bm.sermonSlug}`}
                        className="text-gold hover:underline inline-flex items-center gap-1 font-medium text-xs"
                      >
                        <span>Full Sermon Page</span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card variant="glass" className="p-12 text-center space-y-3">
              <Bookmark className="h-10 w-10 text-slate-600 mx-auto" />
              <h4 className="font-serif text-base text-white">No Bookmarked Sermons</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Bookmark messages in the sermon media library to listen to them on the go or revisit teachings.
              </p>
              <Link href="/sermons">
                <Button variant="gold" size="sm" className="text-xs text-black">
                  Browse Sermon Archive
                </Button>
              </Link>
            </Card>
          )}
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 4. NOTE MODAL / EDITOR                                        */}
      {/* ------------------------------------------------------------- */}
      {(editingNote || isCreatingNew) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-2xl rounded-3xl border border-gold/40 bg-[#0C0E17] text-white p-6 sm:p-8 space-y-5 shadow-gold-md animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <PenLine className="h-5 w-5 text-gold" />
                <h3 className="font-serif text-xl font-bold text-white">
                  {editingNote ? "Edit Study Note" : "Create New Study Note"}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Note Title *
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  required
                  placeholder="e.g. Walking in Believer's Dominion and Authority"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">
                    Sermon Title / Teaching
                  </label>
                  <input
                    type="text"
                    value={formSermonTitle}
                    onChange={(e) => setFormSermonTitle(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">
                    Scripture Anchors
                  </label>
                  <input
                    type="text"
                    value={formScripture}
                    onChange={(e) => setFormScripture(e.target.value)}
                    placeholder="e.g. Luke 10:19, Ephesians 6:10"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Notes & Key Revelations *
                </label>
                <textarea
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  required
                  rows={8}
                  placeholder="Record your biblical notes, reflections, and commitments..."
                  className="w-full px-3.5 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50 font-mono leading-relaxed"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  placeholder="e.g. Warfare, Authority, Faith, Prayer"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCloseModal}
                  className="text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="gold"
                  size="sm"
                  disabled={isLoading}
                  className="text-xs gap-1.5 text-black shadow-gold-sm"
                >
                  {isLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      Save Study Note
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
