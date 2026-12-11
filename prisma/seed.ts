import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting church platform seed...");

  // Seed default church profile
  const existingProfile = await prisma.churchProfile.findFirst();

  if (!existingProfile) {
    const defaultProfile = await prisma.churchProfile.create({
      data: {
        name: "New Revelation Assembly",
        motto: "A Place of Grace, Faith, and Spiritual Awakening",
        description:
          "A Christ-centered spiritual family dedicated to grace, truth, and community transformation. Rooted in faith, growing in love, and reaching the world with the gospel.",
        email: "info@newrevelation.org",
        phone: "+234 (0) 800 000 0000",
        address: "Main Sanctuary Complex, Victoria Island",
        city: "Lagos",
        country: "Nigeria",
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
        isConfigured: true,
      },
    });
    console.log("✅ Seeded default church profile:", defaultProfile.name);
  } else {
    console.log("ℹ️ Church profile already exists. Skipping profile seed.");
  }

  console.log("✨ Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
