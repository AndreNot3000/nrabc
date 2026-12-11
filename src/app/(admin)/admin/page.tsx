import * as React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import { Users, Heart, Calendar, MessageSquare, Shield, Settings, ArrowUpRight } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Top Welcome */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <Badge variant="gold">Operations & Ministry Management</Badge>
          <h1 className="font-serif text-3xl font-bold text-white mt-1">
            Church Administration Overview
          </h1>
          <p className="text-sm text-slate-400">
            Real-time management for pastors, ministry leaders, and administrators.
          </p>
        </div>

        <div className="flex gap-3">
          <Button variant="gold" size="sm">
            Publish New Sermon
          </Button>
          <Button variant="secondary" size="sm">
            Create Event
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="glass">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-slate-400">Active Members</span>
              <Users className="h-4 w-4 text-gold" />
            </div>
            <CardTitle className="text-2xl pt-2">842</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">+18</span> new this month
            </p>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-slate-400">Monthly Giving</span>
              <Heart className="h-4 w-4 text-gold" />
            </div>
            <CardTitle className="text-2xl pt-2">₦4,850,000</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-400">
              Paystack verified transactions
            </p>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-slate-400">Pending Prayers</span>
              <MessageSquare className="h-4 w-4 text-gold" />
            </div>
            <CardTitle className="text-2xl pt-2">7 Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-amber-400">
              Awaiting pastoral assignment
            </p>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-slate-400">Next Event Regs</span>
              <Calendar className="h-4 w-4 text-gold" />
            </div>
            <CardTitle className="text-2xl pt-2">320 Passes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-400">
              Annual Faith Convention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Admin Modules Quick Launch */}
      <div className="space-y-4">
        <h3 className="font-serif text-lg font-semibold text-white">Management Modules</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <Card variant="glass-gold" hoverEffect className="cursor-pointer">
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                <span>Sermons & Livestream CMS</span>
                <ArrowUpRight className="h-4 w-4 text-gold" />
              </CardTitle>
              <CardDescription className="text-xs">
                Upload sermons, manage series artwork, update livestream embed URLs.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card variant="glass-gold" hoverEffect className="cursor-pointer">
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                <span>Financial Ledger & Paystack</span>
                <ArrowUpRight className="h-4 w-4 text-gold" />
              </CardTitle>
              <CardDescription className="text-xs">
                Reconcile donations, export monthly giving reports, verify transactions.
              </CardDescription>
            </CardHeader>
          </Card>

          <Link href="/portal/care">
            <Card variant="glass-gold" hoverEffect className="cursor-pointer">
              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between">
                  <span>Pastoral Care & Prayer Inbox</span>
                  <ArrowUpRight className="h-4 w-4 text-gold" />
                </CardTitle>
                <CardDescription className="text-xs">
                  Confidential member requests, intercessor assignments, follow-up logs.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Card variant="glass-gold" hoverEffect className="cursor-pointer">
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                <span>Event Passes & QR Check-in</span>
                <ArrowUpRight className="h-4 w-4 text-gold" />
              </CardTitle>
              <CardDescription className="text-xs">
                Live attendance scanner, child security pickup code generator.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card variant="glass-gold" hoverEffect className="cursor-pointer">
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                <span>People & Family Directory</span>
                <ArrowUpRight className="h-4 w-4 text-gold" />
              </CardTitle>
              <CardDescription className="text-xs">
                Member records, household grouping, spiritual milestones, department rosters.
              </CardDescription>
            </CardHeader>
          </Card>

          <Link href="/admin/settings">
            <Card variant="glass-gold" hoverEffect className="cursor-pointer h-full">
              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between">
                  <span>Church Profile & Settings</span>
                  <ArrowUpRight className="h-4 w-4 text-gold" />
                </CardTitle>
                <CardDescription className="text-xs">
                  Service times, church contact info, social links, branding colors.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
