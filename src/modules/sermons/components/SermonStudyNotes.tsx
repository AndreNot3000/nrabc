"use client";

import * as React from "react";
import { SermonItem } from "../services/sermon.service";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import { BookOpen, Download, CheckCircle2, FileText, Lightbulb } from "lucide-react";

interface SermonStudyNotesProps {
  sermon: SermonItem;
}

export function SermonStudyNotes({ sermon }: SermonStudyNotesProps) {
  return (
    <div className="space-y-8">
      {/* 1. Scripture Anchor Box */}
      {sermon.scripture && (
        <Card variant="glass-gold" className="p-6 sm:p-8 space-y-4 border border-gold/30">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-gold">
              <BookOpen className="h-5 w-5" />
              <span className="font-serif font-bold text-base text-white">
                Primary Scripture Text
              </span>
            </div>
            <span className="text-xs font-mono bg-black/60 px-3 py-1 rounded-lg border border-gold/20 text-gold">
              {sermon.scripture}
            </span>
          </div>

          <div className="text-sm sm:text-base text-slate-200 font-serif italic leading-relaxed pl-4 border-l-2 border-gold/50">
            "What then shall we say to these things? If God is for us, who can be against us? He who did not spare His own Son, but delivered Him up for us all, how shall He not with Him also freely give us all things?"
          </div>
          <p className="text-[11px] text-slate-400">
            Read in church context during Sunday worship.
          </p>
        </Card>
      )}

      {/* 2. Key Message Takeaways */}
      <Card variant="glass" className="p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-gold" />
            <h3 className="font-serif text-lg font-bold text-white">
              Message Notes & Key Takeaways
            </h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="text-xs gap-1.5"
          >
            <Download className="h-3.5 w-3.5" />
            Print / Save Notes (PDF)
          </Button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-slate-300">
          <div className="flex items-start gap-3">
            <div className="h-6 w-6 rounded-full bg-gold/15 text-gold font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs">
              1
            </div>
            <div>
              <strong className="text-white block font-serif text-sm">
                Covenant Identity Precedes Kingdom Authority
              </strong>
              <p className="text-slate-400 mt-1 leading-relaxed">
                You cannot exercise authority over what you fear. Authority begins when you accept that your standing with God is secured by Christ's finished work, not by human performance.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="h-6 w-6 rounded-full bg-gold/15 text-gold font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs">
              2
            </div>
            <div>
              <strong className="text-white block font-serif text-sm">
                Faith is not Passive Hope, It is Active Obedience
              </strong>
              <p className="text-slate-400 mt-1 leading-relaxed">
                Biblical faith takes God at His word and steps out. Even when the natural realm contradicts the promise, hold fast to your confession of faith without wavering.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="h-6 w-6 rounded-full bg-gold/15 text-gold font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs">
              3
            </div>
            <div>
              <strong className="text-white block font-serif text-sm">
                The Holy Spirit is Your Strategic Counselor
              </strong>
              <p className="text-slate-400 mt-1 leading-relaxed">
                Never face major life transitions alone. Consult the Holy Spirit daily in private prayer. He reveals things to come and illuminates your path.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
