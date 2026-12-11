import * as React from "react";
import { Badge } from "@/shared/components/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { Flame, Compass, Heart, Users, Globe } from "lucide-react";

interface ChurchStoryProps {
  churchName?: string;
}

export function ChurchStory({ churchName = "New Revelation Assembly" }: ChurchStoryProps) {
  const milestones = [
    {
      year: "2011",
      title: "A Small Seed in a Living Room",
      description:
        "What began as an intimate weekly prayer gathering of 12 believers in a small living room quickly grew as God moved with miracles, genuine repentance, and deep community bonding.",
    },
    {
      year: "2016",
      title: "Establishing the Sanctuary",
      description:
        "By God’s grace and the sacrificial generosity of our members, we moved into our first permanent auditorium, launching life groups, a dedicated youth choir, and regular midweek communion.",
    },
    {
      year: "2021",
      title: "Extending Hope Beyond the Walls",
      description:
        "Launched community outreach initiatives—feeding thousands of vulnerable families, sponsoring local students, and inaugurating our global digital livestream broadcasts.",
    },
    {
      year: "Today & Ahead",
      title: "A Vibrant Multi-Generational Family",
      description:
        "Today, hundreds gather each weekend across multiple services to experience God’s life-changing presence, raise godly families, and bring the gospel of the kingdom to nations.",
    },
  ];

  const values = [
    {
      title: "Uncompromising Biblical Truth",
      desc: "Anchored in the inerrant Scriptures as our absolute authority.",
      icon: Compass,
    },
    {
      title: "Passionate, Spirit-Led Worship",
      desc: "Creating an atmosphere where God’s presence transforms hearts.",
      icon: Flame,
    },
    {
      title: "Relentless Generosity",
      desc: "Honoring God through our giving and serving the poor with love.",
      icon: Heart,
    },
    {
      title: "Family & Next-Gen Focus",
      desc: "Investing deeply in children, marriages, and young leaders.",
      icon: Users,
    },
    {
      title: "Global Kingdom Impact",
      desc: "Reaching our neighborhood and the world with the saving gospel.",
      icon: Globe,
    },
  ];

  return (
    <div className="space-y-20">
      {/* 1. Core Values Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="gold">Guiding Convictions</Badge>
          <h3 className="font-serif text-3xl font-bold text-white">Our Core Pillars</h3>
          <p className="text-sm text-slate-400">
            The non-negotiable spiritual values that define how we love, serve, and lead.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={idx}
                className="glass-card rounded-2xl p-6 text-center space-y-3 border border-white/5 hover:border-gold/30 hover:shadow-gold-sm transition-all"
              >
                <div className="h-10 w-10 rounded-xl bg-gold/10 text-gold border border-gold/20 mx-auto flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-sm font-semibold text-white">{val.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Timeline Milestones */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="gold">The Journey</Badge>
          <h3 className="font-serif text-3xl font-bold text-white">
            The Story of God's Faithfulness
          </h3>
          <p className="text-sm text-slate-400">
            A testament to what God can do with ordinary people who dare to trust Him completely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {milestones.map((m, i) => (
            <Card key={i} variant="glass" className="relative p-6 space-y-3">
              <span className="font-mono text-sm font-bold text-gold bg-gold/10 border border-gold/20 px-2.5 py-0.5 rounded-lg inline-block">
                {m.year}
              </span>
              <h4 className="font-serif text-lg font-bold text-white">{m.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{m.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
