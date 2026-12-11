"use client";

import * as React from "react";
import {
  scanTicketAction,
  getAttendanceStatsAction,
  getTestScanTokensAction,
  ScanResult,
} from "../../actions/event-scanner.actions";
import { EventRegistrationRecord } from "../../types/event-registration.types";
import { ManualAttendeeLookup } from "./ManualAttendeeLookup";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  QrCode,
  Camera,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Volume2,
  VolumeX,
  RefreshCw,
  Search,
  Sparkles,
  Users,
  ShieldCheck,
  Baby,
  ArrowRight,
  Flame,
  Clock,
  Layers,
} from "lucide-react";

interface MobileQrScannerViewProps {
  initialEventSlug?: string;
}

export function MobileQrScannerView({
  initialEventSlug = "annual-believers-faith-convention-2026",
}: MobileQrScannerViewProps) {
  const [eventSlug, setEventSlug] = React.useState(initialEventSlug);
  const [selectedGate, setSelectedGate] = React.useState("ALL");
  const [activeTab, setActiveTab] = React.useState<"SCANNER" | "LOOKUP">("SCANNER");
  const [soundEnabled, setSoundEnabled] = React.useState(true);
  const [continuousScan, setContinuousScan] = React.useState(true);

  // Manual input field for physical barcode gun or paste
  const [inputCode, setInputCode] = React.useState("");
  const [isScanning, setIsScanning] = React.useState(false);

  // Scan Result Modal / Banner
  const [scanResult, setScanResult] = React.useState<ScanResult | null>(null);

  // Attendance stats
  const [stats, setStats] = React.useState<{
    totalRegistered: number;
    admittedCount: number;
    remainingCount: number;
    admittedPercent: number;
  }>({
    totalRegistered: 4,
    admittedCount: 1,
    remainingCount: 3,
    admittedPercent: 25,
  });

  // Test scan samples
  const [testTokens, setTestTokens] = React.useState<
    { label: string; token: string; ref: string; isAlreadyCheckedIn?: boolean }[]
  >([]);

  // Load stats & test tokens
  const refreshStats = React.useCallback(async () => {
    try {
      const res = await getAttendanceStatsAction(eventSlug);
      if (res.success && res.stats) {
        setStats({
          totalRegistered: res.stats.totalRegistered,
          admittedCount: res.stats.admittedCount,
          remainingCount: res.stats.remainingCount,
          admittedPercent: res.stats.admittedPercent,
        });
      }
    } catch (e) {}
  }, [eventSlug]);

  React.useEffect(() => {
    refreshStats();
    getTestScanTokensAction().then((tokens) => setTestTokens(tokens));
  }, [refreshStats]);

  // Audio tone synthesizer using Web Audio API
  const playFeedbackSound = React.useCallback(
    (type: "SUCCESS" | "DUPLICATE" | "ERROR") => {
      if (!soundEnabled || typeof window === "undefined") return;

      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();

        if (type === "SUCCESS") {
          // Pleasant high chime: 880Hz -> 1174Hz
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();

          osc1.type = "sine";
          osc1.frequency.setValueAtTime(880, ctx.currentTime);
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(1174, ctx.currentTime + 0.1);

          gain.gain.setValueAtTime(0.2, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(ctx.destination);

          osc1.start(ctx.currentTime);
          osc1.stop(ctx.currentTime + 0.1);
          osc2.start(ctx.currentTime + 0.1);
          osc2.stop(ctx.currentTime + 0.35);
        } else if (type === "DUPLICATE") {
          // Warning low buzz: 220Hz
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(220, ctx.currentTime);
          osc.frequency.setValueAtTime(196, ctx.currentTime + 0.15);

          gain.gain.setValueAtTime(0.25, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start();
          osc.stop(ctx.currentTime + 0.4);
        } else {
          // Error click
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = "square";
          osc.frequency.setValueAtTime(140, ctx.currentTime);

          gain.gain.setValueAtTime(0.3, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start();
          osc.stop(ctx.currentTime + 0.2);
        }
      } catch (err) {}
    },
    [soundEnabled]
  );

  // Handle incoming scan payload
  const handleProcessScan = async (code: string) => {
    if (!code || !code.trim() || isScanning) return;
    setIsScanning(true);

    try {
      const result = await scanTicketAction(code.trim(), selectedGate);
      setScanResult(result);

      if (result.success) {
        playFeedbackSound("SUCCESS");
        refreshStats();
      } else if (result.alreadyCheckedIn) {
        playFeedbackSound("DUPLICATE");
      } else {
        playFeedbackSound("ERROR");
      }

      setInputCode("");
    } catch (err: any) {
      setScanResult({
        success: false,
        error: err?.message || "Scanner connection failed",
        scannedAt: new Date().toISOString(),
      });
      playFeedbackSound("ERROR");
    } finally {
      setIsScanning(false);
    }
  };

  const handleNextScan = () => {
    setScanResult(null);
    setInputCode("");
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* ------------------------------------------------------------- */}
      {/* 1. TOP STATS & GATE CONTROLLER                                */}
      {/* ------------------------------------------------------------- */}
      <Card variant="glass-gold" className="p-5 border-gold/40 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-gold font-bold flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              USHER DOOR CHECK-IN TERMINAL
            </span>
            <h2 className="font-serif text-lg font-bold text-white">
              Annual Believers Faith Convention 2026
            </h2>
          </div>

          {/* Sound & Mode Toggles */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2 rounded-xl border text-xs transition-colors ${
                soundEnabled
                  ? "bg-gold/20 border-gold/40 text-gold"
                  : "bg-white/5 border-white/10 text-slate-400"
              }`}
              title={soundEnabled ? "Audio chime active" : "Audio muted"}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
            <Button
              onClick={refreshStats}
              variant="outline"
              size="sm"
              className="h-8 px-2.5 text-xs text-slate-300"
              title="Refresh stats"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Live Attendance Progress Gauge */}
        <div className="space-y-2 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-gold shrink-0" />
              <span className="text-slate-200 font-medium">Admitted Ratio</span>
            </div>
            <div className="font-mono text-xs font-bold text-white">
              <span className="text-emerald-400">{stats.admittedCount}</span>
              <span className="text-slate-400"> / {stats.totalRegistered} Admitted</span>
              <span className="text-gold ml-2">({stats.admittedPercent}%)</span>
            </div>
          </div>

          <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-gold to-amber-500 transition-all duration-500 rounded-full"
              style={{ width: `${Math.min(100, Math.max(5, stats.admittedPercent))}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>Gate: {selectedGate === "ALL" ? "All Entrances" : selectedGate}</span>
            <span>{stats.remainingCount} Delegates Awaiting Arrival</span>
          </div>
        </div>
      </Card>

      {/* ------------------------------------------------------------- */}
      {/* 2. MODE SWITCHER TABS                                         */}
      {/* ------------------------------------------------------------- */}
      <div className="flex items-center p-1 rounded-2xl bg-white/5 border border-white/10">
        <button
          onClick={() => setActiveTab("SCANNER")}
          className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
            activeTab === "SCANNER"
              ? "bg-gold text-slate-950 shadow-gold-sm font-bold"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Camera className="h-4 w-4" />
          <span>Camera & Barcode Scanner</span>
        </button>

        <button
          onClick={() => setActiveTab("LOOKUP")}
          className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
            activeTab === "LOOKUP"
              ? "bg-gold text-slate-950 shadow-gold-sm font-bold"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Search className="h-4 w-4" />
          <span>Manual Delegate Lookup</span>
        </button>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. ACTIVE TAB: CAMERA SCANNER OR MANUAL LOOKUP                */}
      {/* ------------------------------------------------------------- */}
      {activeTab === "SCANNER" ? (
        <div className="space-y-6">
          {/* Mock Camera Viewfinder with Laser Sweep Animation */}
          <Card
            variant="glass"
            className="p-6 border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden bg-black/60 min-h-[300px]"
          >
            {/* Viewfinder Bounding Box */}
            <div className="relative w-64 h-64 border-2 border-gold/70 rounded-3xl p-3 flex flex-col items-center justify-center bg-black/40 shadow-inner">
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-gold rounded-tl-xl" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-gold rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-gold rounded-bl-xl" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-gold rounded-br-xl" />

              {/* Animated Laser Beam */}
              <div className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent shadow-[0_0_12px_#d4af37] animate-pulse" />

              <QrCode className="h-32 w-32 text-gold/30 stroke-[1]" />
              <span className="text-[11px] font-mono text-slate-300 mt-2 block tracking-wide">
                Align Digital QR Pass Here
              </span>
            </div>

            <p className="text-[11px] text-slate-400 mt-4">
              Usher camera active • Supports QR tokens, ticket refs, or hardware barcode guns
            </p>
          </Card>

          {/* Quick Barcode / Ref Input for USB/Bluetooth Scanner or Paste */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span>Scan or Type Ticket Reference</span>
              <span className="text-[10px] text-slate-400 font-mono">
                Press Enter to Admit
              </span>
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Paste pass token or type REG-2026-VIP-XXXX..."
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleProcessScan(inputCode);
                  }
                }}
                className="flex-1 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-xs font-mono placeholder:text-slate-500 focus:outline-none focus:border-gold transition-colors"
              />
              <Button
                onClick={() => handleProcessScan(inputCode)}
                disabled={!inputCode.trim() || isScanning}
                variant="gold"
                size="default"
                className="gap-1.5 text-xs h-11 px-5"
              >
                <span>Admit</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* Test Scan Buttons for Rapid Usher Practice */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
            <span className="text-[10px] uppercase font-mono tracking-wider text-gold font-bold block">
              USHER PRACTICE: 1-Click Simulated Passes
            </span>
            <div className="flex flex-wrap gap-2">
              {testTokens.map((t, idx) => (
                <button
                  key={idx}
                  onClick={() => handleProcessScan(t.token)}
                  className={`text-[11px] px-3 py-1.5 rounded-xl border text-left transition-colors flex items-center gap-1.5 ${
                    t.isAlreadyCheckedIn
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20"
                      : "bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span>{t.label}</span>
                </button>
              ))}

              <button
                onClick={() => handleProcessScan("invalid-corrupted-token-payload-xyz")}
                className="text-[11px] px-3 py-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
              >
                Simulate Tampered / Fake Pass
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* MANUAL LOOKUP TAB */
        <ManualAttendeeLookup
          eventSlug={eventSlug}
          onCheckInSuccess={(reg) => {
            playFeedbackSound("SUCCESS");
            refreshStats();
          }}
        />
      )}

      {/* ------------------------------------------------------------- */}
      {/* 4. REAL-TIME SCAN RESULT MODAL / OVERLAY                      */}
      {/* ------------------------------------------------------------- */}
      {scanResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <Card
            variant={
              scanResult.success
                ? "glass"
                : scanResult.alreadyCheckedIn
                ? "glass"
                : "glass"
            }
            className={`w-full max-w-md p-6 sm:p-8 space-y-6 border shadow-2xl ${
              scanResult.success
                ? "border-emerald-500 bg-slate-950 text-white"
                : scanResult.alreadyCheckedIn
                ? "border-amber-500 bg-slate-950 text-white"
                : "border-rose-500 bg-slate-950 text-white"
            }`}
          >
            {/* Header Icon & Status */}
            <div className="text-center space-y-2">
              <div
                className={`h-16 w-16 rounded-2xl mx-auto flex items-center justify-center ${
                  scanResult.success
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                    : scanResult.alreadyCheckedIn
                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                    : "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                }`}
              >
                {scanResult.success ? (
                  <CheckCircle2 className="h-9 w-9 stroke-[2.5]" />
                ) : scanResult.alreadyCheckedIn ? (
                  <AlertTriangle className="h-9 w-9 stroke-[2.5]" />
                ) : (
                  <XCircle className="h-9 w-9 stroke-[2.5]" />
                )}
              </div>

              <div className="space-y-0.5">
                <span
                  className={`text-xs font-mono font-bold tracking-widest uppercase block ${
                    scanResult.success
                      ? "text-emerald-400"
                      : scanResult.alreadyCheckedIn
                      ? "text-amber-400"
                      : "text-rose-400"
                  }`}
                >
                  {scanResult.success
                    ? "✓ ADMISSION GRANTED"
                    : scanResult.alreadyCheckedIn
                    ? "⚠️ PASS ALREADY ADMITTED"
                    : "✕ ADMISSION REJECTED"}
                </span>

                <h3 className="font-serif text-2xl font-bold text-white">
                  {scanResult.registration?.attendeeName || "Invalid Credential"}
                </h3>
              </div>
            </div>

            {/* Attendee Data Breakdown */}
            {scanResult.registration && (
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Pass Tier:</span>
                  <Badge variant="gold" className="text-[10px] uppercase font-mono">
                    {scanResult.registration.ticketTier.replace(/_/g, " ")}
                  </Badge>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Ticket Reference:</span>
                  <span className="font-mono text-white font-bold">
                    {scanResult.registration.ticketReference}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Assigned Gate:</span>
                  <span className="font-medium text-slate-200">
                    {scanResult.registration.gateAssignment}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Seating Area:</span>
                  <span className="font-medium text-slate-200">
                    {scanResult.registration.seatZone || "General Sanctuary"}
                  </span>
                </div>

                {scanResult.registration.hasChildCare && (
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px] flex items-center gap-2">
                    <Baby className="h-4 w-4 shrink-0" />
                    <span>
                      Sunday School Checked: {scanResult.registration.childCareCount} Child(ren)
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Error Message if not success */}
            {scanResult.error && (
              <div
                className={`p-3.5 rounded-xl text-xs ${
                  scanResult.alreadyCheckedIn
                    ? "bg-amber-500/10 border border-amber-500/30 text-amber-300"
                    : "bg-rose-500/10 border border-rose-500/30 text-rose-300"
                }`}
              >
                {scanResult.error}
              </div>
            )}

            {/* Action CTA */}
            <Button
              onClick={handleNextScan}
              variant={scanResult.success ? "gold" : "outline"}
              size="default"
              className="w-full text-xs font-semibold py-5 gap-2"
            >
              <span>Scan Next Delegate</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}
