"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { BookOpen, Shield, Flame, Sparkles, Cross, Users } from "lucide-react";

interface BeliefItem {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  scriptures: string[];
}

const beliefs: BeliefItem[] = [
  {
    id: "scripture",
    title: "The Holy Scriptures",
    icon: BookOpen,
    summary:
      "We believe the Bible (both Old and New Testaments) is the inspired, infallible, and authoritative Word of God. It is the supreme rule of faith, truth, and Christian conduct.",
    scriptures: ["2 Timothy 3:16-17", "2 Peter 1:20-21", "Psalm 119:105"],
  },
  {
    id: "godhead",
    title: "The Eternal Godhead",
    icon: Shield,
    summary:
      "We believe in one God, eternally existent in three co-equal persons: Father, Son, and Holy Spirit. Creator of all things, infinite in holiness, power, and wisdom.",
    scriptures: ["Deuteronomy 6:4", "Matthew 28:19", "2 Corinthians 13:14"],
  },
  {
    id: "jesus",
    title: "The Lord Jesus Christ",
    icon: Cross,
    summary:
      "We believe in the deity of Christ, His virgin birth, sinless life, atoning death on the Cross, bodily resurrection, ascension to the right hand of God, and personal return in glory.",
    scriptures: ["John 1:1,14", "1 Corinthians 15:3-4", "Hebrews 4:15", "Acts 1:11"],
  },
  {
    id: "salvation",
    title: "Salvation by Grace",
    icon: Sparkles,
    summary:
      "Salvation is a gift of God received by repentance and faith in Jesus Christ alone, not by works. Through Christ’s shed blood, believers receive forgiveness of sins, eternal life, and adoption as sons and daughters of God.",
    scriptures: ["Ephesians 2:8-9", "Romans 10:9-10", "Titus 3:5"],
  },
  {
    id: "holy-spirit",
    title: "The Holy Spirit & Ministry",
    icon: Flame,
    summary:
      "We believe in the active presence and baptism of the Holy Spirit, who indwells, comforts, guides, and empowers believers with spiritual gifts for victorious living and effective witness.",
    scriptures: ["Acts 1:8", "Acts 2:4", "Galatians 5:22-23", "1 Corinthians 12:4-11"],
  },
  {
    id: "church",
    title: "The Body of Christ & Commission",
    icon: Users,
    summary:
      "The Church is the living body of Christ on earth, called to worship God, nurture one another in love, and fulfill the Great Commission by bringing the gospel to all nations.",
    scriptures: ["Matthew 28:19-20", "Ephesians 4:11-16", "Hebrews 10:24-25"],
  },
];

export function StatementOfFaith() {
  const [selectedId, setSelectedId] = React.useState<string>("scripture");
  const selectedBelief = beliefs.find((b) => b.id === selectedId) || beliefs[0];

  return (
    <div className="space-y-8">
      {/* Pills Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {beliefs.map((b) => {
          const Icon = b.icon;
          const isSelected = selectedId === b.id;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
                isSelected
                  ? "bg-gold text-black border-gold shadow-gold-sm font-bold"
                  : "bg-white/5 border-white/10 text-slate-300 hover:border-white/20 hover:text-white"
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${isSelected ? "text-black" : "text-gold"}`} />
              <span>{b.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Belief Detail Box */}
      <div className="glass-card-gold rounded-3xl p-8 sm:p-12 border border-gold/30 max-w-3xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-gold/15 text-gold border border-gold/30 flex items-center justify-center shrink-0">
            <selectedBelief.icon className="h-6 w-6" />
          </div>
          <div>
            <Badge variant="gold" className="text-[10px]">Core Doctrine</Badge>
            <h3 className="font-serif text-2xl font-bold text-white mt-1">
              {selectedBelief.title}
            </h3>
          </div>
        </div>

        <p className="text-base sm:text-lg text-slate-200 font-light leading-relaxed">
          {selectedBelief.summary}
        </p>

        <div className="pt-4 border-t border-white/10">
          <span className="text-xs uppercase tracking-wider text-slate-400 block mb-2 font-semibold">
            Scriptural Foundations:
          </span>
          <div className="flex flex-wrap gap-2">
            {selectedBelief.scriptures.map((ref, idx) => (
              <span
                key={idx}
                className="text-xs font-mono bg-black/50 border border-gold/20 text-gold px-3 py-1 rounded-lg"
              >
                {ref}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
