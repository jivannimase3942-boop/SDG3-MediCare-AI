import React from 'react';
import {
  HeartPulse,
  Globe2,
  Settings,
  RotateCcw,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

export default function HeaderBanner({ aiSettings, onOpenSettings, onResetDemo }) {
  const isOpenAI = aiSettings.provider === 'openai' && aiSettings.openaiKey?.trim();
  const isHF = aiSettings.provider === 'huggingface' && aiSettings.hfToken?.trim();

  const statusLabel = isOpenAI
    ? 'OpenAI API Active'
    : isHF
      ? 'Hugging Face Active'
      : 'Smart Fallback Active';

  return (
    <header className="bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 text-white shadow-sm border-b border-teal-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Brand & SDG 3 Title */}
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 shadow-inner">
              <HeartPulse className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                  MediCare AI — UN SDG 3: Good Health &amp; Well-Being
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-900/35 border border-white/20 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-50">
                  <Globe2 className="h-3 w-3" />
                  SDG 3.4 · 3.8
                </span>
              </div>
              <p className="text-xs sm:text-sm text-teal-50/90 mt-0.5">
                Smart Health Assistant, Preventive Care &amp; Daily Medication Adherence Tracker
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 self-start sm:self-center">
            <div className="hidden md:flex items-center gap-1.5 rounded-lg bg-white/10 border border-white/20 px-2.5 py-1.5 text-xs font-medium text-teal-50">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-200" />
              <span>Medical-Grade UI</span>
            </div>

            <button
              type="button"
              onClick={onResetDemo}
              title="Reset sample medications & chat"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Demo</span>
            </button>

            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white text-teal-800 hover:bg-teal-50 px-3 py-1.5 text-xs font-semibold shadow-sm transition cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>{statusLabel}</span>
              <Settings className="h-3.5 w-3.5 text-teal-600 ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
