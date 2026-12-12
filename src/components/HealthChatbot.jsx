import React, { useEffect, useRef, useState } from 'react';
import {
  Send,
  Bot,
  User,
  Sparkles,
  CheckCircle2,
  Stethoscope,
  ClipboardCheck,
  AlertTriangle,
  Trash2,
  Loader2,
} from 'lucide-react';
import { QUICK_PROMPTS } from '../data/initialData';

function renderInlineFormatting(text) {
  // Split on **bold** or *italic* segments cleanly
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-slate-700">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function getSectionMeta(title) {
  const lower = title.toLowerCase();
  if (lower.includes('adherence')) {
    return {
      icon: CheckCircle2,
      wrapper: 'bg-teal-50/75 border-teal-200/80',
      titleColor: 'text-teal-800',
      iconColor: 'text-teal-600',
    };
  }
  if (lower.includes('symptom') || lower.includes('insight')) {
    return {
      icon: Stethoscope,
      wrapper: 'bg-cyan-50/70 border-cyan-200/80',
      titleColor: 'text-cyan-900',
      iconColor: 'text-cyan-700',
    };
  }
  if (lower.includes('action') || lower.includes('recommend')) {
    return {
      icon: ClipboardCheck,
      wrapper: 'bg-emerald-50/75 border-emerald-200/80',
      titleColor: 'text-emerald-900',
      iconColor: 'text-emerald-600',
    };
  }
  if (lower.includes('disclaimer')) {
    return {
      icon: AlertTriangle,
      wrapper: 'bg-amber-50/70 border-amber-200/80',
      titleColor: 'text-amber-900',
      iconColor: 'text-amber-600',
    };
  }
  return {
    icon: Sparkles,
    wrapper: 'bg-slate-50 border-slate-200/80',
    titleColor: 'text-slate-800',
    iconColor: 'text-teal-600',
  };
}

function StructuredAIMessage({ content }) {
  const lines = content.split('\n');
  const sections = [];
  let current = { title: '', items: [] };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) return;
    if (line.startsWith('### ')) {
      if (current.title || current.items.length > 0) {
        sections.push(current);
      }
      current = { title: line.replace(/^###\s+/, ''), items: [] };
    } else {
      current.items.push(line);
    }
  });

  if (current.title || current.items.length > 0) {
    sections.push(current);
  }

  return (
    <div className="space-y-2">
      {sections.map((sec, idx) => {
        if (!sec.title) {
          return (
            <div key={idx} className="space-y-1 text-xs sm:text-[13px] leading-relaxed text-slate-700">
              {sec.items.map((item, i) => (
                <p key={i}>{renderInlineFormatting(item.replace(/^[-*]\s+/, ''))}</p>
              ))}
            </div>
          );
        }

        const meta = getSectionMeta(sec.title);
        const Icon = meta.icon;

        return (
          <div
            key={idx}
            className={`rounded-xl border px-3 py-2.5 ${meta.wrapper}`}
          >
            <div className={`flex items-center gap-1.5 text-xs font-bold ${meta.titleColor}`}>
              <Icon className={`h-3.5 w-3.5 shrink-0 ${meta.iconColor}`} />
              <span>{sec.title}</span>
            </div>
            <div className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700">
              {sec.items.map((item, i) => {
                const isBullet = item.startsWith('- ') || item.startsWith('* ');
                const clean = item.replace(/^[-*]\s+/, '');
                return isBullet ? (
                  <div key={i} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
                    <span>{renderInlineFormatting(clean)}</span>
                  </div>
                ) : (
                  <p key={i}>{renderInlineFormatting(clean)}</p>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function HealthChatbot({
  messages,
  isLoading,
  onSendMessage,
  onClearChat,
  aiSettings,
}) {
  const [input, setInput] = useState('');
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const isOpenAI = aiSettings.provider === 'openai' && aiSettings.openaiKey?.trim();

  return (
    <section
      aria-label="AI Health Assistant Chatbot"
      className="flex flex-col rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden h-full"
    >
      {/* Chat Header */}
      <div className="px-4 py-3 border-b border-slate-100 bg-gradient-to-r from-emerald-50/70 via-teal-50/50 to-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-xs">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900">
                AI Health Assistant
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-semibold">
                <Sparkles className="h-2.5 w-2.5" />
                {isOpenAI ? 'OpenAI Connected' : 'Smart Responder'}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Structured UN SDG 3 medication, symptom &amp; lifestyle guidance
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClearChat}
          title="Clear conversation"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 transition cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Clear</span>
        </button>
      </div>

      {/* Chat Messages Area */}
      <div
        ref={scrollContainerRef}
        className="flex-1 p-4 space-y-4 overflow-y-auto custom-scrollbar max-h-[430px] bg-slate-50/40"
      >
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                  isUser
                    ? 'bg-teal-600 border-teal-700 text-white'
                    : 'bg-white border-emerald-200 text-emerald-700 shadow-2xs'
                }`}
              >
                {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
              </div>

              <div
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 shadow-2xs ${
                  isUser
                    ? 'bg-teal-600 text-white rounded-tr-xs'
                    : 'bg-white border border-slate-200/90 text-slate-800 rounded-tl-xs'
                }`}
              >
                {isUser ? (
                  <p className="text-xs sm:text-[13px] leading-relaxed">{msg.content}</p>
                ) : (
                  <StructuredAIMessage content={msg.content} />
                )}

                <div
                  className={`mt-1.5 flex items-center justify-between gap-3 text-[10px] ${
                    isUser ? 'text-teal-100' : 'text-slate-400'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {!isUser && msg.provider && <span>{msg.provider}</span>}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white border border-emerald-200 text-emerald-700">
              <Bot className="h-3.5 w-3.5" />
            </div>
            <div className="rounded-2xl rounded-tl-xs bg-white border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600 flex items-center gap-2">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-teal-600" />
              <span>Analyzing medication context &amp; SDG 3 guidelines...</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompt Chips & Input */}
      <div className="p-3.5 border-t border-slate-100 bg-white space-y-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">Quick Prompts:</span>
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isLoading}
              onClick={() => onSendMessage(prompt)}
              className="rounded-full border border-teal-200 bg-teal-50/70 hover:bg-teal-100 hover:border-teal-300 px-2.5 py-1 text-[11px] font-medium text-teal-800 transition disabled:opacity-50 cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about missed doses, BP diet, hydration, or side effects..."
            aria-label="Ask MediCare AI"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white px-3.5 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white px-4 py-2 text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer disabled:cursor-not-allowed"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </section>
  );
}
