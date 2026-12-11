import * as React from "react";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { ServiceCountdown } from "@/modules/core/components/ServiceCountdown";
import { PastorWelcome } from "@/modules/core/components/PastorWelcome";
import { FeaturedSermon } from "@/modules/sermons/components/FeaturedSermon";
import { CommunityStories } from "@/modules/core/components/CommunityStories";
import {
  Compass,
  PlayCircle,
  Heart,
  Sparkles,
  Users,
  ShieldCheck,
  BookOpen,
  ArrowRight,
} from "lucide-react";

export default async function HomePage() {
  const churchConfig = await getChurchProfile();

  return (
    <div className="relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-radial from-gold/15 via-gold/5 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute top-[700px] -right-40 w-[600px] h-[600px] bg-gradient-radial from-amber-600/10 via-transparent to-transparent blur-3xl" />

      {/* ------------------------------------------------------------- */}
      {/* 1. CINEMATIC HERO SECTION                                      */}
      {/* ------------------------------------------------------------- */}
      <section className="relative pt-20 pb-20 md:pt-32 md:pb-28 border-b border-white/5">
        <Container className="text-center space-y-8">
          {/* Welcome Tag */}
          <div className="flex justify-center">
            <Badge variant="gold" className="px-4 py-1.5 text-xs tracking-widest gap-2">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Welcome to {churchConfig.name}</span>
            </Badge>
          </div>

          {/* Cinematic Editorial Headline */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              A Sanctuary of <span className="text-gold-gradient">Grace, Faith</span> & Spiritual Renewal
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
              {churchConfig.motto || "Experience dynamic worship, authentic biblical teaching, and a welcoming community dedicated to walking together in Christ."}
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/visit" className="w-full sm:w-auto">
              <Button variant="gold" size="lg" className="w-full sm:w-auto gap-2">
                <Compass className="h-5 w-5 fill-black" />
                Plan Your Visit
              </Button>
            </Link>
            <Link href="/sermons" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto gap-2">
                <PlayCircle className="h-5 w-5 text-gold" />
                Watch Sermons
              </Button>
            </Link>
            <Link href="/give" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                <Heart className="h-5 w-5 text-gold" />
                Give Online
              </Button>
            </Link>
          </div>

          {/* Live Dynamic Countdown Ribbon */}
          <div className="pt-8 max-w-4xl mx-auto">
            <ServiceCountdown serviceTimes={churchConfig.serviceTimes} />
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 2. SENIOR PASTOR WELCOME ADDRESS                              */}
      {/* ------------------------------------------------------------- */}
      <PastorWelcome churchName={churchConfig.name} />

      {/* ------------------------------------------------------------- */}
      {/* 3. FEATURED SERMON HIGHLIGHT & QUICK PLAY MODAL               */}
      {/* ------------------------------------------------------------- */}
      <FeaturedSermon />

      {/* ------------------------------------------------------------- */}
      {/* 4. THREE PILLARS                                              */}
      {/* ------------------------------------------------------------- */}
      <section className="py-24 border-b border-white/5 bg-[#07080C]/50">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <Badge variant="neutral">Our Foundation</Badge>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Rooted in Truth, Thriving in Community
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Whether you are exploring Christianity for the first time or looking for a spiritual family to deepen your faith, you belong here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <Card hoverEffect variant="glass">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-gold/10 text-gold border border-gold/20 flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6" />
                </div>
                <CardTitle>Biblical Preaching</CardTitle>
                <CardDescription>
                  Grounded firmly in the Word of God with practical teachings that equip you for everyday life and spiritual victory.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/sermons" className="text-xs font-semibold text-gold hover:underline flex items-center gap-1.5">
                  Browse sermon library <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>

            {/* Pillar 2 */}
            <Card hoverEffect variant="glass">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-gold/10 text-gold border border-gold/20 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6" />
                </div>
                <CardTitle>Authentic Fellowship</CardTitle>
                <CardDescription>
                  Meaningful relationships through life groups, youth networks, couples fellowship, and volunteer departments.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/ministries" className="text-xs font-semibold text-gold hover:underline flex items-center gap-1.5">
                  Explore departments <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>

            {/* Pillar 3 */}
            <Card hoverEffect variant="glass">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-gold/10 text-gold border border-gold/20 flex items-center justify-center mb-4">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <CardTitle>Care & Prayer Ministry</CardTitle>
                <CardDescription>
                  Dedicated pastoral care and intercessory teams ready to stand with you and your family through every season.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/portal/prayer" className="text-xs font-semibold text-gold hover:underline flex items-center gap-1.5">
                  Submit a prayer request <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 5. LIVING TESTIMONIES & COMMUNITY STORIES                     */}
      {/* ------------------------------------------------------------- */}
      <CommunityStories />

      {/* ------------------------------------------------------------- */}
      {/* 6. PLAN A VISIT INVITATION BANNER                             */}
      {/* ------------------------------------------------------------- */}
      <section className="py-24 relative">
        <Container>
          <div className="relative rounded-3xl overflow-hidden border border-gold/30 bg-gradient-to-br from-[#12141D] via-[#161926] to-[#0D0F17] p-8 sm:p-14 text-center sm:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-gold-sm">
            <div className="space-y-4 max-w-xl">
              <Badge variant="gold">First Time Visiting?</Badge>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                We Can’t Wait to Welcome You This Weekend
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Let us know you’re coming! Our hospitality team will reserve parking, meet you at the doors, and help check in your children for Sunday School.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full sm:w-auto">
              <Link href="/visit" className="w-full sm:w-auto">
                <Button variant="gold" size="lg" className="w-full sm:w-auto gap-2">
                  <Compass className="h-5 w-5 fill-black" />
                  Plan Your Visit
                </Button>
              </Link>
              <Link href="/about" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Our Beliefs
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
