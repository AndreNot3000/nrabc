import { Metadata } from "next";
import { PrayerHeroSection } from "@/modules/prayer/components/PrayerHeroSection";
import { PrayerSubmissionForm } from "@/modules/prayer/components/PrayerSubmissionForm";
import { PublicPraiseWall } from "@/modules/prayer/components/PublicPraiseWall";
import { getPublicPraiseWallPrayers } from "@/modules/prayer/services/prayer.service";
import { Container } from "@/shared/components/Container";
import { PhoneCall, ShieldCheck, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Confidential Prayer & Public Praise Wall | New Revelation Assembly",
  description:
    "Submit confidential prayer requests to the pastoral team or care intercessors, and celebrate answered breakthroughs on the church-wide Praise Wall.",
};

export const dynamic = "force-dynamic";

export default async function PrayerPage() {
  const publicPrayers = await getPublicPraiseWallPrayers("ALL");

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-100 selection:bg-gold/30 selection:text-white">
      {/* 1. ATMOSPHERIC HERO SECTION */}
      <PrayerHeroSection />

      <Container size="wide" className="py-16 sm:py-24 space-y-24">
        {/* 2. SUBMISSION FORM SECTION */}
        <section id="prayer-form-section" className="scroll-mt-24 max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Spiritual Altar
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Bring Your Request Before the Lord
            </h2>
            <p className="text-sm text-slate-400 max-w-xl mx-auto font-light">
              Your petition will be received by pastors and intercessors who honor your privacy.
            </p>
          </div>

          <PrayerSubmissionForm />

          {/* Emergency Pastoral Crisis Callout */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">
                  Acute Crisis or Immediate Bereavement?
                </h4>
                <p className="text-xs text-slate-400">
                  Our pastoral care duty officers are on standby for emergency hospital visits and bereavement counsel.
                </p>
              </div>
            </div>

            <a
              href="tel:+2348000000000"
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-white hover:border-gold hover:text-gold transition-colors shrink-0 flex items-center gap-1.5"
            >
              <PhoneCall className="h-3.5 w-3.5 text-gold" />
              Call Pastoral Care Line
            </a>
          </div>
        </section>

        {/* 3. PUBLIC PRAISE WALL SECTION */}
        <section>
          <PublicPraiseWall initialPrayers={publicPrayers} />
        </section>
      </Container>
    </div>
  );
}
