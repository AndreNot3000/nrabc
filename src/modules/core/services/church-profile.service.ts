import { prisma } from "@/shared/db/prisma";
import { ChurchProfileInput, ServiceTimeItem } from "../validation/church-profile.schema";

export interface ChurchConfig {
  id?: string;
  name: string;
  motto: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  logoUrl?: string | null;
  heroVideoUrl?: string | null;
  facebookUrl?: string | null;
  youtubeUrl?: string | null;
  instagramUrl?: string | null;
  serviceTimes: ServiceTimeItem[];
  isConfigured?: boolean;
}

export const DEFAULT_CHURCH_CONFIG: ChurchConfig = {
  name: process.env.NEXT_PUBLIC_CHURCH_NAME || "New Revelation Assembly",
  motto:
    process.env.NEXT_PUBLIC_CHURCH_MOTTO ||
    "A Place of Grace, Faith, and Spiritual Awakening",
  description:
    "A Christ-centered spiritual family dedicated to grace, truth, and community transformation. Rooted in faith, growing in love, and reaching the world with the gospel.",
  email: "info@newrevelation.org",
  phone: "+234 (0) 800 000 0000",
  address: "Main Sanctuary Complex, Victoria Island",
  city: "Lagos",
  country: "Nigeria",
  logoUrl: "",
  heroVideoUrl: "",
  facebookUrl: "https://facebook.com",
  youtubeUrl: "https://youtube.com",
  instagramUrl: "https://instagram.com",
  serviceTimes: [
    {
      id: "st-1",
      day: "Sunday",
      time: "9:00 AM – 10:45 AM",
      title: "First Worship & Word Service",
      description: "Dynamic worship, communion, and practical teaching.",
    },
    {
      id: "st-2",
      day: "Sunday",
      time: "11:30 AM – 1:15 PM",
      title: "Second Celebration Service",
      description: "High-energy praise, family ministry, and prophetic prayer.",
    },
    {
      id: "st-3",
      day: "Wednesday",
      time: "6:00 PM – 7:30 PM",
      title: "Midweek Communion Recharge",
      description: "In-depth Bible study and intercession.",
    },
  ],
  isConfigured: false,
};

/**
 * Retrieves church profile from database, or gracefully falls back to default settings
 * if the database has not yet been seeded or configured.
 */
export async function getChurchProfile(): Promise<ChurchConfig> {
  try {
    const profile = await prisma.churchProfile.findFirst();
    if (profile) {
      return {
        id: profile.id,
        name: profile.name || DEFAULT_CHURCH_CONFIG.name,
        motto: profile.motto || DEFAULT_CHURCH_CONFIG.motto,
        description: profile.description || DEFAULT_CHURCH_CONFIG.description,
        email: profile.email || DEFAULT_CHURCH_CONFIG.email,
        phone: profile.phone || DEFAULT_CHURCH_CONFIG.phone,
        address: profile.address || DEFAULT_CHURCH_CONFIG.address,
        city: profile.city || DEFAULT_CHURCH_CONFIG.city,
        country: profile.country || DEFAULT_CHURCH_CONFIG.country,
        logoUrl: profile.logoUrl,
        heroVideoUrl: profile.heroVideoUrl,
        facebookUrl: profile.facebookUrl || DEFAULT_CHURCH_CONFIG.facebookUrl,
        youtubeUrl: profile.youtubeUrl || DEFAULT_CHURCH_CONFIG.youtubeUrl,
        instagramUrl: profile.instagramUrl || DEFAULT_CHURCH_CONFIG.instagramUrl,
        serviceTimes:
          Array.isArray(profile.serviceTimes) && profile.serviceTimes.length > 0
            ? (profile.serviceTimes as unknown as ServiceTimeItem[])
            : DEFAULT_CHURCH_CONFIG.serviceTimes,
        isConfigured: profile.isConfigured,
      };
    }
  } catch (error) {
    console.warn("Database unconfigured; using default fallback church profile.");
  }

  return DEFAULT_CHURCH_CONFIG;
}

/**
 * Updates or creates the church profile configuration in the database.
 */
export async function saveChurchProfile(data: ChurchProfileInput): Promise<ChurchConfig> {
  try {
    const existing = await prisma.churchProfile.findFirst();

    const payload = {
      name: data.name,
      motto: data.motto || null,
      description: data.description || null,
      email: data.email || null,
      phone: data.phone || null,
      address: data.address || null,
      city: data.city || null,
      country: data.country || "Nigeria",
      logoUrl: data.logoUrl || null,
      heroVideoUrl: data.heroVideoUrl || null,
      facebookUrl: data.facebookUrl || null,
      youtubeUrl: data.youtubeUrl || null,
      instagramUrl: data.instagramUrl || null,
      serviceTimes: data.serviceTimes as any,
      isConfigured: true,
    };

    if (existing) {
      const updated = await prisma.churchProfile.update({
        where: { id: existing.id },
        data: payload,
      });
      return {
        ...updated,
        motto: updated.motto || "",
        description: updated.description || "",
        email: updated.email || "",
        phone: updated.phone || "",
        address: updated.address || "",
        city: updated.city || "",
        country: updated.country || "Nigeria",
        serviceTimes: updated.serviceTimes as unknown as ServiceTimeItem[],
      };
    } else {
      const created = await prisma.churchProfile.create({
        data: payload,
      });
      return {
        ...created,
        motto: created.motto || "",
        description: created.description || "",
        email: created.email || "",
        phone: created.phone || "",
        address: created.address || "",
        city: created.city || "",
        country: created.country || "Nigeria",
        serviceTimes: created.serviceTimes as unknown as ServiceTimeItem[],
      };
    }
  } catch (error) {
    console.error("Failed to save church profile:", error);
    throw new Error("Unable to save church profile to database. Please check database connection.");
  }
}
