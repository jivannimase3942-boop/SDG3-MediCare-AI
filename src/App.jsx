import React, { useEffect, useState } from 'react';
import { Bot, BookOpen } from 'lucide-react';
import HeaderBanner from './components/HeaderBanner';
import SummaryCards from './components/SummaryCards';
import MedicationTracker from './components/MedicationTracker';
import HealthChatbot from './components/HealthChatbot';
import ResourceGrid from './components/ResourceGrid';
import SettingsModal from './components/SettingsModal';
import { INITIAL_CHAT_MESSAGES, INITIAL_MEDICATIONS } from './data/initialData';
import { sendHealthAssistantMessage } from './services/aiService';

const STORAGE_KEYS = {
  meds: 'medicare_ai_medications_v1',
  chat: 'medicare_ai_chat_v1',
  settings: 'medicare_ai_settings_v1',
};

function loadStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function formatCurrentTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function App() {
  const [medications, setMedications] = useState(() =>
    loadStored(STORAGE_KEYS.meds, INITIAL_MEDICATIONS)
  );
  const [messages, setMessages] = useState(() =>
    loadStored(STORAGE_KEYS.chat, INITIAL_CHAT_MESSAGES)
  );
  const [aiSettings, setAiSettings] = useState(() =>
    loadStored(STORAGE_KEYS.settings, {
      provider: 'fallback',
      openaiKey: '',
      openaiModel: 'gpt-4o-mini',
      hfToken: '',
      hfModel: 'mistralai/Mistral-7B-Instruct-v0.3',
    })
  );

  const [activeTab, setActiveTab] = useState('assistant');
  const [isLoadingChat, setIsLoadingChat] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.meds, JSON.stringify(medications));
    } catch {
      // Ignore storage quota errors
    }
  }, [medications]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.chat, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(aiSettings));
    } catch {
      // Ignore storage quota errors
    }
  }, [aiSettings]);

  const handleAddMedication = (newMed) => {
    setMedications((prev) => [
      ...prev,
      {
        id: `med-${Date.now()}`,
        ...newMed,
        taken: false,
      },
    ]);
  };

  const handleToggleMedication = (id) => {
    setMedications((prev) =>
      prev.map((med) => (med.id === id ? { ...med, taken: !med.taken } : med))
    );
  };

  const handleDeleteMedication = (id) => {
    setMedications((prev) => prev.filter((med) => med.id !== id));
  };

  const handleSendMessage = async (text) => {
    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      timestamp: formatCurrentTime(),
      content: text,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setIsLoadingChat(true);

    try {
      const result = await sendHealthAssistantMessage({
        query: text,
        history: nextHistory,
        medications,
        settings: aiSettings,
      });

      const assistantMsg = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        timestamp: formatCurrentTime(),
        provider: result.providerLabel,
        content: result.warning
          ? `${result.content}\n\n*Note: Live API fallback triggered (${result.warning}).*`
          : result.content,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setIsLoadingChat(false);
    }
  };

  const handleClearChat = () => {
    setMessages([INITIAL_CHAT_MESSAGES[0]]);
  };

  const handleResetDemo = () => {
    setMedications(INITIAL_MEDICATIONS);
    setMessages(INITIAL_CHAT_MESSAGES);
    setActiveTab('assistant');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <HeaderBanner
        aiSettings={aiSettings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onResetDemo={handleResetDemo}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
        {/* 1. Summary Overview Cards */}
        <SummaryCards
          medications={medications}
          aiSettings={aiSettings}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        {/* 2 & 3. Main Two-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Smart Medication Reminder & Tracking Panel */}
          <div className="lg:col-span-5">
            <MedicationTracker
              medications={medications}
              onAddMedication={handleAddMedication}
              onToggleMedication={handleToggleMedication}
              onDeleteMedication={handleDeleteMedication}
            />
          </div>

          {/* Center/Right Column: Tabbed AI Assistant & Dedicated SDG 3 Resources */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {/* Tab Navigation */}
            <div
              role="tablist"
              aria-label="Primary Workspace Views"
              className="inline-flex self-start rounded-xl bg-white border border-slate-200 p-1 shadow-2xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'assistant'}
                onClick={() => setActiveTab('assistant')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  activeTab === 'assistant'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-teal-700 hover:bg-teal-50/50'
                }`}
              >
                <Bot className="h-3.5 w-3.5" />
                <span>AI Health Assistant</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'resources'}
                onClick={() => setActiveTab('resources')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  activeTab === 'resources'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-teal-700 hover:bg-teal-50/50'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>SDG 3 Health Resources</span>
              </button>
            </div>

            {activeTab === 'assistant' ? (
              <div className="flex-1">
                <HealthChatbot
                  messages={messages}
                  isLoading={isLoadingChat}
                  onSendMessage={handleSendMessage}
                  onClearChat={handleClearChat}
                  aiSettings={aiSettings}
                />
              </div>
            ) : (
              <div className="flex-1 rounded-2xl bg-white border border-slate-200/90 p-4 shadow-xs">
                <ResourceGrid expanded />
              </div>
            )}
          </div>
        </div>

        {/* 4. Resource Recommendation Bottom Grid (visible on main dashboard view) */}
        {activeTab === 'assistant' && <ResourceGrid />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-3.5 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            <strong className="text-teal-700">MediCare AI</strong> · Supporting UN Sustainable Development Goal 3 (Good Health &amp; Well-Being)
          </span>
          <span>
            Educational tool only — consult a qualified healthcare professional for diagnosis or prescription changes.
          </span>
        </div>
      </footer>

      {isSettingsOpen && (
        <SettingsModal
          settings={aiSettings}
          onSave={setAiSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </div>
  );
}
