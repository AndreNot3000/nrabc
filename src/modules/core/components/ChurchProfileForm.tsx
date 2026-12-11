"use client";

import * as React from "react";
import { ChurchConfig } from "../services/church-profile.service";
import { ServiceTimeItem } from "../validation/church-profile.schema";
import { updateChurchProfileAction } from "../actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import {
  Building2,
  Clock,
  Phone,
  Globe,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  AlertCircle,
  Eye,
  MapPin,
  Mail,
} from "lucide-react";

interface ChurchProfileFormProps {
  initialConfig: ChurchConfig;
}

export function ChurchProfileForm({ initialConfig }: ChurchProfileFormProps) {
  const [activeTab, setActiveTab] = React.useState<"identity" | "contact" | "schedule" | "social">("identity");

  // Form State
  const [name, setName] = React.useState(initialConfig.name);
  const [motto, setMotto] = React.useState(initialConfig.motto || "");
  const [description, setDescription] = React.useState(initialConfig.description || "");
  const [logoUrl, setLogoUrl] = React.useState(initialConfig.logoUrl || "");
  const [heroVideoUrl, setHeroVideoUrl] = React.useState(initialConfig.heroVideoUrl || "");

  const [phone, setPhone] = React.useState(initialConfig.phone || "");
  const [email, setEmail] = React.useState(initialConfig.email || "");
  const [address, setAddress] = React.useState(initialConfig.address || "");
  const [city, setCity] = React.useState(initialConfig.city || "Lagos");
  const [country, setCountry] = React.useState(initialConfig.country || "Nigeria");

  const [serviceTimes, setServiceTimes] = React.useState<ServiceTimeItem[]>(
    initialConfig.serviceTimes.length > 0
      ? initialConfig.serviceTimes
      : [
          {
            id: "st-1",
            day: "Sunday",
            time: "9:00 AM",
            title: "First Worship Service",
          },
        ]
  );

  const [youtubeUrl, setYoutubeUrl] = React.useState(initialConfig.youtubeUrl || "");
  const [facebookUrl, setFacebookUrl] = React.useState(initialConfig.facebookUrl || "");
  const [instagramUrl, setInstagramUrl] = React.useState(initialConfig.instagramUrl || "");

  // UI status
  const [isSaving, setIsSaving] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Schedule management handlers
  const handleAddServiceTime = () => {
    const newId = `st-${Date.now()}`;
    setServiceTimes([
      ...serviceTimes,
      {
        id: newId,
        day: "Sunday",
        time: "11:30 AM",
        title: "Celebration Service",
        description: "",
      },
    ]);
  };

  const handleUpdateServiceTime = (
    index: number,
    field: keyof ServiceTimeItem,
    value: string
  ) => {
    const updated = [...serviceTimes];
    updated[index] = { ...updated[index], [field]: value };
    setServiceTimes(updated);
  };

  const handleRemoveServiceTime = (index: number) => {
    setServiceTimes(serviceTimes.filter((_, i) => i !== index));
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setFeedback(null);

    const result = await updateChurchProfileAction({
      name,
      motto,
      description,
      logoUrl,
      heroVideoUrl,
      phone,
      email,
      address,
      city,
      country,
      serviceTimes,
      youtubeUrl,
      facebookUrl,
      instagramUrl,
    });

    setIsSaving(false);

    if (result.success) {
      setFeedback({ type: "success", message: result.message });
      setTimeout(() => setFeedback(null), 5000);
    } else {
      setFeedback({ type: "error", message: result.message });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left 2 Cols: The Main Form */}
      <div className="lg:col-span-2 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex border-b border-white/10 gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveTab("identity")}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all ${
              activeTab === "identity"
                ? "bg-gold/15 text-gold border-b-2 border-gold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Building2 className="h-4 w-4" />
            Identity & Branding
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("contact")}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all ${
              activeTab === "contact"
                ? "bg-gold/15 text-gold border-b-2 border-gold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Phone className="h-4 w-4" />
            Contact & Address
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("schedule")}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all ${
              activeTab === "schedule"
                ? "bg-gold/15 text-gold border-b-2 border-gold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Clock className="h-4 w-4" />
            Service Schedule ({serviceTimes.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("social")}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all ${
              activeTab === "social"
                ? "bg-gold/15 text-gold border-b-2 border-gold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Globe className="h-4 w-4" />
            Broadcast & Social
          </button>
        </div>

        {/* Feedback message banner */}
        {feedback && (
          <div
            className={`p-4 rounded-xl flex items-center gap-3 text-sm ${
              feedback.type === "success"
                ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300"
                : "bg-red-500/10 border border-red-500/30 text-red-300"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card variant="glass">
            <CardContent className="p-6 space-y-6">
              {/* TAB 1: IDENTITY */}
              {activeTab === "identity" && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                      Church Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. New Revelation Assembly"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                      Church Motto / Tagline
                    </label>
                    <input
                      type="text"
                      value={motto}
                      onChange={(e) => setMotto(e.target.value)}
                      placeholder="e.g. A Place of Grace, Faith, and Spiritual Awakening"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                      Church Bio / About Description
                    </label>
                    <textarea
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Share the heart, vision, and welcoming message of your congregation..."
                      className="w-full rounded-xl bg-white/5 border border-white/10 p-4 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none leading-relaxed"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                        Logo Image URL (Optional)
                      </label>
                      <input
                        type="url"
                        value={logoUrl}
                        onChange={(e) => setLogoUrl(e.target.value)}
                        placeholder="https://example.com/logo.png"
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                        Hero Video / Background URL
                      </label>
                      <input
                        type="url"
                        value={heroVideoUrl}
                        onChange={(e) => setHeroVideoUrl(e.target.value)}
                        placeholder="https://example.com/worship-bg.mp4"
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: CONTACT & ADDRESS */}
              {activeTab === "contact" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                        Primary Phone Number
                      </label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 (0) 800 000 0000"
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                        General Contact Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="contact@yourchurch.org"
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                      Physical Worship Center Address
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. 15 Grace Cathedral Way, Off Expressway"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                        City / State
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Lagos"
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                        Country
                      </label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="Nigeria"
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: SERVICE SCHEDULE */}
              {activeTab === "schedule" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-white">
                        Weekly Gathering Times
                      </h4>
                      <p className="text-xs text-slate-400">
                        These services appear automatically on the homepage ribbon, visitor guide, and footer.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleAddServiceTime}
                      className="gap-1.5"
                    >
                      <Plus className="h-4 w-4" />
                      Add Service Time
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {serviceTimes.map((service, index) => (
                      <div
                        key={service.id || index}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 relative"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-gold uppercase tracking-wider">
                            Service #{index + 1}
                          </span>
                          {serviceTimes.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveServiceTime(index)}
                              className="text-slate-400 hover:text-red-400 p-1"
                              title="Delete service time"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">
                              Day
                            </label>
                            <input
                              type="text"
                              value={service.day}
                              onChange={(e) =>
                                handleUpdateServiceTime(index, "day", e.target.value)
                              }
                              placeholder="Sunday"
                              className="w-full rounded-lg bg-black/40 border border-white/10 px-3 py-1.5 text-xs text-white focus:border-gold focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">
                              Time Range
                            </label>
                            <input
                              type="text"
                              value={service.time}
                              onChange={(e) =>
                                handleUpdateServiceTime(index, "time", e.target.value)
                              }
                              placeholder="9:00 AM – 10:45 AM"
                              className="w-full rounded-lg bg-black/40 border border-white/10 px-3 py-1.5 text-xs text-white focus:border-gold focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">
                              Service Title
                            </label>
                            <input
                              type="text"
                              value={service.title}
                              onChange={(e) =>
                                handleUpdateServiceTime(index, "title", e.target.value)
                              }
                              placeholder="First Worship Service"
                              className="w-full rounded-lg bg-black/40 border border-white/10 px-3 py-1.5 text-xs text-white focus:border-gold focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">
                            Notes / Focus (Optional)
                          </label>
                          <input
                            type="text"
                            value={service.description || ""}
                            onChange={(e) =>
                              handleUpdateServiceTime(index, "description", e.target.value)
                            }
                            placeholder="e.g. Word, Communion & Family Ministry"
                            className="w-full rounded-lg bg-black/40 border border-white/10 px-3 py-1.5 text-xs text-white focus:border-gold focus:outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: SOCIAL & BROADCAST */}
              {activeTab === "social" && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                      YouTube Channel / Livestream URL
                    </label>
                    <input
                      type="url"
                      value={youtubeUrl}
                      onChange={(e) => setYoutubeUrl(e.target.value)}
                      placeholder="https://youtube.com/@yourchurch"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                      Facebook Page URL
                    </label>
                    <input
                      type="url"
                      value={facebookUrl}
                      onChange={(e) => setFacebookUrl(e.target.value)}
                      placeholder="https://facebook.com/yourchurch"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase font-semibold tracking-wider text-slate-300">
                      Instagram Profile URL
                    </label>
                    <input
                      type="url"
                      value={instagramUrl}
                      onChange={(e) => setInstagramUrl(e.target.value)}
                      placeholder="https://instagram.com/yourchurch"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Form Action Controls */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Changes save directly to the central database and update instantly.
                </span>
                <Button
                  type="submit"
                  variant="gold"
                  isLoading={isSaving}
                  className="gap-2 px-6"
                >
                  <Save className="h-4 w-4 fill-black" />
                  Save Church Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>

      {/* Right 1 Col: Real-time Live Preview Card */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Eye className="h-4 w-4 text-gold" />
          <h3 className="font-serif text-sm font-semibold text-white uppercase tracking-wider">
            Live Preview
          </h3>
        </div>

        {/* Website Header Preview */}
        <Card variant="glass-gold">
          <CardHeader className="pb-3 border-b border-white/5">
            <span className="text-[10px] uppercase tracking-wider text-gold font-bold">
              Header Branding Preview
            </span>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8C6D23] p-[1px]">
                <div className="h-full w-full rounded-[11px] bg-[#090A0F] flex items-center justify-center font-serif text-xs font-bold text-gold">
                  {name ? name.slice(0, 2).toUpperCase() : "NR"}
                </div>
              </div>
              <div>
                <p className="font-serif text-sm font-bold text-white leading-tight">
                  {name || "Your Church Name"}
                </p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest line-clamp-1">
                  {motto || "Church Motto Here"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Schedule Ribbon Preview */}
        <Card variant="glass">
          <CardHeader className="pb-3 border-b border-white/5">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
              Upcoming Services Ribbon
            </span>
          </CardHeader>
          <CardContent className="p-4 space-y-2.5">
            {serviceTimes.slice(0, 3).map((st, i) => (
              <div key={i} className="border-b border-white/5 pb-2 last:border-0 last:pb-0">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">{st.day}</span>
                  <span className="text-gold font-mono">{st.time}</span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-1">{st.title}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Footer Contact Preview */}
        <Card variant="glass">
          <CardHeader className="pb-3 border-b border-white/5">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
              Footer Contact Preview
            </span>
          </CardHeader>
          <CardContent className="p-4 space-y-2 text-xs text-slate-300">
            <div className="flex items-start gap-2">
              <MapPin className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" />
              <span className="line-clamp-2">{address || "Physical Address"}, {city}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-gold shrink-0" />
              <span>{phone || "+234 Phone"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-gold shrink-0" />
              <span>{email || "info@church.org"}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
