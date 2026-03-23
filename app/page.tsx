"use client";

import { useState, useEffect, useRef } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  CheckCircle2,
  ChevronRight,
  FileText,
  Heart,
  MessageSquare,
  Rocket,
  Search,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  TYPES                                                              */
/* ------------------------------------------------------------------ */
type Phase = "detect" | "diagnose" | "deploy";

interface LogEntry {
  id: number;
  time: string;
  message: string;
}

/* ------------------------------------------------------------------ */
/*  CONSTANTS                                                          */
/* ------------------------------------------------------------------ */
const LOG_MESSAGES = [
  "Nurse matched in 4 mins — ZIP 92604",
  "0-hour cancellation detected — Irvine",
  "Urgent shift bonus applied",
  "Parking confusion flagged in facility check-in flow",
  "Support ticket cluster detected: entry instructions missing",
  "SMS rapid-fill workflow triggered",
  "Drop risk increasing for tomorrow 7:00 AM shift",
  "Backup nurse notified within 15-mile radius",
  "Facility check-in delay reported — Hoag Health Irvine",
  "Fill probability dropped below threshold — shift #4821",
  "Surge bonus applied: +$18/hr for night shift",
  "Worker NPS response received: 3/10 — arrival friction",
];

const PHASE_CONFIG = {
  detect: {
    title: "Detect",
    subtitle: "Spot the Pattern",
    summary: "Monitor marketplace signals and support ticket trends to catch recurring reliability issues early.",
    icon: Search,
  },
  diagnose: {
    title: "Diagnose",
    subtitle: "Find the Root Cause",
    summary: "Audit support data and ops feedback to pinpoint the highest-friction problem worth solving.",
    icon: BarChart3,
  },
  deploy: {
    title: "Recommend & Enable",
    subtitle: "Propose the Fix",
    summary: "Write the product recommendation, define the rollout plan, SOPs, and success metrics.",
    icon: Rocket,
  },
};

const DROP_REASONS = [
  { label: "Parking Confusion", pct: 45, color: "bg-red-500" },
  { label: "Entry Instructions Missing", pct: 28, color: "bg-amber-500" },
  { label: "Last-Minute Schedule Change", pct: 17, color: "bg-blue-500" },
  { label: "Rate Mismatch", pct: 10, color: "bg-slate-400" },
];

const SUPPORT_THEMES = [
  {
    title: "Check-in Confusion",
    count: 47,
    trend: "+12% this week",
    severity: "high" as const,
  },
  {
    title: "Missing Facility Instructions",
    count: 34,
    trend: "+8% this week",
    severity: "high" as const,
  },
  {
    title: "Repeat Cancellation Clusters",
    count: 19,
    trend: "Stable",
    severity: "medium" as const,
  },
];

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */
function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function timestamp() {
  const now = new Date();
  return now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */
export default function ShiftReliabilityEngine() {
  /* ---- State ---------------------------------------------------- */
  const [selectedPhase, setSelectedPhase] = useState<Phase>("detect");
  const [unfilledShifts, setUnfilledShifts] = useState(11);
  const [marketLiquidity, setMarketLiquidity] = useState(87);
  const [liveLogs, setLiveLogs] = useState<LogEntry[]>([
    { id: 0, time: timestamp(), message: "System initialized — monitoring active" },
    { id: 1, time: timestamp(), message: "Nurse matched in 4 mins — ZIP 92604" },
    { id: 2, time: timestamp(), message: "0-hour cancellation detected — Irvine" },
    { id: 3, time: timestamp(), message: "Support ticket cluster detected: entry instructions missing" },
    { id: 4, time: timestamp(), message: "SMS rapid-fill workflow triggered" },
  ]);
  const logIdRef = useRef(5);
  const [mounted, setMounted] = useState(false);

  /* ---- Derived -------------------------------------------------- */
  const releaseReadinessScore = 78;
  const topDropReason = "Parking Confusion";

  /* ---- Effects -------------------------------------------------- */
  useEffect(() => {
    setMounted(true);
  }, []);

  // Unfilled shifts fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setUnfilledShifts(randomBetween(8, 14));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Market liquidity fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketLiquidity(randomBetween(82, 91));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Live logs
  useEffect(() => {
    const interval = setInterval(() => {
      const msg = LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)];
      logIdRef.current += 1;
      const newId = logIdRef.current;
      setLiveLogs((logs) =>
        [{ id: newId, time: timestamp(), message: msg }, ...logs].slice(0, 5)
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  /* ================================================================ */
  /*  RENDER                                                           */
  /* ================================================================ */
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* ---------------------------------------------------------- */}
      {/*  STICKY HEADER                                              */}
      {/* ---------------------------------------------------------- */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-14">
          {/* Left */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-sm tracking-tight text-slate-900">
                Clipboard <span className="text-blue-600">Product Ops</span>
              </span>
            </div>
            <span className="hidden sm:inline text-xs text-slate-400 border-l border-slate-200 pl-3 ml-1">
              Shift Reliability Playbook
            </span>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-emerald-700">Live</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* -------------------------------------------------------- */}
        {/*  HERO SECTION                                             */}
        {/* -------------------------------------------------------- */}
        <section className="pt-14 pb-10 lg:pt-20 lg:pb-14">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-medium text-blue-700">
              <Sparkles className="w-3.5 h-3.5" />
              Product Operations Concept — By Amanda
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-tight">
              Turning Support Signals into{" "}
              <span className="text-blue-600">Product & Ops Improvements.</span>
            </h1>

            <p className="text-base text-slate-500 max-w-2xl leading-relaxed">
              I know this role sits between Product and Operations. So I built a
              concept showing how Product Ops could detect recurring pain points
              from support data, identify the highest-friction root cause, and
              recommend a product fix with a clear rollout plan and measurable
              operational ROI.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#strategy"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all duration-300 hover:scale-[1.02]"
              >
                See the Process <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#rollout"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-700 text-sm font-medium border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md transition-all duration-300 hover:scale-[1.02]"
              >
                See Rollout &amp; Metrics <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Context metrics — what I'm working with */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500 mb-1">Unfilled Shifts (Live)</p>
              <p className="text-2xl font-bold text-red-600 tabular-nums">{unfilledShifts}</p>
              <p className="text-xs text-slate-400 mt-1">the problem I&apos;m solving</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500 mb-1">Market Fill Rate</p>
              <p className="text-2xl font-bold text-emerald-600 tabular-nums">{marketLiquidity}%</p>
              <p className="text-xs text-slate-400 mt-1">supply vs. demand</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500 mb-1">Fix Readiness</p>
              <p className="text-2xl font-bold text-blue-600 tabular-nums">{releaseReadinessScore}%</p>
              <p className="text-xs text-slate-400 mt-1">entry guide recommendation</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500 mb-1">Top Drop Reason</p>
              <p className="text-base font-bold text-amber-600">{topDropReason}</p>
              <p className="text-xs text-slate-400 mt-1">45% of all drops</p>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  3-PHASE INTERACTIVE GRID                                 */}
        {/* -------------------------------------------------------- */}
        <section id="strategy" className="pb-4 pt-4">
          <div className="border-t border-slate-200 pt-10 mb-6">
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              How I Would Work: Detect → Diagnose → Recommend
            </h2>
            <p className="text-sm text-slate-500">
              The Product Ops process I&apos;d follow — click a phase to see the details.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {(["detect", "diagnose", "deploy"] as Phase[]).map((phase) => {
              const cfg = PHASE_CONFIG[phase];
              const Icon = cfg.icon;
              const active = selectedPhase === phase;
              return (
                <button
                  key={phase}
                  onClick={() => setSelectedPhase(phase)}
                  className={`group text-left rounded-2xl border p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${
                    active
                      ? "border-blue-500 bg-blue-50/60 shadow-lg shadow-blue-100/50 ring-1 ring-blue-500/30"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 transition-colors duration-300 ${
                      active
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-sm text-slate-900">
                    {cfg.title}
                  </h3>
                  <p className="text-xs text-blue-600 font-medium mt-0.5">
                    {cfg.subtitle}
                  </p>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                    {cfg.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  MAIN INSIGHT PANEL                                       */}
        {/* -------------------------------------------------------- */}
        <section className="py-8">
          <div className="transition-all duration-500">
            {selectedPhase === "detect" && <DetectPanel />}
            {selectedPhase === "diagnose" && <DiagnosePanel />}
            {selectedPhase === "deploy" && <DeployPanel />}
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  SUPPORT SIGNALS + LIVE LOGS                              */}
        {/* -------------------------------------------------------- */}
        <section className="pb-12">
          <div className="border-t border-slate-200 pt-10 mb-6">
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              The Signals I&apos;d Watch
            </h2>
            <p className="text-sm text-slate-500">
              Support trends and marketplace data that tell Product Ops where to focus.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Support Signal Monitor */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <MessageSquare className="w-5 h-5 text-blue-500" />
                <h3 className="font-semibold text-base text-slate-900">
                  Support Signal Monitor
                </h3>
              </div>
              <div className="space-y-3">
                {SUPPORT_THEMES.map((theme, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2.5 h-2.5 rounded-full ${
                          theme.severity === "high"
                            ? "bg-red-500"
                            : "bg-amber-400"
                        }`}
                      />
                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          {theme.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {theme.trend}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md">
                      {theme.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Market Log */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <Activity className="w-5 h-5 text-emerald-400" />
                <h3 className="font-semibold text-base text-emerald-300">
                  Live Market Log
                </h3>
                <span className="ml-auto flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="text-xs text-emerald-500/80 font-mono">
                    LIVE
                  </span>
                </span>
              </div>
              <div className="space-y-2.5">
                {liveLogs.map((log, idx) => (
                  <div
                    key={log.id}
                    className={`flex items-start gap-3 px-3 py-2.5 rounded-lg transition-all duration-500 ${
                      idx === 0 ? "bg-slate-800/80" : "bg-transparent"
                    }`}
                  >
                    <span className="text-xs text-slate-500 font-mono whitespace-nowrap pt-0.5">
                      {log.time}
                    </span>
                    <span className="text-sm text-slate-300 leading-relaxed">
                      {log.message}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  ROLLOUT / SOP / STRATEGY                                 */}
        {/* -------------------------------------------------------- */}
        <section id="rollout" className="pb-16">
          <div className="border-t border-slate-200 pt-10 mb-6">
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              How I&apos;d Launch, Enable &amp; Measure
            </h2>
            <p className="text-sm text-slate-500">
              The operational playbook for rolling out the fix — what Product Ops owns end to end.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {/* Rollout Plan */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <Rocket className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-base text-slate-900 mb-3">
                Launch Plan
              </h3>
              <ul className="space-y-2.5">
                {[
                  "Write product brief & present to PM + Eng",
                  "Pilot with 12 high-risk facilities in Irvine, CA",
                  "Create support enablement docs & train team",
                  "A/B test: with vs. without entry guide",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* SOP Update */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-base text-slate-900 mb-3">
                SOPs &amp; Enablement
              </h3>
              <ul className="space-y-2.5">
                {[
                  "New support escalation path for arrival issues",
                  "New tag: \"entry_confusion\" for ticket tracking",
                  "Help center article: facility entry FAQ",
                  "Weekly signal digest for Product review",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Success Metrics */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <BarChart3 className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-base text-slate-900 mb-3">
                How I&apos;d Measure Success
              </h3>
              <ul className="space-y-2.5">
                {[
                  "Drop rate at pilot facilities: target −20% in 30 days",
                  "Urgent shift fill rate: +5pp improvement",
                  "Arrival-related support tickets: −35%",
                  "Worker NPS at pilot sites: +15 pts",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------------------------------------------ */}
      {/*  FOOTER / CTA                                                */}
      {/* ------------------------------------------------------------ */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="text-sm font-medium text-slate-700">
              Built by Amanda — Product Operations Concept for Clipboard Health
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Detect · Diagnose · Recommend · Enable · Measure
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/amandabinu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all duration-300 hover:scale-[1.02]"
            >
              <Heart className="w-4 h-4" /> Hire Me
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ================================================================== */
/*  PHASE PANELS                                                       */
/* ================================================================== */

/* ---- Phase 1: Detect / Spot the Pattern ------------------------- */
function DetectPanel() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 text-white p-6 sm:p-8 shadow-2xl">
      <div className="flex items-center gap-2 mb-2">
        <Zap className="w-5 h-5 text-amber-400" />
        <h3 className="font-semibold text-lg text-white">
          Spotting the Pattern
        </h3>
      </div>
      <p className="text-sm text-slate-400 mb-6">
        How I&apos;d monitor marketplace and support signals to catch reliability issues before they escalate.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Left — What I'd look at */}
        <div className="space-y-4">
          <div className="rounded-xl bg-slate-800 border border-slate-700 p-5 space-y-3">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">What I&apos;d Monitor</p>
            <div className="space-y-2.5">
              {[
                "Support ticket volume spikes — clustering by topic & facility",
                "0-hour cancellation trends — which shifts, which regions",
                "Fill probability drops — shifts at risk of going unfilled",
                "Worker NPS dips tied to specific facility experiences",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Search className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-300 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm text-slate-400 leading-relaxed">
            The goal isn&apos;t to build a complex system — it&apos;s to develop a regular cadence of reviewing these signals so patterns get caught early and escalated to the right team.
          </p>
        </div>

        {/* Right — Example finding */}
        <div className="space-y-4">
          <div className="rounded-xl bg-slate-800 border border-slate-700 p-5">
            <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-3">
              Example: What I Found
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Arrival-related tickets</span>
                <span className="text-sm font-bold text-red-400">+34% in 2 weeks</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Affected facilities</span>
                <span className="text-sm font-bold text-amber-400">12 in Irvine, CA area</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">0-hr cancellations linked</span>
                <span className="text-sm font-bold text-amber-400">23 this month</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-4">
            <p className="text-sm text-amber-300 font-medium flex items-center gap-1.5">
              <Bell className="w-4 h-4" /> Signal Worth Investigating
            </p>
            <p className="text-sm text-amber-400/70 mt-1 leading-relaxed">
              A cluster of support tickets all pointing to the same thing: workers can&apos;t find parking or building entrances. Time to dig deeper.
            </p>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4">
            <p className="text-sm text-emerald-300 font-medium flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4" /> Potential Impact
            </p>
            <p className="text-sm text-emerald-400/70 mt-1 leading-relaxed">
              If this is the root cause, fixing it could prevent ~47% of drops at these facilities. Worth a full diagnosis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Phase 2: Diagnose / Find the Root Cause -------------------- */
function DiagnosePanel() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg">
      <div className="flex items-center gap-2 mb-2">
        <BarChart3 className="w-5 h-5 text-blue-600" />
        <h3 className="font-semibold text-lg text-slate-900">
          Why Are Shifts Dropping?
        </h3>
      </div>
      <p className="text-sm text-slate-500 mb-6">
        I audited support tickets and ops feedback to find the highest-friction root cause worth solving.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left — Bar chart */}
        <div className="space-y-4">
          {DROP_REASONS.map((reason) => (
            <div key={reason.label} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">
                  {reason.label}
                </span>
                <span className="text-sm font-bold text-slate-900 tabular-nums">
                  {reason.pct}%
                </span>
              </div>
              <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full ${reason.color} transition-all duration-1000`}
                  style={{ width: `${reason.pct}%` }}
                />
              </div>
            </div>
          ))}

          <p className="text-sm text-slate-500 leading-relaxed pt-2">
            <strong>Parking Confusion</strong> causes nearly half of all drops.
            Workers can&apos;t find the lot, don&apos;t know which entrance to
            use, and arrive late. This is fixable with a product change.
          </p>
        </div>

        {/* Right — insight + loop */}
        <div className="space-y-5">
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Bell className="w-4 h-4 text-amber-600" />
              <h4 className="text-sm font-semibold text-amber-800">
                What Support Is Telling Us
              </h4>
            </div>
            <p className="text-sm text-amber-700 leading-relaxed">
              &quot;47 tickets in 2 weeks about parking or arrival confusion at
              Irvine facilities. Workers can&apos;t find the lot or the
              entrance after hours. This isn&apos;t a worker issue — it&apos;s a
              product gap.&quot;
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h4 className="text-sm font-semibold text-slate-700 mb-3">
              My Process: Feedback → Recommendation
            </h4>
            <div className="space-y-2.5">
              {[
                "Cluster support tickets by topic & facility",
                "Identify the root cause: arrival friction",
                "Validate with ops team & frontline data",
                "Write product recommendation with evidence",
                "Define rollout plan & success metrics",
              ].map((label, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm text-slate-600">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Phase 3: Recommend & Enable --------------------------------- */
function DeployPanel() {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 sm:p-8 shadow-lg">
      <div className="flex items-center gap-2 mb-2">
        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
        <h3 className="font-semibold text-lg text-slate-900">
          My Recommendation: Facility Entry Guide
        </h3>
      </div>
      <p className="text-sm text-slate-500 mb-6">
        Based on the diagnosis, here&apos;s the product fix I&apos;d recommend — with the business case, rollout plan, and how I&apos;d measure success.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left — the recommendation + expected impact */}
        <div className="space-y-5">
          <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
            <h4 className="text-sm font-semibold text-slate-900 mb-2">
              What I&apos;d Propose to PM & Engineering
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Add parking photos, entry directions, and check-in instructions
              directly in the worker&apos;s shift view. Workers currently have no
              idea where to park or how to enter — especially for night shifts.
              This causes late arrivals, cancellations, and a flood of support
              tickets. The fix is straightforward and high-impact.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm text-center">
              <p className="text-2xl font-bold text-emerald-600">−22%</p>
              <p className="text-xs text-slate-500 mt-1">Fewer Cancellations</p>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm text-center">
              <p className="text-2xl font-bold text-emerald-600">−40%</p>
              <p className="text-xs text-slate-500 mt-1">Arrival Support Tickets</p>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm text-center">
              <p className="text-2xl font-bold text-blue-600">+5pp</p>
              <p className="text-xs text-slate-500 mt-1">Urgent Shift Fill Rate</p>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm text-center">
              <p className="text-2xl font-bold text-blue-600">+18 pts</p>
              <p className="text-xs text-slate-500 mt-1">Worker NPS at Pilot Sites</p>
            </div>
          </div>
        </div>

        {/* Right — why now + what I'd own */}
        <div className="space-y-5">
          <div className="rounded-xl bg-white border border-emerald-200 p-5 shadow-sm">
            <h4 className="text-sm font-semibold text-emerald-800 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Why This Fix, Why Now
            </h4>
            <ul className="space-y-2.5">
              {[
                "Fixes the #1 drop reason (45% of all drops)",
                "Low engineering effort — mostly content + UI",
                "Cuts ~40% of arrival-related support contacts",
                "Clear ROI story for leadership buy-in",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-slate-600"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-blue-50 border border-blue-200 p-5">
            <h4 className="text-sm font-semibold text-blue-800 mb-3 flex items-center gap-1.5">
              <Users className="w-4 h-4" /> What I&apos;d Own in the Rollout
            </h4>
            <div className="space-y-2">
              {[
                { task: "Write the product rec & brief", owner: "Product Ops" },
                { task: "Coordinate pilot facilities", owner: "Ops + Facilities" },
                { task: "Create support enablement docs", owner: "Product Ops" },
                { task: "Define success metrics & track", owner: "Product Ops" },
                { task: "Weekly update to PM & Eng", owner: "Product Ops" },
              ].map((t) => (
                <div
                  key={t.task}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="font-medium text-blue-700">{t.task}</span>
                  <span className="text-blue-500 text-xs">{t.owner}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
