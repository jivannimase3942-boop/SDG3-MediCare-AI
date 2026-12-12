# MediCare AI: Smart Health Assistant & Medication Tracker

> **Aligned with UN Sustainable Development Goal 3 (SDG 3): Good Health and Well-Being**  
> A modern, responsive healthcare companion combining real-time daily medication adherence tracking, structured AI health guidance, and verified preventive health resources.

---

## Table of Contents
- [Problem Statement](#problem-statement)
- [Project Objective](#project-objective)
- [UN SDG 3 Alignment](#un-sdg-3-alignment)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [AI Integration Guide](#ai-integration-guide)
- [Future Scope](#future-scope)

---

## Problem Statement

Medication non-adherence and fragmented health literacy remain major global barriers to managing chronic conditions such as hypertension, diabetes, and dyslipidemia. According to the World Health Organization (WHO), nearly **50% of patients with chronic illnesses** do not take their medications as prescribed, leading to preventable complications, avoidable emergency visits, and worsened long-term outcomes. Many patients also lack immediate, structured, trustworthy answers when they miss a dose, experience mild side effects (such as morning dizziness), or seek preventive screening guidance.

---

## Project Objective

**MediCare AI** aims to empower patients and caregivers with an accessible, medical-grade digital assistant that:
1. Simplifies daily medication tracking with instant adherence feedback and upcoming dose timers.
2. Delivers structured, safety-first health guidance (Adherence Tip, Symptom Insight, Recommended Action, and Medical Disclaimer) through an intuitive conversational AI interface that works both offline via a smart NLP fallback engine and online via OpenAI or Hugging Face Transformers.
3. Centralizes curated WHO & UN SDG 3 wellness resources, interactive preventive screening checklists, and 24/7 emergency helplines (`104` / `108`) in one clutter-free dashboard.

---

## UN SDG 3 Alignment

- **SDG 3.1 & 3.2:** Dedicated Maternal & Child Wellness Guidelines covering antenatal care contacts, supplementation, and immunization milestones.
- **SDG 3.4:** Reduction of premature mortality from non-communicable diseases (NCDs) through structured hypertension, diabetes, and lipid medication adherence support.
- **SDG 3.8:** Advancing universal health literacy with accessible preventive screening checklists and transparent health guidance.
- **SDG 3.d:** Strengthening early warning and emergency preparedness with instant access to `104` / `108` triage guidance.

---

## Key Features

1. **Main Dashboard & Overview Metric Cards**
   - Clean medical-grade teal/emerald and white interface with a dedicated UN SDG 3 header banner.
   - Live summary cards for **Today's Medication Adherence (%)**, **Upcoming Dose Timer**, **Active Health Reminders**, and **AI Assistant Status**.

2. **Smart Medication Reminder & Tracking Panel**
   - Add custom reminders with **Medicine Name**, **Dosage**, **Time**, and **Frequency**.
   - Interactive daily checklist pre-populated with realistic regimens (`Vitamin D3`, `Metformin 500mg`, `Atorvastatin 10mg`, `Amlodipine 5mg`).
   - One-click **Taken / Pending** status toggling with real-time adherence percentage updates and browser `localStorage` persistence.

3. **Modular AI Health Assistant Chatbot**
   - Pre-loaded realistic sample consultation demonstrating structured guidance for a missed evening blood pressure dose and morning dizziness.
   - Structured visual response cards highlighting **Adherence Tip**, **Symptom Insight**, **Recommended Action**, and **Medical Disclaimer**.
   - One-click quick-prompt chips (`Diet for high blood pressure`, `Side effects of skipping doses`, `Daily hydration goal`, `Safe tips for missed Metformin dose`).
   - Built-in **Smart Fallback Responder** (works out of the box with no API key) plus a **Settings Modal** to connect your own **OpenAI API key** or **Hugging Face Transformers** endpoint.

4. **Curated UN SDG 3 Resource Recommendation Section**
   - Available both as a dedicated tab and a clean bottom dashboard grid:
     - **WHO Hypertension & Heart Health Management Guide**
     - **Preventive Annual Health Screening Checklist** (interactive checkable modal)
     - **Maternal & Child Wellness Guidelines (UN SDG 3.1/3.2)**
     - **24/7 National Emergency Health Helplines (`104` / `108`) & Triage Tips**

---

## Tech Stack

- **Frontend Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React (`lucide-react`)
- **AI / NLP Layer:** Modular `src/services/aiService.js` supporting:
  - Built-in Context-Aware Smart Fallback Engine (zero-config default)
  - OpenAI Chat Completions API (`gpt-4o-mini` / `gpt-4o`)
  - Hugging Face Inference API / Transformers endpoint
- **State Persistence:** Browser `localStorage`

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── data
    │   └── initialData.js        # Pre-populated meds, sample chat, quick prompts, SDG 3 resources
    ├── services
    │   └── aiService.js          # Modular OpenAI, Hugging Face, and Smart Fallback NLP service
    └── components
        ├── HeaderBanner.jsx      # Top SDG 3 banner, demo reset, AI status controls
        ├── SummaryCards.jsx      # 4 live overview metric cards
        ├── MedicationTracker.jsx # Add reminder form & interactive Taken/Pending checklist
        ├── HealthChatbot.jsx     # Structured AI chatbot & quick-prompt chips
        ├── ResourceGrid.jsx      # Verified SDG 3 resource cards & interactive modal
        └── SettingsModal.jsx     # AI backend selector & OpenAI/HF key configuration
```

---

## Setup Instructions

### Prerequisites
- **Node.js** `v18+` (recommended `v20+`) and **npm** `v9+`

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/medicare-ai.git
   cd medicare-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL displayed in your terminal (typically `http://localhost:5173`).

4. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

---

## AI Integration Guide

MediCare AI works immediately out of the box using the built-in **Smart Fallback Responder**—no API key is required.

To enable live LLM responses:
1. Click **Smart Fallback Active** in the top-right header (or click the **AI Assistant Status** card).
2. Select **OpenAI API (Live LLM)** or **Hugging Face Transformers Inference**.
3. Paste your API key/token and click **Save Settings**. Keys are stored strictly in your browser's `localStorage`.

---

## Future Scope

- **Push Notifications & Calendar Sync:** Browser Web Push / Service Worker alerts and `.ics` calendar export for upcoming doses.
- **Voice & Multilingual Support (SDG 3 Accessibility):** Speech-to-text input and regional language translation for rural and elderly users.
- **Caregiver & Clinician Sharing:** Exportable weekly/monthly medication adherence PDF reports for doctor consultations.
- **Wearable & Vitals Integration:** Sync blood pressure cuff, glucometer, and smartwatch readings directly into the AI context window.
- **Prescription OCR Scanner:** Extract medication names, dosages, and timings automatically from uploaded prescription images.

---

> **Medical Disclaimer:** MediCare AI is an educational health literacy and adherence prototype built for UN SDG 3 alignment. It does not provide medical diagnosis or replace professional clinical care. In case of medical emergencies, contact **108 / 112** or local emergency services immediately.
