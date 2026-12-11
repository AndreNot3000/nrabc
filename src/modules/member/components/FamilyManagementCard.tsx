"use client";

import * as React from "react";
import { FamilyUnit, FamilyMemberProfile, FamilyRoleType } from "../types/member.types";
import {
  saveFamilyUnitAction,
  addFamilyMemberAction,
  removeFamilyMemberAction,
} from "../actions/member.actions";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Users,
  UserPlus,
  Trash2,
  ShieldCheck,
  Heart,
  Baby,
  UserCheck,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Home,
  Save,
  Loader2,
  Calendar,
} from "lucide-react";

interface FamilyManagementCardProps {
  initialFamily: FamilyUnit | null;
  defaultLastName?: string;
}

export function FamilyManagementCard({
  initialFamily,
  defaultLastName = "Family",
}: FamilyManagementCardProps) {
  const [family, setFamily] = React.useState<FamilyUnit | null>(initialFamily);
  const [isEditingHousehold, setIsEditingHousehold] = React.useState(false);
  const [familyNameInput, setFamilyNameInput] = React.useState(
    initialFamily?.familyName || `The ${defaultLastName} Household`
  );
  const [familyAddressInput, setFamilyAddressInput] = React.useState(
    initialFamily?.address || ""
  );

  // Add Member state
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [newMemberName, setNewMemberName] = React.useState("");
  const [newMemberRole, setNewMemberRole] = React.useState<FamilyRoleType>("CHILD");
  const [newMemberDOB, setNewMemberDOB] = React.useState("");
  const [newMemberAllergies, setNewMemberAllergies] = React.useState("");

  const [isLoading, setIsLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [copiedCodeId, setCopiedCodeId] = React.useState<string | null>(null);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2500);
  };

  const handleSaveHousehold = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    const res = await saveFamilyUnitAction({
      familyName: familyNameInput,
      address: familyAddressInput,
    });
    setIsLoading(false);

    if (res.success && res.data) {
      setFamily(res.data);
      setIsEditingHousehold(false);
      setSuccessMessage("Household information updated.");
      setTimeout(() => setSuccessMessage(null), 4000);
    } else {
      setErrorMessage(res.message);
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    const res = await addFamilyMemberAction({
      name: newMemberName,
      role: newMemberRole,
      dateOfBirth: newMemberDOB,
      allergiesNotes: newMemberAllergies,
    });
    setIsLoading(false);

    if (res.success && res.data) {
      const added = res.data as FamilyMemberProfile;
      setFamily((prev) => {
        if (!prev) {
          return {
            id: added.familyId,
            familyName: familyNameInput,
            primaryUserId: "current",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            members: [added],
          };
        }
        return {
          ...prev,
          members: [...prev.members, added],
        };
      });

      // Reset form
      setNewMemberName("");
      setNewMemberDOB("");
      setNewMemberAllergies("");
      setShowAddForm(false);
      setSuccessMessage(`${added.name} successfully added to your household!`);
      setTimeout(() => setSuccessMessage(null), 4000);
    } else {
      setErrorMessage(res.message);
    }
  };

  const handleRemoveMember = async (memberId: string, memberName: string) => {
    if (!confirm(`Are you sure you want to remove ${memberName} from this household?`)) {
      return;
    }

    setIsLoading(true);
    const res = await removeFamilyMemberAction(memberId);
    setIsLoading(false);

    if (res.success) {
      setFamily((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          members: prev.members.filter((m) => m.id !== memberId),
        };
      });
      setSuccessMessage(`${memberName} was removed from the household.`);
      setTimeout(() => setSuccessMessage(null), 4000);
    } else {
      setErrorMessage(res.message);
    }
  };

  const calculateAge = (dobString?: string) => {
    if (!dobString) return null;
    const dob = new Date(dobString);
    if (isNaN(dob.getTime())) return null;
    const diffMs = Date.now() - dob.getTime();
    const ageDt = new Date(diffMs);
    return Math.abs(ageDt.getUTCFullYear() - 1970);
  };

  const getRoleBadge = (role: FamilyRoleType) => {
    switch (role) {
      case "PRIMARY":
        return <Badge variant="gold" className="text-[10px] gap-1"><Home className="h-2.5 w-2.5" /> Head of House</Badge>;
      case "SPOUSE":
        return <Badge variant="outline" className="text-[10px] border-rose-500/40 text-rose-300 gap-1"><Heart className="h-2.5 w-2.5 text-rose-400" /> Spouse</Badge>;
      case "CHILD":
        return <Badge variant="outline" className="text-[10px] border-sky-500/40 text-sky-300 gap-1"><Baby className="h-2.5 w-2.5 text-sky-400" /> Child (Junior)</Badge>;
      case "DEPENDENT":
        return <Badge variant="outline" className="text-[10px] border-amber-500/40 text-amber-300 gap-1"><UserCheck className="h-2.5 w-2.5 text-amber-400" /> Dependent</Badge>;
    }
  };

  return (
    <Card variant="glass" className="overflow-hidden space-y-6">
      {/* Header */}
      <CardHeader className="border-b border-white/5 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-gold" />
              <CardTitle className="text-xl">
                {family?.familyName || `The ${defaultLastName} Household`}
              </CardTitle>
            </div>
            <CardDescription className="text-xs">
              Manage your connected spiritual household, children, and Sunday school security check-in codes.
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link href="/portal/children">
              <Button
                variant="outline"
                size="sm"
                className="text-xs gap-1.5 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10"
              >
                <Baby className="h-3.5 w-3.5 text-emerald-400" />
                <span>Sunday School Safety</span>
              </Button>
            </Link>
            {!isEditingHousehold && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditingHousehold(true)}
                className="text-xs gap-1.5"
              >
                <Home className="h-3.5 w-3.5 text-gold" /> Edit Household
              </Button>
            )}
            <Button
              variant="gold"
              size="sm"
              onClick={() => setShowAddForm(!showAddForm)}
              className="text-xs gap-1.5 shadow-gold-sm"
            >
              <UserPlus className="h-3.5 w-3.5 text-black" />
              {showAddForm ? "Cancel" : "Add Member"}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-0">
        {/* Status Alerts */}
        {successMessage && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-sm animate-in fade-in">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-rose-400 text-sm animate-in fade-in">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* EDIT HOUSEHOLD METADATA FORM */}
        {isEditingHousehold && (
          <form
            onSubmit={handleSaveHousehold}
            className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4 animate-in fade-in"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                Edit Household Overview
              </span>
              <button
                type="button"
                onClick={() => setIsEditingHousehold(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Dismiss
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-slate-300">Household / Family Name *</label>
                <input
                  type="text"
                  value={familyNameInput}
                  onChange={(e) => setFamilyNameInput(e.target.value)}
                  required
                  placeholder="e.g. The Doe Household"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-300">Family Address</label>
                <input
                  type="text"
                  value={familyAddressInput}
                  onChange={(e) => setFamilyAddressInput(e.target.value)}
                  placeholder="e.g. Plot 14 Victoria Garden City"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsEditingHousehold(false)}
                className="text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="gold"
                size="sm"
                disabled={isLoading}
                className="text-xs gap-1.5"
              >
                <Save className="h-3.5 w-3.5 text-black" /> Save Household
              </Button>
            </div>
          </form>
        )}

        {/* ADD MEMBER DRAWER FORM */}
        {showAddForm && (
          <form
            onSubmit={handleAddMember}
            className="p-6 rounded-2xl bg-gradient-to-b from-[#121524] to-[#0D0F17] border border-gold/40 space-y-4 animate-in fade-in"
          >
            <div className="flex items-center gap-2">
              <UserPlus className="h-4 w-4 text-gold" />
              <h4 className="font-serif text-base font-bold text-white">
                Add Household Member
              </h4>
            </div>
            <p className="text-xs text-slate-300">
              Add your spouse, children, or dependents to link them to your family file and automatically generate their Sunday School check-in security PIN.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {/* Name */}
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-slate-300">Full Name *</label>
                <input
                  type="text"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  required
                  placeholder="e.g. Samuel Doe"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
                />
              </div>

              {/* Relationship */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Relationship *</label>
                <select
                  value={newMemberRole}
                  onChange={(e) => setNewMemberRole(e.target.value as FamilyRoleType)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#12141F] border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
                >
                  <option value="SPOUSE">Spouse</option>
                  <option value="CHILD">Child (Minor)</option>
                  <option value="DEPENDENT">Elder / Dependent</option>
                </select>
              </div>

              {/* DOB */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Date of Birth</label>
                <input
                  type="date"
                  value={newMemberDOB}
                  onChange={(e) => setNewMemberDOB(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50 scheme-dark"
                />
              </div>

              {/* Medical / Allergies Notes */}
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-slate-300">
                  Allergies, Medical Alerts or Dietary Needs
                </label>
                <input
                  type="text"
                  value={newMemberAllergies}
                  onChange={(e) => setNewMemberAllergies(e.target.value)}
                  placeholder="e.g. Peanut allergy, Asthma inhaler required"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAddForm(false)}
                className="text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="gold"
                size="sm"
                disabled={isLoading}
                className="text-xs gap-1.5"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-black" />
                    Adding...
                  </>
                ) : (
                  <>
                    <UserPlus className="h-3.5 w-3.5 text-black" /> Add to Household
                  </>
                )}
              </Button>
            </div>
          </form>
        )}

        {/* HOUSEHOLD MEMBERS LIST */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
            <span>Household Members ({family?.members.length || 0})</span>
            <span className="text-[11px] text-slate-400 normal-case hidden sm:inline">
              Equipped with Sunday School security check-in anchors
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {family?.members.map((member) => {
              const age = calculateAge(member.dateOfBirth);
              const initials = member.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .substring(0, 2)
                .toUpperCase();

              return (
                <div
                  key={member.id}
                  className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-gold/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  {/* Left: Avatar + Identity Info */}
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="h-11 w-11 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-sm font-bold text-gold shrink-0">
                      {initials}
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-sm sm:text-base font-bold text-white">
                          {member.name}
                        </span>
                        {getRoleBadge(member.role)}
                        {age !== null && (
                          <span className="text-xs text-slate-400">
                            • {age} {age === 1 ? "year old" : "years old"}
                          </span>
                        )}
                      </div>

                      {member.allergiesNotes ? (
                        <div className="flex items-center gap-1.5 text-xs text-amber-400/90 bg-amber-500/10 px-2 py-0.5 rounded-md w-fit">
                          <AlertTriangle className="h-3 w-3 shrink-0" />
                          <span>Alert: {member.allergiesNotes}</span>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400">
                          {member.dateOfBirth ? `Born: ${member.dateOfBirth}` : "No medical alerts logged"}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right: Sunday School Security Token + Actions */}
                  <div className="flex items-center gap-3 self-end sm:self-center">
                    {/* Security Code Anchor (Essential for Phase 5 Child Safety) */}
                    <div className="flex items-center gap-2 bg-[#0C0E17] border border-gold/20 px-3 py-1.5 rounded-xl">
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
                          Check-In PIN
                        </span>
                        <span className="text-xs font-mono font-bold text-gold">
                          {member.checkInCode}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(member.id, member.checkInCode)}
                        className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"
                        title="Copy Check-In Security PIN"
                      >
                        {copiedCodeId === member.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Delete action (disallowed for PRIMARY) */}
                    {member.role !== "PRIMARY" && (
                      <button
                        type="button"
                        onClick={() => handleRemoveMember(member.id, member.name)}
                        className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                        title="Remove member from household"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
