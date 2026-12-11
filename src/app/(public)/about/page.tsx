import * as React from "react";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import Link from "next/link";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { StatementOfFaith } from "@/modules/core/components/StatementOfFaith";
import { LeadershipTeam } from "@/modules/core/components/LeadershipTeam";
import { ChurchStory } from "@/modules/core/components/ChurchStory";
import { Compass, Heart, ArrowRight, Sparkles, BookOpen, Users } from "lucide-react";

export const metadata = {
  title: "About Our Church & Statement of Faith | Vision, Leadership & Beliefs",
  description:
    "Learn about our mission, core biblical beliefs, pastoral leadership team, and the heart behind New Revelation Assembly.",
};

export default async function AboutPage() {
  const churchConfig = await getChurchProfile();

  return (
    <div className="py-20 md:py-28 space-y-28">
      {/* ------------------------------------------------------------- */}
      {/* 1. HERO SECTION                                               */}
      {/* ------------------------------------------------------------- */}
      <Container className="space-y-8 text-center">
        <div className="space-y-4 max-w-3xl mx-auto">
          <Badge variant="gold" className="gap-2">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            About {churchConfig.name}
          </Badge>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight leading-tight">
            Rooted in <span className="text-gold-gradient">Grace</span>, Built on <span className="text-gold-gradient">Truth</span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            {churchConfig.description}
          </p>
        </div>

        {/* Vision & Mission Double Feature */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 text-left">
          <Card variant="glass-gold" className="p-8 space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-gold/15 text-gold border border-gold/30 flex items-center justify-center">
              <Compass className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-wider text-gold font-bold">Our Ultimate Vision</span>
              <h3 className="font-serif text-2xl font-bold text-white">
                Transforming Lives, Impacting Nations
              </h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              To raise a generation of grounded, spirit-empowered believers who know their divine identity in Christ, live holy and purposeful lives, and lead positive change across their families, workplaces, and cities.
            </p>
          </Card>

          <Card variant="glass-gold" className="p-8 space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-gold/15 text-gold border border-gold/30 flex items-center justify-center">
              <Heart className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-wider text-gold font-bold">Our Everyday Mission</span>
              <h3 className="font-serif text-2xl font-bold text-white">
                Proclaiming Christ, Cultivating Family
              </h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              To preach the uncompromised Word of God, foster a culture of vibrant worship and fervent prayer, create safe spaces for deep discipleship, and serve the vulnerable with unconditional, hands-on generosity.
            </p>
          </Card>
        </div>
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 2. CORE VALUES & HISTORICAL MILESTONES                        */}
      {/* ------------------------------------------------------------- */}
      <Container>
        <ChurchStory churchName={churchConfig.name} />
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 3. STATEMENT OF FAITH & BIBLICAL DOCTRINES                    */}
      {/* ------------------------------------------------------------- */}
      <section className="border-y border-white/5 bg-[#07080C]/60 py-24">
        <Container className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="gold" className="gap-1.5">
              <BookOpen className="h-3 w-3 text-gold" />
              Doctrinal Convictions
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              What We Believe
            </h2>
            <p className="text-slate-400 text-sm">
              Orthodox, historical Christian truths that anchor everything we teach and practice.
            </p>
          </div>

          <StatementOfFaith />
        </Container>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 4. PASTORAL LEADERSHIP TEAM                                   */}
      {/* ------------------------------------------------------------- */}
      <Container className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="gold" className="gap-1.5">
            <Users className="h-3 w-3 text-gold" />
            Our Shepherds & Ministers
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Meet the Pastoral Leadership Team
          </h2>
          <p className="text-slate-400 text-sm">
            Men and women called to serve with humility, prayer, and excellence.
          </p>
        </div>

        <LeadershipTeam />
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 5. CALL TO ACTION: VISIT US THIS WEEKEND                      */}
      {/* ------------------------------------------------------------- */}
      <Container>
        <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-[#12141F] via-[#161928] to-[#0D0F17] p-8 sm:p-14 text-center space-y-6 shadow-gold-sm">
          <Badge variant="gold">You Are Expected</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white max-w-xl mx-auto leading-tight">
            Experience the Love and Presence of God with Us This Sunday
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto font-light leading-relaxed">
            We would love to welcome you personally. Let our hospitality team reserve parking and save seats for you and your family.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/visit">
              <Button variant="gold" size="lg" className="gap-2">
                <Compass className="h-4 w-4 fill-black" />
                Plan Your Visit This Sunday
              </Button>
            </Link>
            <Link href="/sermons">
              <Button variant="secondary" size="lg">
                Listen to Recent Sermons
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
