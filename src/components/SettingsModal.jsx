import React, { useState } from 'react';
import { X, KeyRound, Cpu, ShieldCheck, Sparkles } from 'lucide-react';

export default function SettingsModal({ settings, onSave, onClose }) {
  const [provider, setProvider] = useState(settings.provider || 'fallback');
  const [openaiKey, setOpenaiKey] = useState(settings.openaiKey || '');
  const [openaiModel, setOpenaiModel] = useState(settings.openaiModel || 'gpt-4o-mini');
  const [hfToken, setHfToken] = useState(settings.hfToken || '');
  const [hfModel, setHfModel] = useState(
    settings.hfModel || 'mistralai/Mistral-7B-Instruct-v0.3'
  );

  const handleSave = (e) => {
    e.preventDefault();
    onSave({
      provider,
      openaiKey: openaiKey.trim(),
      openaiModel,
      hfToken: hfToken.trim(),
      hfModel: hfModel.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-settings-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-teal-600 to-emerald-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4.5 w-4.5" />
            <h2 id="ai-settings-title" className="text-sm font-bold">
              AI / NLP Engine Configuration
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/15 transition cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-5 space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Select AI Backend Mode
            </label>

            <div className="grid grid-cols-1 gap-2">
              <label
                className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition ${
                  provider === 'fallback'
                    ? 'border-teal-500 bg-teal-50/70'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="provider"
                  value="fallback"
                  checked={provider === 'fallback'}
                  onChange={() => setProvider('fallback')}
                  className="mt-0.5 accent-teal-600"
                />
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Built-in Smart Fallback Responder (Recommended Demo)
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Works offline out-of-the-box with zero API key; context-aware of your tracked medications.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition ${
                  provider === 'openai'
                    ? 'border-teal-500 bg-teal-50/70'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="provider"
                  value="openai"
                  checked={provider === 'openai'}
                  onChange={() => setProvider('openai')}
                  className="mt-0.5 accent-teal-600"
                />
                <div>
                  <p className="text-xs font-bold text-slate-900">OpenAI API (Live LLM)</p>
                  <p className="text-[11px] text-slate-600">
                    Connect your own OpenAI API key for live structured medical literacy responses.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition ${
                  provider === 'huggingface'
                    ? 'border-teal-500 bg-teal-50/70'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="provider"
                  value="huggingface"
                  checked={provider === 'huggingface'}
                  onChange={() => setProvider('huggingface')}
                  className="mt-0.5 accent-teal-600"
                />
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Hugging Face Transformers Inference
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Modular endpoint for open-source medical or instruct models via HF token.
                  </p>
                </div>
              </label>
            </div>
          </div>

          {provider === 'openai' && (
            <div className="space-y-3 rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                  <KeyRound className="h-3.5 w-3.5 text-teal-600" />
                  OpenAI API Key
                </label>
                <input
                  type="password"
                  value={openaiKey}
                  onChange={(e) => setOpenaiKey(e.target.value)}
                  placeholder="sk-..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                  <Cpu className="h-3.5 w-3.5 text-teal-600" />
                  Model
                </label>
                <select
                  value={openaiModel}
                  onChange={(e) => setOpenaiModel(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                >
                  <option value="gpt-4o-mini">gpt-4o-mini (Fast &amp; Cost-Effective)</option>
                  <option value="gpt-4o">gpt-4o</option>
                  <option value="gpt-4.1-mini">gpt-4.1-mini</option>
                </select>
              </div>
            </div>
          )}

          {provider === 'huggingface' && (
            <div className="space-y-3 rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                  <KeyRound className="h-3.5 w-3.5 text-teal-600" />
                  Hugging Face Access Token
                </label>
                <input
                  type="password"
                  value={hfToken}
                  onChange={(e) => setHfToken(e.target.value)}
                  placeholder="hf_..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                  <Cpu className="h-3.5 w-3.5 text-teal-600" />
                  Transformers Model Repo
                </label>
                <input
                  type="text"
                  value={hfModel}
                  onChange={(e) => setHfModel(e.target.value)}
                  placeholder="mistralai/Mistral-7B-Instruct-v0.3"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
            </div>
          )}

          <div className="flex items-start gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] text-emerald-900">
            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              API keys are stored locally in your browser&apos;s <code className="font-mono">localStorage</code> and are never sent to any third-party server other than your chosen AI provider.
            </span>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 text-xs font-semibold shadow-xs transition cursor-pointer"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
