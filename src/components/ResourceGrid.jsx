import React, { useState } from 'react';
import {
  HeartHandshake,
  ClipboardList,
  Baby,
  PhoneCall,
  ArrowUpRight,
  X,
  CheckSquare,
  Square,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { SDG_RESOURCES } from '../data/initialData';

const ICON_MAP = {
  'res-who-bp': HeartHandshake,
  'res-screening': ClipboardList,
  'res-maternal': Baby,
  'res-emergency': PhoneCall,
};

const ACCENT_STYLES = {
  teal: {
    iconBg: 'bg-teal-50 text-teal-700 border-teal-200',
    tag: 'bg-teal-50 text-teal-800 border-teal-200',
    button: 'bg-teal-600 hover:bg-teal-700 text-white',
    border: 'hover:border-teal-300',
  },
  emerald: {
    iconBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    tag: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    border: 'hover:border-emerald-300',
  },
  cyan: {
    iconBg: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    tag: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    button: 'bg-cyan-700 hover:bg-cyan-800 text-white',
    border: 'hover:border-cyan-300',
  },
  rose: {
    iconBg: 'bg-rose-50 text-rose-700 border-rose-200',
    tag: 'bg-rose-50 text-rose-800 border-rose-200',
    button: 'bg-rose-600 hover:bg-rose-700 text-white',
    border: 'hover:border-rose-300',
  },
};

export default function ResourceGrid({ expanded = false }) {
  const [selectedResource, setSelectedResource] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (resId, idx) => {
    const key = `${resId}-${idx}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section aria-label="UN SDG 3 Health and Wellness Resources" className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Verified UN SDG 3 Health &amp; Wellness Resources
          </h2>
          <p className="text-xs text-slate-500">
            Curated clinical guidelines, preventive screening checklists, maternal care, and 24/7 emergency triage
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-[11px] font-semibold text-teal-800">
          UN Sustainable Development Goal 3
        </span>
      </div>

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          expanded ? 'lg:grid-cols-2 gap-4' : 'lg:grid-cols-4 gap-3.5'
        }`}
      >
        {SDG_RESOURCES.map((res) => {
          const Icon = ICON_MAP[res.id] || HeartHandshake;
          const styles = ACCENT_STYLES[res.accent] || ACCENT_STYLES.teal;

          return (
            <article
              key={res.id}
              className={`flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 p-4 shadow-xs hover:shadow-sm transition ${styles.border}`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${styles.iconBg}`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${styles.tag}`}
                  >
                    {res.category}
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-bold text-slate-900 leading-snug">
                  {res.title}
                </h3>

                <p className="mt-1 text-[11px] font-semibold text-teal-700">{res.sdgBadge}</p>

                <p className="mt-2 text-xs leading-relaxed text-slate-600">{res.summary}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedResource(res)}
                  className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold shadow-2xs transition cursor-pointer ${styles.button}`}
                >
                  <span>{res.actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Resource Detail / Interactive Checklist Modal */}
      {selectedResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-teal-50 to-emerald-50 flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center rounded-full bg-white border border-teal-200 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">
                  {selectedResource.category} · {selectedResource.sdgBadge}
                </span>
                <h3 id="resource-modal-title" className="mt-1.5 text-base font-bold text-slate-900">
                  {selectedResource.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-slate-800 transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {selectedResource.summary}
              </p>

              {selectedResource.id === 'res-emergency' && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 flex items-start gap-2.5 text-xs text-rose-900">
                  <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Immediate Emergency Numbers (India National Helplines)</p>
                    <p className="mt-0.5">
                      <strong>108</strong> (24/7 Ambulance &amp; Emergency) ·{' '}
                      <strong>104</strong> (24/7 Health Advisory) ·{' '}
                      <strong>112</strong> (Unified Emergency)
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {selectedResource.id === 'res-screening'
                    ? 'Interactive Preventive Checklist'
                    : 'Key Actionable Guidelines'}
                </p>
                <ul className="space-y-2">
                  {selectedResource.highlights.map((item, idx) => {
                    const checked = !!checkedItems[`${selectedResource.id}-${idx}`];
                    return (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => toggleCheck(selectedResource.id, idx)}
                          className={`w-full text-left flex items-start gap-2.5 rounded-xl border p-2.5 text-xs leading-relaxed transition cursor-pointer ${
                            checked
                              ? 'bg-emerald-50/70 border-emerald-200 text-slate-600 line-through'
                              : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:border-teal-300'
                          }`}
                        >
                          {checked ? (
                            <CheckSquare className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <Square className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                          )}
                          <span>{item}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
              <a
                href={selectedResource.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 hover:underline"
              >
                <span>Open Official WHO Resource</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-4 py-1.5 text-xs font-semibold transition cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
