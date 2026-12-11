import * as React from "react";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import Link from "next/link";
import { Quote, Sparkles, MessageCircleHeart } from "lucide-react";

export function CommunityStories() {
  const stories = [
    {
      name: "Sister Folashade A.",
      tag: "Answered Prayer & Healing",
      headline: "Restored in Body and Faith",
      testimony:
        "When the doctors delivered a discouraging diagnosis, the pastoral intercessory team stood with me every single week in prayer. Today, I am completely healed and my joy is overflowing!",
    },
    {
      name: "Brother Emeka & Family",
      tag: "Spiritual Home & Community",
      headline: "Found a True Family in Christ",
      testimony:
        "Relocating to a new city was overwhelming until we walked into New Revelation Assembly. From the warm parking greeters to the life groups, our children and marriage found a thriving spiritual family.",
    },
    {
      name: "Deacon Michael O.",
      tag: "Purpose & Discipleship",
      headline: "Empowered to Serve with Purpose",
      testimony:
        "The practical teachings on kingdom principles shifted my mindset in my career and personal life. Serving in the media and outreach department has given me lifelong purpose.",
    },
  ];

  return (
    <section className="py-24 border-b border-white/5 bg-[#07080D]/60 relative">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-16">
          <div className="space-y-2 max-w-xl">
            <Badge variant="gold" className="gap-1.5">
              <Sparkles className="h-3 w-3 text-gold" />
              Living Testimonies
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Real Lives, Real Transformation
            </h2>
            <p className="text-sm text-slate-400">
              The gospel is not just words—it is God's power in action. Read how God is moving in the lives of our church family.
            </p>
          </div>

          <Link href="/portal/prayer">
            <Button variant="secondary" size="sm" className="gap-2">
              <MessageCircleHeart className="h-4 w-4 text-gold" />
              Share Your Testimony
            </Button>
          </Link>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <Card key={i} variant="glass" hoverEffect className="relative flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="gold" className="text-[10px]">
                    {story.tag}
                  </Badge>
                  <Quote className="h-5 w-5 text-gold/30" />
                </div>
                <CardTitle className="text-lg leading-snug">
                  "{story.headline}"
                </CardTitle>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed pt-2">
                  {story.testimony}
                </p>
              </CardHeader>

              <CardContent className="pt-0 border-t border-white/5 mt-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center font-serif text-xs font-bold text-gold">
                    {story.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{story.name}</p>
                    <p className="text-[10px] text-slate-400">Church Member</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
