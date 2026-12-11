import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { User, Mail, Heart } from "lucide-react";

interface Leader {
  name: string;
  role: string;
  bio: string;
  department: string;
}

const leaders: Leader[] = [
  {
    name: "Pastor David & Pastor Mrs. Grace Emmanuel",
    role: "Senior Pastors & Lead Visionaries",
    department: "Executive Leadership",
    bio: "Called to proclaim Christ’s transformative grace, Pastor David and Pastor Grace have shepherded the assembly with humility, prophetic passion, and deep pastoral care for over 15 years.",
  },
  {
    name: "Pastor Emmanuel Okonkwo",
    role: "Resident & Associate Pastor",
    department: "Pastoral Care & Discipleship",
    bio: "Overseeing life groups, membership integration, and prayer intercession. Passionate about empowering every believer to discover their spiritual gifts and walk in victory.",
  },
  {
    name: "Minister Blessing Adeleke",
    role: "Director of Worship & Creative Arts",
    department: "Worship & Media",
    bio: "Leading the church into God's presence through anointed musical excellence, choral harmony, sound engineering, and creative visual arts.",
  },
  {
    name: "Sister Sarah Mensah",
    role: "Director of Children & Family Ministries",
    department: "Kids & NextGen Assembly",
    bio: "Dedicated to creating safe, joyful, and deeply impactful biblical learning environments where children and teenagers fall in love with Jesus.",
  },
  {
    name: "Deacon Victor Bello",
    role: "Director of Outreach & Missions",
    department: "Outreach & Charity",
    bio: "Spearheading community food pantries, medical outreaches, prison visitations, and evangelistic campaigns across vulnerable neighborhoods.",
  },
];

export function LeadershipTeam() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {leaders.map((leader, index) => (
        <Card
          key={index}
          variant="glass"
          hoverEffect
          className={`flex flex-col justify-between ${
            index === 0 ? "md:col-span-2 lg:col-span-3 border-gold/40 glass-card-gold" : ""
          }`}
        >
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="gold" className="text-[10px]">
                {leader.department}
              </Badge>
              <Heart className="h-4 w-4 text-gold/40" />
            </div>

            {/* Profile Avatar / Photo placeholder */}
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#7A5B18] p-[1px] shrink-0 shadow-gold-sm">
                <div className="h-full w-full rounded-[15px] bg-[#0E1017] flex items-center justify-center font-serif text-lg font-bold text-gold">
                  {leader.name
                    .split(" ")
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join("")}
                </div>
              </div>
              <div className="space-y-1">
                <CardTitle className="text-lg sm:text-xl text-white">
                  {leader.name}
                </CardTitle>
                <p className="text-xs text-gold font-medium">{leader.role}</p>
              </div>
            </div>

            <CardDescription className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2">
              {leader.bio}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-0 border-t border-white/5 mt-4 pt-4">
            <span className="text-[11px] text-slate-400 italic">
              "Equipping the saints for the work of ministry." — Eph. 4:12
            </span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
