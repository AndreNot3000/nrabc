import { prisma } from "@/shared/db/prisma";
import {
  EventItem,
  EventQueryParams,
  EventCategory,
  EventSpeaker,
  EventDailySchedule,
  EventTicketTier,
} from "../types/event.types";

const FALLBACK_EVENTS: EventItem[] = [
  {
    id: "evt-01",
    title: "Annual Believers Faith Convention 2026",
    slug: "annual-believers-faith-convention-2026",
    theme: "Unshakable Kingdom & Transformed Lives (Hebrews 12:28)",
    description:
      "Four extraordinary days of supernatural encounters, deep biblical revelation, miracle healing services, and prophetic impartation. Gather with thousands of believers from across Nigeria, Africa, and global assemblies.",
    category: "CONFERENCE",
    status: "PUBLISHED",
    startDate: "2026-11-12T17:00:00Z",
    endDate: "2026-11-15T21:00:00Z",
    dateFormatted: "November 12 - 15, 2026",
    timeString: "5:00 PM Daily (Morning Sessions 9:00 AM Fri-Sat)",
    venue: "Main Sanctuary & Faith Dome, NRABC Campus",
    address: "Plot 10 Sanctuary Boulevard, Victoria Island, Lagos",
    bannerUrl: "/images/events/faith-convention.jpg",
    capacity: 1200,
    registeredCount: 984,
    seatsRemaining: 216,
    percentFilled: 82,
    hasChildCare: true,
    speakers: [
      {
        name: "Senior Pastor David Emmanuel",
        title: "Host & Presiding Pastor",
        ministry: "New Revelation Assembly",
        photoUrl: "/images/speakers/pastor-david.jpg",
        bio: "Senior Pastor of New Revelation Assembly with over 25 years of apostolic ministry, teaching the integrity of God's Word with signs and wonders following.",
      },
      {
        name: "Pastor Mrs. Grace Emmanuel",
        title: "Co-Host & Family Minister",
        ministry: "New Revelation Assembly",
        photoUrl: "/images/speakers/pastor-grace.jpg",
        bio: "Dynamic teacher of covenant marriages, Christian parenting, and women of faith leadership.",
      },
      {
        name: "Bishop Kingsley Adeleke",
        title: "Keynote Guest Speaker",
        ministry: "Christ Dominion Assembly, Abuja",
        photoUrl: "/images/speakers/bishop-adeleke.jpg",
        bio: "Renowned revivalist and conference keynote speaker known for profound prophetic insight and demonstrations of the Holy Spirit.",
      },
      {
        name: "Apostle Michael Bamidele",
        title: "Guest Minister",
        ministry: "Kingdom Impact Ministries, London UK",
        photoUrl: "/images/speakers/apostle-michael.jpg",
        bio: "International missionary and biblical scholar equipping believers for marketplace dominion and spiritual warfare.",
      },
    ],
    schedule: [
      {
        day: "Day 1",
        date: "Thursday, Nov 12",
        title: "Opening Impartation & Word Explosion",
        sessions: [
          {
            time: "05:00 PM - 05:45 PM",
            title: "Red Carpet Delegate Welcome & High Praise",
            speaker: "NRABC Mass Choir",
            room: "Main Sanctuary Dome",
          },
          {
            time: "06:00 PM - 08:30 PM",
            title: "Keynote: Receiving the Unshakable Kingdom",
            speaker: "Senior Pastor David Emmanuel",
            room: "Main Sanctuary Dome",
          },
        ],
      },
      {
        day: "Day 2",
        date: "Friday, Nov 13",
        title: "Ministers' Impartation & Miracle Healing Service",
        sessions: [
          {
            time: "09:00 AM - 12:00 PM",
            title: "Pastoral Leadership & Church Growth Roundtable",
            speaker: "Bishop Kingsley Adeleke",
            room: "Faith Dome Banquet Hall",
          },
          {
            time: "05:00 PM - 08:30 PM",
            title: "Miracle, Healing & Holy Ghost Impartation Service",
            speaker: "Apostle Michael Bamidele",
            room: "Main Sanctuary Dome",
          },
        ],
      },
      {
        day: "Day 3",
        date: "Saturday, Nov 14",
        title: "Discipleship Workshops & Youth Encounter",
        sessions: [
          {
            time: "09:30 AM - 01:00 PM",
            title: "Financial Stewardship & Marketplace Kingdom Wealth",
            speaker: "Deacon Angela Martins & Guests",
            room: "Auditorium West Wing",
          },
          {
            time: "04:30 PM - 08:00 PM",
            title: "IGNITE Youth & Young Adult Faith Explosion",
            speaker: "Pastor Emmanuel Okonkwo",
            room: "Amphitheatre",
          },
        ],
      },
      {
        day: "Day 4",
        date: "Sunday, Nov 15",
        title: "Grand Convention Thanksgiving & Apostolic Anointing",
        sessions: [
          {
            time: "08:00 AM - 10:15 AM",
            title: "First Celebration Service & Covenant Communion",
            speaker: "Senior Pastor David Emmanuel",
            room: "Main Sanctuary Dome",
          },
          {
            time: "10:30 AM - 01:00 PM",
            title: "Grand Apostolic Anointing & Prophetic Release for 2027",
            speaker: "Bishop Kingsley Adeleke & All Ministers",
            room: "Main Sanctuary Dome",
          },
        ],
      },
    ],
    tiers: [
      {
        tier: "FREE_DELEGATE",
        name: "General Delegate Pass",
        price: 0,
        currency: "NGN",
        description: "Standard access to all evening sessions, general seating, and digital convention notes.",
        perks: [
          "Admittance to all 4 evening services",
          "Digital QR pass sent to email",
          "Access to convention study notes download",
        ],
        availableSeats: 150,
      },
      {
        tier: "VIP_PARTNER",
        name: "Covenant Partner VIP Pass",
        price: 25000,
        currency: "NGN",
        description: "Reserved front-row seating, physical hardbound study manual, and private VIP luncheon.",
        perks: [
          "Reserved front-row auditorium seating",
          "Hardbound printed convention manual & syllabus",
          "Access to VIP Ministers & Partners Reception",
          "Express entrance fast-track line",
        ],
        availableSeats: 35,
      },
      {
        tier: "MINISTER_PASS",
        name: "Pastoral & Church Leadership Pass",
        price: 10000,
        currency: "NGN",
        description: "Tailored for senior pastors, associate ministers, and church leadership teams.",
        perks: [
          "Exclusive admittance to Friday Morning Ministers Roundtable",
          "Personal impartation prayer line with guest speakers",
          "Leadership resource toolkit (Digital + Audio)",
        ],
        availableSeats: 31,
      },
    ],
  },
  {
    id: "evt-02",
    title: "Kingdom Couples Marriage Enrichment Banquet",
    slug: "kingdom-couples-marriage-retreat-2026",
    theme: "Two Becoming One: Covenant Love That Lasts (Ephesians 5:31)",
    description:
      "A romantic, spirit-empowered evening designed to reignite intimacy, deepen emotional communication, and anchor Christian marriages in divine covenant love.",
    category: "RETREAT",
    status: "PUBLISHED",
    startDate: "2026-12-05T18:00:00Z",
    endDate: "2026-12-05T22:00:00Z",
    dateFormatted: "December 05, 2026",
    timeString: "6:00 PM WAT",
    venue: "Grand Banquet Hall, NRABC Campus",
    address: "Plot 10 Sanctuary Boulevard, Victoria Island, Lagos",
    bannerUrl: "/images/events/couples-dinner.jpg",
    capacity: 250,
    registeredCount: 190,
    seatsRemaining: 60,
    percentFilled: 76,
    hasChildCare: true,
    speakers: [
      {
        name: "Pastor David & Mrs. Grace Emmanuel",
        title: "Marriage Mentors",
        ministry: "New Revelation Assembly",
        bio: "Married for over 24 years, passionately guiding couples to experience heaven on earth in marriage.",
      },
      {
        name: "Rev. Dr. & Mrs. Femi Oladipo",
        title: "Guest Family Counselors",
        ministry: "Family Life Foundation",
        bio: "Certified marital therapists and authors of bestselling Christian relationship guides.",
      },
    ],
    schedule: [
      {
        day: "Evening",
        date: "Saturday, Dec 05",
        title: "The Banquet & Covenant Renewal",
        sessions: [
          {
            time: "06:00 PM - 07:00 PM",
            title: "Red Carpet Photos & Welcome Mocktails",
            speaker: "Couples Fellowship Team",
            room: "Banquet Foyer",
          },
          {
            time: "07:00 PM - 09:30 PM",
            title: "3-Course Gourmet Dinner & Keynote Teaching",
            speaker: "Rev. Dr. & Mrs. Femi Oladipo",
            room: "Grand Banquet Hall",
          },
          {
            time: "09:30 PM - 10:00 PM",
            title: "Marital Vow Renewal & Pastoral Blessing",
            speaker: "Senior Pastor David Emmanuel",
            room: "Grand Banquet Hall",
          },
        ],
      },
    ],
    tiers: [
      {
        tier: "VIP_PARTNER",
        name: "Couple's Table Pass (Per Couple)",
        price: 30000,
        currency: "NGN",
        description: "Full admittance for husband and wife, gourmet 3-course dinner, and marriage renewal gift set.",
        perks: [
          "Reserved 2-person table seating",
          "Full 3-course gourmet dinner & beverages",
          "Couples devotional gift pack",
          "Complimentary Sunday School child care on-site",
        ],
        availableSeats: 60,
      },
    ],
  },
  {
    id: "evt-03",
    title: "Night of Supernatural Praise & Prophetic Cross-Over",
    slug: "night-of-supernatural-praise-2026",
    theme: "The Mystery of High Praises & Crossover Victory (Psalm 149:6)",
    description:
      "Join thousands in an electric all-night vigil of prophetic worship, fervent midnight intercession, and crossing over into the New Year under an open heaven of divine favor.",
    category: "WORSHIP_NIGHT",
    status: "PUBLISHED",
    startDate: "2026-12-31T20:00:00Z",
    endDate: "2027-01-01T04:30:00Z",
    dateFormatted: "December 31, 2026 - January 01, 2027",
    timeString: "8:00 PM Till Dawn",
    venue: "Main Sanctuary & Overflow Amphitheatre, NRABC Campus",
    address: "Plot 10 Sanctuary Boulevard, Victoria Island, Lagos",
    bannerUrl: "/images/events/worship-night.jpg",
    capacity: 2500,
    registeredCount: 1850,
    seatsRemaining: 650,
    percentFilled: 74,
    hasChildCare: false,
    speakers: [
      {
        name: "Senior Pastor David Emmanuel",
        title: "Presiding Pastor",
        ministry: "New Revelation Assembly",
        bio: "Releasing the prophetic mandate and theme for the incoming year.",
      },
      {
        name: "NRABC Mass Choir & Guest Psalmites",
        title: "Worship Leaders",
        ministry: "Worship Arts Department",
        bio: "Leading prophetic, nonstop high praise into the midnight crossover hour.",
      },
    ],
    schedule: [
      {
        day: "Cross-Over Vigil",
        date: "Dec 31 - Jan 01",
        title: "8 Hours of High Praise & Prophetic Declaration",
        sessions: [
          {
            time: "08:00 PM - 11:30 PM",
            title: "Nonstop Praise & Breakthrough Thanksgiving",
            speaker: "NRABC Choir & Guest Psalmites",
            room: "Main Sanctuary Dome",
          },
          {
            time: "11:30 PM - 12:15 AM",
            title: "Prophetic Midnight Transition & Covenant Communion",
            speaker: "Senior Pastor David Emmanuel",
            room: "Main Sanctuary Dome",
          },
          {
            time: "12:15 AM - 04:30 AM",
            title: "Prophetic Decrees & Anointing Service for 2027",
            speaker: "Pastoral Presbytery",
            room: "Main Sanctuary Dome",
          },
        ],
      },
    ],
    tiers: [
      {
        tier: "FREE_DELEGATE",
        name: "General Admission Pass",
        price: 0,
        currency: "NGN",
        description: "Open entry for family and friends. Fast-track entry QR pass provided upon registration.",
        perks: [
          "Admittance to Main Sanctuary or Overflow Amphitheatre",
          "Digital QR fast-track pass",
          "New Year Prophetic Guidebook",
        ],
        availableSeats: 650,
      },
    ],
  },
  {
    id: "evt-04",
    title: "IGNITE Youth & Campus Leaders Summit",
    slug: "ignite-youth-leaders-summit-2027",
    theme: "Arise, Shine, Take Your Mountain (Isaiah 60:1)",
    description:
      "Equipping teenagers, university students, and young professionals with biblical worldview conviction, tech & innovation leadership, and supernatural boldness on campus.",
    category: "YOUTH",
    status: "PUBLISHED",
    startDate: "2027-01-16T10:00:00Z",
    endDate: "2027-01-17T17:00:00Z",
    dateFormatted: "January 16 - 17, 2027",
    timeString: "10:00 AM Daily",
    venue: "Youth Discovery Center, NRABC Campus",
    address: "Plot 10 Sanctuary Boulevard, Victoria Island, Lagos",
    bannerUrl: "/images/events/youth-summit.jpg",
    capacity: 400,
    registeredCount: 310,
    seatsRemaining: 90,
    percentFilled: 78,
    hasChildCare: false,
    speakers: [
      {
        name: "Pastor Emmanuel Okonkwo",
        title: "Youth Pastor",
        ministry: "IGNITE Youth Movement",
        bio: "Passionate about empowering the next generation to influence media, governance, and technology for Christ.",
      },
    ],
    schedule: [
      {
        day: "Day 1",
        date: "Saturday, Jan 16",
        title: "Identity & Cultural Influence",
        sessions: [
          {
            time: "10:00 AM - 01:00 PM",
            title: "Uncompromising Faith in the Digital Age",
            speaker: "Pastor Emmanuel Okonkwo",
            room: "Youth Arena",
          },
        ],
      },
    ],
    tiers: [
      {
        tier: "YOUTH_PASS",
        name: "Student / Youth Delegate",
        price: 0,
        currency: "NGN",
        description: "Full summit pass for teens and university students.",
        perks: ["Summit swag bag", "Lunch provided", "Breakout session entry"],
        availableSeats: 90,
      },
    ],
  },
  {
    id: "evt-05",
    title: "Empowered Men's Marketplace Breakfast",
    slug: "empowered-mens-breakfast-2026",
    theme: "The Priest, Provider, and Protector in the Marketplace",
    description:
      "A high-impact breakfast fellowship for Christian businessmen, executives, fathers, and young men navigating ethical corporate leadership, kingdom wealth, and family priesthood.",
    category: "SEMINAR",
    status: "PUBLISHED",
    startDate: "2026-11-21T08:30:00Z",
    endDate: "2026-11-21T11:30:00Z",
    dateFormatted: "November 21, 2026",
    timeString: "8:30 AM - 11:30 AM",
    venue: "Fellowship Hall, NRABC Campus",
    address: "Plot 10 Sanctuary Boulevard, Victoria Island, Lagos",
    bannerUrl: "/images/events/mens-breakfast.jpg",
    capacity: 150,
    registeredCount: 118,
    seatsRemaining: 32,
    percentFilled: 79,
    hasChildCare: false,
    speakers: [
      {
        name: "Senior Pastor David Emmanuel",
        title: "Spiritual Father",
        ministry: "New Revelation Assembly",
        bio: "Speaking on the spiritual mantle of manhood in modern culture.",
      },
    ],
    schedule: [
      {
        day: "Morning",
        date: "Saturday, Nov 21",
        title: "Marketplace Integrity & Business Stewardship",
        sessions: [
          {
            time: "08:30 AM - 09:30 AM",
            title: "Full English & Continental Breakfast Buffet",
            speaker: "Men of Honor Committee",
            room: "Fellowship Hall",
          },
          {
            time: "09:30 AM - 11:30 AM",
            title: "Keynote & Interactive Executive Q&A",
            speaker: "Senior Pastor David Emmanuel",
            room: "Fellowship Hall",
          },
        ],
      },
    ],
    tiers: [
      {
        tier: "FREE_DELEGATE",
        name: "Breakfast Admission",
        price: 5000,
        currency: "NGN",
        description: "Includes hot buffet breakfast and conference workbook.",
        perks: ["Buffet breakfast", "Workbook syllabus", "Networking directory"],
        availableSeats: 32,
      },
    ],
  },
];

/**
 * Returns filtered list of church events
 */
export async function getEvents(params: EventQueryParams = {}): Promise<{
  events: EventItem[];
  total: number;
  categories: string[];
}> {
  let list = [...FALLBACK_EVENTS];

  // Try DB query if available
  try {
    const dbEvents = await prisma.event.findMany({
      where: {
        status: { not: "DRAFT" },
        ...(params.category && params.category !== "ALL"
          ? { category: params.category as any }
          : {}),
      },
      orderBy: { startDate: "asc" },
    });

    if (dbEvents && dbEvents.length > 0) {
      list = dbEvents.map((e) => {
        const remaining = Math.max(0, e.capacity - e.registeredCount);
        const percent = Math.min(100, Math.round((e.registeredCount / e.capacity) * 100));

        return {
          id: e.id,
          title: e.title,
          slug: e.slug,
          theme: e.theme || undefined,
          description: e.description,
          category: e.category as EventCategory,
          status: e.status as any,
          startDate: e.startDate.toISOString(),
          endDate: e.endDate.toISOString(),
          dateFormatted: new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }).format(e.startDate),
          timeString: e.timeString,
          venue: e.venue,
          address: e.address || undefined,
          bannerUrl: e.bannerUrl || "/images/events/faith-convention.jpg",
          capacity: e.capacity,
          registeredCount: e.registeredCount,
          seatsRemaining: remaining,
          percentFilled: percent,
          hasChildCare: e.hasChildCare,
          speakers: (e.speakers as any) || [],
          schedule: (e.schedule as any) || [],
          tiers: (e.tiers as any) || [],
        };
      });
    }
  } catch (err) {
    // Database offline; using curated fallback catalog
  }

  // Filter category
  if (params.category && params.category !== "ALL") {
    list = list.filter((e) => e.category === params.category);
  }

  // Filter search query
  if (params.query) {
    const q = params.query.toLowerCase();
    list = list.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        (e.theme && e.theme.toLowerCase().includes(q)) ||
        e.description.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.speakers.some((s) => s.name.toLowerCase().includes(q))
    );
  }

  // Filter timeframe
  if (params.timeframe === "this-month") {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    list = list.filter((e) => {
      const dt = new Date(e.startDate);
      return dt.getMonth() === currentMonth && dt.getFullYear() === currentYear;
    });
  }

  const categories = [
    "ALL",
    "CONFERENCE",
    "RETREAT",
    "WORSHIP_NIGHT",
    "SEMINAR",
    "YOUTH",
  ];

  return {
    events: list,
    total: list.length,
    categories,
  };
}

/**
 * Returns a single event by slug
 */
export async function getEventBySlug(slug: string): Promise<EventItem | null> {
  try {
    const dbEvent = await prisma.event.findUnique({
      where: { slug },
    });

    if (dbEvent) {
      const remaining = Math.max(0, dbEvent.capacity - dbEvent.registeredCount);
      const percent = Math.min(
        100,
        Math.round((dbEvent.registeredCount / dbEvent.capacity) * 100)
      );

      return {
        id: dbEvent.id,
        title: dbEvent.title,
        slug: dbEvent.slug,
        theme: dbEvent.theme || undefined,
        description: dbEvent.description,
        category: dbEvent.category as EventCategory,
        status: dbEvent.status as any,
        startDate: dbEvent.startDate.toISOString(),
        endDate: dbEvent.endDate.toISOString(),
        dateFormatted: new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }).format(dbEvent.startDate),
        timeString: dbEvent.timeString,
        venue: dbEvent.venue,
        address: dbEvent.address || undefined,
        bannerUrl: dbEvent.bannerUrl || "/images/events/faith-convention.jpg",
        capacity: dbEvent.capacity,
        registeredCount: dbEvent.registeredCount,
        seatsRemaining: remaining,
        percentFilled: percent,
        hasChildCare: dbEvent.hasChildCare,
        speakers: (dbEvent.speakers as any) || [],
        schedule: (dbEvent.schedule as any) || [],
        tiers: (dbEvent.tiers as any) || [],
      };
    }
  } catch (err) {
    // Database offline; using fallback catalog
  }

  const match = FALLBACK_EVENTS.find((e) => e.slug === slug);
  return match || null;
}

/**
 * Returns featured highlight events
 */
export async function getFeaturedEvents(limit = 3): Promise<EventItem[]> {
  const result = await getEvents();
  return result.events.slice(0, limit);
}
