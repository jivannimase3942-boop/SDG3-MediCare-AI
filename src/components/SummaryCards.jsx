import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  BellRing,
  Bot,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';

function computeNextDose(medications, now) {
  const pending = medications.filter((m) => !m.taken);
  if (pending.length === 0) {
    return {
      primary: 'All Caught Up',
      sub: '100% of today’s doses completed',
      badge: 'Completed',
      badgeTone: 'emerald',
    };
  }

  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const sorted = [...pending].sort((a, b) => a.time.localeCompare(b.time));
  let nextMed = sorted.find((m) => {
    const [h, min] = m.time.split(':').map(Number);
    return h * 60 + min >= nowMinutes;
  });

  let isTomorrowOrLate = false;
  if (!nextMed) {
    nextMed = sorted[0];
    isTomorrowOrLate = true;
  }

  const [h, min] = nextMed.time.split(':').map(Number);
  const medMinutes = h * 60 + min;
  const diff = isTomorrowOrLate ? medMinutes + 24 * 60 - nowMinutes : medMinutes - nowMinutes;
  const hrs = Math.floor(diff / 60);
  const mins = diff % 60;

  const countdown = hrs > 0 ? `in ${hrs}h ${mins}m` : `in ${mins}m`;

  return {
    primary: `${nextMed.time} (${countdown})`,
    sub: `${nextMed.name} · ${nextMed.dosage}`,
    badge: isTomorrowOrLate ? 'Upcoming' : 'Due Next',
    badgeTone: 'amber',
  };
}

export default function SummaryCards({ medications, aiSettings, onOpenSettings }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const total = medications.length;
  const taken = medications.filter((m) => m.taken).length;
  const pendingCount = total - taken;
  const adherencePct = total > 0 ? Math.round((taken / total) * 100) : 0;

  const nextDose = computeNextDose(medications, now);

  const isOpenAI = aiSettings.provider === 'openai' && aiSettings.openaiKey?.trim();
  const isHF = aiSettings.provider === 'huggingface' && aiSettings.hfToken?.trim();

  const aiTitle = isOpenAI
    ? `OpenAI (${aiSettings.openaiModel || 'gpt-4o-mini'})`
    : isHF
      ? 'Hugging Face NLP'
      : 'Smart Fallback Ready';

  const aiSub = isOpenAI
    ? 'Live cloud LLM inference active'
    : isHF
      ? 'Transformers inference connected'
      : 'Offline clinical guidance active';

  return (
    <section aria-label="Health Overview Metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {/* Card 1: Today's Medication Adherence */}
      <div className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-xs hover:shadow-sm transition">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Today&apos;s Adherence
            </p>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">{adherencePct}%</span>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md">
                <TrendingUp className="h-3 w-3" />
                {taken}/{total} taken
              </span>
            </div>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-3">
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-500"
              style={{ width: `${adherencePct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Card 2: Upcoming Dose Timer */}
      <div className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-xs hover:shadow-sm transition">
        <div className="flex items-start justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Upcoming Dose Timer
            </p>
            <p className="mt-1.5 text-xl font-bold text-slate-900 truncate">
              {nextDose.primary}
            </p>
            <p className="mt-1 text-xs text-slate-600 truncate">{nextDose.sub}</p>
          </div>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600 border border-teal-100">
            <Clock className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Card 3: Active Health Reminders */}
      <div className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-xs hover:shadow-sm transition">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Active Reminders
            </p>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">{total}</span>
              <span className="text-xs font-medium text-slate-600">scheduled today</span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {pendingCount > 0 ? (
                <span className="text-amber-700 font-medium">
                  {pendingCount} dose{pendingCount > 1 ? 's' : ''} pending
                </span>
              ) : (
                <span className="text-emerald-700 font-medium">All reminders completed</span>
              )}
            </p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 border border-cyan-100">
            <BellRing className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Card 4: AI Assistant Status */}
      <button
        type="button"
        onClick={onOpenSettings}
        className="text-left rounded-xl bg-white border border-slate-200/90 p-4 shadow-xs hover:border-teal-300 hover:shadow-sm transition group cursor-pointer"
      >
        <div className="flex items-start justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              AI Assistant Status
            </p>
            <div className="mt-1.5 flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="text-base font-bold text-slate-900 truncate">{aiTitle}</span>
            </div>
            <p className="mt-1 text-xs text-teal-700 font-medium flex items-center gap-0.5 group-hover:underline">
              <span className="truncate">{aiSub}</span>
              <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            </p>
          </div>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
            <Bot className="h-5 w-5" />
          </div>
        </div>
      </button>
    </section>
  );
}
