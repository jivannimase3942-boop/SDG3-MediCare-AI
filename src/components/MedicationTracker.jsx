import React, { useState } from 'react';
import {
  Pill,
  Plus,
  Check,
  Clock,
  Trash2,
  CalendarClock,
} from 'lucide-react';

const FREQUENCY_OPTIONS = [
  'Once Daily (Morning)',
  'Once Daily (Afternoon)',
  'Once Daily (Evening)',
  'Twice Daily (With Meals)',
  'As Needed (PRN)',
];

export default function MedicationTracker({
  medications,
  onAddMedication,
  onToggleMedication,
  onDeleteMedication,
}) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('20:00');
  const [frequency, setFrequency] = useState(FREQUENCY_OPTIONS[2]);
  const [error, setError] = useState('');

  const total = medications.length;
  const takenCount = medications.filter((m) => m.taken).length;
  const adherencePct = total > 0 ? Math.round((takenCount / total) * 100) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !dosage.trim() || !time) {
      setError('Please enter medicine name, dosage, and time.');
      return;
    }

    onAddMedication({
      name: name.trim(),
      dosage: dosage.trim(),
      time,
      frequency,
    });

    setName('');
    setDosage('');
    setTime('20:00');
    setError('');
  };

  return (
    <section
      aria-label="Smart Medication Reminder and Tracker"
      className="flex flex-col rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden h-full"
    >
      {/* Panel Header */}
      <div className="px-4 py-3.5 border-b border-slate-100 bg-gradient-to-r from-teal-50/70 to-emerald-50/50 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white shadow-xs">
            <Pill className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Medication Reminder &amp; Tracker
            </h2>
            <p className="text-xs text-slate-500">
              Mark daily doses to update adherence live
            </p>
          </div>
        </div>
        <span className="inline-flex items-center rounded-full bg-teal-100/80 text-teal-800 px-2.5 py-0.5 text-xs font-bold">
          {adherencePct}%
        </span>
      </div>

      {/* Add Medication Form */}
      <form onSubmit={handleSubmit} className="p-4 border-b border-slate-100 bg-slate-50/60 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
            Add New Reminder
          </span>
          {error && <span className="text-[11px] font-medium text-rose-600">{error}</span>}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            placeholder="Medicine (e.g., Lisinopril)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Medicine Name"
            className="col-span-2 sm:col-span-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
          <input
            type="text"
            placeholder="Dosage (e.g., 10 mg)"
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
            aria-label="Dosage"
            className="col-span-2 sm:col-span-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>

        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-5">
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              aria-label="Reminder Time"
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
          <div className="col-span-7">
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              aria-label="Frequency"
              className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            >
              {FREQUENCY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-3 py-2 text-xs font-semibold shadow-xs transition cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Medication Reminder
        </button>
      </form>

      {/* Daily Checklist */}
      <div className="flex-1 p-4 space-y-2.5 overflow-y-auto custom-scrollbar max-h-[380px]">
        <div className="flex items-center justify-between text-xs text-slate-500 pb-0.5">
          <span className="font-semibold text-slate-700">Today&apos;s Dose Checklist</span>
          <span>
            {takenCount} of {total} taken
          </span>
        </div>

        {medications.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
            No reminders yet. Add a medication above to start tracking adherence.
          </div>
        ) : (
          medications.map((med) => (
            <div
              key={med.id}
              className={`group flex items-center justify-between gap-2.5 rounded-xl border p-3 transition ${
                med.taken
                  ? 'border-emerald-200/80 bg-emerald-50/40'
                  : 'border-slate-200 bg-white hover:border-teal-300'
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => onToggleMedication(med.id)}
                  aria-label={`Mark ${med.name} as ${med.taken ? 'Pending' : 'Taken'}`}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition cursor-pointer ${
                    med.taken
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-slate-300 hover:border-teal-500 text-transparent'
                  }`}
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </button>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`text-sm font-semibold truncate ${
                        med.taken ? 'text-slate-600 line-through decoration-emerald-500/60' : 'text-slate-900'
                      }`}
                    >
                      {med.name}
                    </span>
                    <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600">
                      {med.dosage}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1 font-medium text-teal-700">
                      <Clock className="h-3 w-3" />
                      {med.time}
                    </span>
                    <span className="inline-flex items-center gap-1 truncate">
                      <CalendarClock className="h-3 w-3" />
                      {med.frequency}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleMedication(med.id)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                    med.taken
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                  }`}
                >
                  {med.taken ? 'Taken' : 'Pending'}
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteMedication(med.id)}
                  title="Remove reminder"
                  aria-label={`Delete ${med.name}`}
                  className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
