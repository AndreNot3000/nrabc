"use client";

import * as React from "react";
import { UserProfile, UpdateProfileInput } from "../types/member.types";
import { updateMemberProfileAction } from "../actions/member.actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Heart,
  Droplets,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  Save,
  Loader2,
} from "lucide-react";

interface ProfileEditFormProps {
  initialProfile: UserProfile;
}

export function ProfileEditForm({ initialProfile }: ProfileEditFormProps) {
  const [profile, setProfile] = React.useState<UserProfile>(initialProfile);

  const [formData, setFormData] = React.useState<UpdateProfileInput>({
    firstName: initialProfile.firstName,
    lastName: initialProfile.lastName,
    phone: initialProfile.phone || "",
    dateOfBirth: initialProfile.dateOfBirth || "",
    anniversaryDate: initialProfile.anniversaryDate || "",
    baptismDate: initialProfile.baptismDate || "",
    address: initialProfile.address || "",
    city: initialProfile.city || "",
    emergencyContactName: initialProfile.emergencyContactName || "",
    emergencyContactPhone: initialProfile.emergencyContactPhone || "",
  });

  const [isLoading, setIsLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<Record<string, string[]>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuccessMessage(null);
    setErrors({});

    const res = await updateMemberProfileAction(formData);
    setIsLoading(false);

    if (!res.success) {
      if (res.errors) {
        setErrors(res.errors);
      } else {
        setErrors({ form: [res.message] });
      }
    } else {
      setSuccessMessage(res.message);
      if (res.data) {
        setProfile(res.data);
      }
      setTimeout(() => setSuccessMessage(null), 5000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Notifications */}
      {successMessage && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-sm animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errors.form && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-rose-400 text-sm animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{errors.form[0]}</span>
        </div>
      )}

      {/* SECTION 1: Personal & Contact Information */}
      <Card variant="glass" className="overflow-hidden">
        <CardHeader className="border-b border-white/5 pb-5">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-gold" />
                <CardTitle className="text-lg">Personal & Contact Information</CardTitle>
              </div>
              <CardDescription className="text-xs">
                Your legal identity and official church directory contact points.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="gold">{profile.role}</Badge>
              <Badge variant="outline" className="border-emerald-500/30 text-emerald-400">
                {profile.membershipStatus}
              </Badge>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Email (Read-only anchor) */}
          <div className="sm:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-slate-400" /> Account Email Address
            </label>
            <input
              type="email"
              value={profile.email}
              disabled
              className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-white/5 text-slate-400 cursor-not-allowed text-sm font-mono"
            />
            <p className="text-[11px] text-slate-400">
              Your email is your authenticated identity anchor. Contact the pastoral secretariat to request changes.
            </p>
          </div>

          {/* First Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              First Name *
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                errors.firstName ? "border-rose-500/50" : "border-white/10"
              } text-white text-sm focus:outline-none focus:border-gold/50 transition-colors`}
            />
            {errors.firstName && (
              <p className="text-xs text-rose-400">{errors.firstName[0]}</p>
            )}
          </div>

          {/* Last Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Last Name *
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                errors.lastName ? "border-rose-500/50" : "border-white/10"
              } text-white text-sm focus:outline-none focus:border-gold/50 transition-colors`}
            />
            {errors.lastName && (
              <p className="text-xs text-rose-400">{errors.lastName[0]}</p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-slate-400" /> Primary Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+234 800 000 0000"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          {/* City / State */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-slate-400" /> City / Region
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g. Lekki, Lagos"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          {/* Street Address */}
          <div className="sm:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Residential Address
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="e.g. Plot 14 Victoria Garden City"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>
        </CardContent>
      </Card>

      {/* SECTION 2: Spiritual Milestones & Anniversaries */}
      <Card variant="glass" className="overflow-hidden">
        <CardHeader className="border-b border-white/5 pb-5">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-gold" />
            <CardTitle className="text-lg">Spiritual Milestones & Celebrations</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Helps pastoral leaders celebrate birthdays, anniversaries, and track biblical ordinances.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Birthday */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gold" /> Date of Birth
            </label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors scheme-dark"
            />
          </div>

          {/* Wedding Anniversary */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Heart className="h-3.5 w-3.5 text-rose-400" /> Wedding Anniversary
            </label>
            <input
              type="date"
              name="anniversaryDate"
              value={formData.anniversaryDate}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors scheme-dark"
            />
          </div>

          {/* Water Baptism Date */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Droplets className="h-3.5 w-3.5 text-sky-400" /> Water Baptism Date
            </label>
            <input
              type="date"
              name="baptismDate"
              value={formData.baptismDate}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors scheme-dark"
            />
          </div>
        </CardContent>
      </Card>

      {/* SECTION 3: Pastoral Emergency Care Contact */}
      <Card variant="glass" className="overflow-hidden">
        <CardHeader className="border-b border-white/5 pb-5">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-gold" />
            <CardTitle className="text-lg">Pastoral Emergency Care Contact</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Designate a trusted contact for emergencies during worship services or church retreats.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Emergency Contact Full Name
            </label>
            <input
              type="text"
              name="emergencyContactName"
              value={formData.emergencyContactName}
              onChange={handleChange}
              placeholder="e.g. Sister Sarah Doe"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Emergency Contact Phone
            </label>
            <input
              type="tel"
              name="emergencyContactPhone"
              value={formData.emergencyContactPhone}
              onChange={handleChange}
              placeholder="+234 800 000 0000"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>
        </CardContent>
      </Card>

      {/* SUBMIT BUTTON */}
      <div className="flex items-center justify-end gap-4 pt-2">
        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={isLoading}
          className="gap-2 shadow-gold-sm"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-black" />
              Saving Profile Changes...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 text-black" />
              Save Profile Changes
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
