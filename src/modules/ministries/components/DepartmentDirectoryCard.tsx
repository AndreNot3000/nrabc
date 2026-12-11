"use client";

import * as React from "react";
import { DepartmentMeta } from "../types/ministry.types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Users,
  Music,
  Camera,
  HeartHandshake,
  Wrench,
  Baby,
  Flame,
  Clock,
  UserCheck,
  Sparkles,
} from "lucide-react";

interface DepartmentDirectoryCardProps {
  department: DepartmentMeta;
  onJoinClick: (department: DepartmentMeta) => void;
}

export function DepartmentDirectoryCard({
  department,
  onJoinClick,
}: DepartmentDirectoryCardProps) {
  const getIcon = (name: string) => {
    switch (name) {
      case "Users":
        return <Users className="h-6 w-6 text-gold" />;
      case "Music":
        return <Music className="h-6 w-6 text-purple-400" />;
      case "Camera":
        return <Camera className="h-6 w-6 text-sky-400" />;
      case "HeartHandshake":
        return <HeartHandshake className="h-6 w-6 text-emerald-400" />;
      case "Wrench":
        return <Wrench className="h-6 w-6 text-amber-400" />;
      case "Baby":
        return <Baby className="h-6 w-6 text-rose-400" />;
      case "Flame":
        return <Flame className="h-6 w-6 text-blue-400" />;
      default:
        return <Users className="h-6 w-6 text-gold" />;
    }
  };

  return (
    <Card className="border-white/10 bg-[#0E1017]/90 hover:border-gold/40 transition-all duration-300 flex flex-col justify-between group">
      <CardHeader className="space-y-3 pb-3">
        <div className="flex items-center justify-between">
          <div className="h-12 w-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
            {getIcon(department.iconName)}
          </div>

          <Badge variant="outline" className={`text-[10px] ${department.badgeColor}`}>
            Min. Staff: {department.minStaffRequired}
          </Badge>
        </div>

        <div>
          <CardTitle className="font-serif text-xl text-white group-hover:text-gold transition-colors">
            {department.name}
          </CardTitle>
          <span className="text-xs text-gold/80 font-medium block mt-0.5">
            {department.tagline}
          </span>
        </div>

        <CardDescription className="text-xs text-slate-400 leading-relaxed font-light">
          {department.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        {/* Department Leader & Meeting */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-slate-300">
            <span className="text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
              Department Lead
            </span>
            <span className="font-medium text-white">{department.leaderName}</span>
          </div>
          <p className="text-[11px] text-slate-400">{department.leaderTitle}</p>

          <div className="flex items-center gap-1.5 text-[11px] text-gold/90 font-mono pt-1 border-t border-white/5">
            <Clock className="h-3 w-3" />
            <span>Rehearsal: {department.meetingTime}</span>
          </div>
        </div>

        {/* Roles list chips */}
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block">
            Specialized Service Roles:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {department.roles.slice(0, 3).map((role, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-lg bg-white/[0.03] border border-white/5 text-[10px] text-slate-300"
              >
                {role}
              </span>
            ))}
            {department.roles.length > 3 && (
              <span className="px-2 py-0.5 rounded-lg bg-white/[0.03] border border-white/5 text-[10px] text-slate-500">
                +{department.roles.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onJoinClick(department)}
          className="w-full text-xs font-semibold gap-1.5 group-hover:border-gold group-hover:text-gold"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          Apply to Serve
        </Button>
      </CardContent>
    </Card>
  );
}
