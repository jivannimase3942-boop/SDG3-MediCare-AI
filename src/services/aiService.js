/**
 * Modular AI / NLP Service for MediCare AI (UN SDG 3)
 *
 * Supports three clean execution modes:
 * 1. 'fallback'    - Built-in deterministic NLP intent & context engine (works offline, zero setup).
 * 2. 'openai'      - OpenAI Chat Completions API (uses user-supplied API key from Settings).
 * 3. 'huggingface' - Hugging Face Inference API / Transformers endpoint adapter.
 */

const SYSTEM_PROMPT = `You are MediCare AI, a compassionate, evidence-informed smart health assistant aligned with UN Sustainable Development Goal 3 (Good Health and Well-Being).
Always format your response cleanly using these exact markdown headings:
### Adherence Tip
### Symptom Insight
### Recommended Action
### Medical Disclaimer

Keep bullet points concise, practical, and patient-friendly. Never diagnose or prescribe; always advise consulting a licensed clinician for personalized medical decisions and calling emergency services (104/108) for severe red-flag symptoms.`;

function buildMedicationContext(medications = []) {
  if (!medications.length) return 'No medications currently logged.';
  const takenCount = medications.filter((m) => m.taken).length;
  const pct = Math.round((takenCount / medications.length) * 100);
  const summary = medications
    .map((m) => `${m.name} (${m.dosage} at ${m.time}, ${m.taken ? 'Taken' : 'Pending'})`)
    .join('; ');
  return `Current adherence: ${pct}% (${takenCount}/${medications.length}). Regimen: ${summary}.`;
}

/**
 * Built-in Smart Fallback NLP Responder
 * Analyzes user query intent and injects live medication tracker context.
 */
export function generateFallbackResponse(query, medications = []) {
  const q = query.toLowerCase();
  const pendingMeds = medications.filter((m) => !m.taken);
  const takenCount = medications.filter((m) => m.taken).length;
  const adherencePct = medications.length
    ? Math.round((takenCount / medications.length) * 100)
    : 0;

  // 1. Diet for high blood pressure
  if (
    q.includes('diet') ||
    q.includes('high blood pressure') ||
    q.includes('hypertension') ||
    q.includes('dash') ||
    q.includes('salt') ||
    q.includes('sodium')
  ) {
    return [
      '### Adherence Tip',
      '- Pair heart-healthy meals with consistent daily timing of any blood pressure medication (such as Amlodipine). Taking tablets at the same hour improves 24-hour BP stability.',
      `- Today’s adherence is **${adherencePct}%** (${takenCount}/${medications.length} doses logged).`,
      '',
      '### Symptom Insight',
      '- Excess dietary sodium retains fluid and raises arterial pressure, whereas potassium, magnesium, and fiber (the **DASH eating pattern**) help blood vessels relax naturally.',
      '',
      '### Recommended Action',
      '- **Follow the DASH plate:** Fill half your plate with leafy greens, berries, tomatoes, and potassium-rich foods (spinach, bananas, lentils).',
      '- **Cap sodium below 2,000 mg/day:** Swap packaged snacks, pickles, and soy sauce for herbs, garlic, lemon, and whole grains.',
      '- **Watch medication interactions:** If taking certain BP drugs or statins (like Atorvastatin), avoid excessive grapefruit juice unless cleared by your pharmacist.',
      '',
      '### Medical Disclaimer',
      'Nutritional guidance aligns with WHO SDG 3.4 cardiovascular prevention standards. Consult your physician or registered dietitian before major dietary shifts, especially if you have kidney disease.',
    ].join('\n');
  }

  // 2. Side effects of skipping doses
  if (
    q.includes('skip') ||
    q.includes('miss') ||
    q.includes('missed') ||
    q.includes('side effect') ||
    q.includes('forget')
  ) {
    const metMention = q.includes('metformin');
    if (metMention) {
      return [
        '### Adherence Tip',
        '- **Missed Metformin rule:** Take the missed dose as soon as you remember *with food* to minimize stomach upset—unless it is almost time for your next scheduled dose.',
        '- **Never take two doses at once** to compensate for a missed tablet.',
        '',
        '### Symptom Insight',
        '- Skipping Metformin occasionally usually causes mild, temporary blood glucose rises rather than immediate symptoms, though frequent missed doses raise HbA1c over time.',
        '- Taking Metformin on an empty stomach increases the chance of nausea or abdominal cramping.',
        '',
        '### Recommended Action',
        '- Log your next Metformin 500mg dose with a balanced meal containing fiber and protein.',
        '- Check a fingerstick blood glucose reading if you feel unusually fatigued or thirsty, and maintain steady hydration.',
        '',
        '### Medical Disclaimer',
        'Educational guidance only. Contact your diabetes care provider if you miss multiple consecutive doses or experience persistent nausea, weakness, or rapid breathing.',
      ].join('\n');
    }

    return [
      '### Adherence Tip',
      '- Consistent timing keeps therapeutic drug levels steady. Even 1–2 skipped doses per week can reduce protection for blood pressure, cholesterol, or glucose control.',
      pendingMeds.length
        ? `- You currently have **${pendingMeds.length} pending dose(s)** today: ${pendingMeds.map((m) => `${m.name} (${m.time})`).join(', ')}.`
        : '- Great job—all scheduled doses for today are currently marked as **Taken**!',
      '',
      '### Symptom Insight',
      '- **Blood pressure meds (e.g., Amlodipine):** Skipping can trigger rebound BP spikes, headache, flushing, or morning dizziness.',
      '- **Glycemic meds (e.g., Metformin):** May lead to post-meal blood sugar elevations and sluggishness.',
      '- **Statins (e.g., Atorvastatin):** Single missed doses rarely cause immediate symptoms, though repeated gaps reduce LDL protection.',
      '',
      '### Recommended Action',
      '- Never double up on a missed dose without explicit clinician instructions.',
      '- Anchor doses to daily habits (morning brushing, breakfast, or bedtime) and use the MediCare AI Upcoming Dose Timer.',
      '',
      '### Medical Disclaimer',
      'Always verify specific "missed-dose rules" on your pharmacy label or with your prescribing doctor, as instructions vary by drug class.',
    ].join('\n');
  }

  // 3. Daily hydration goal
  if (q.includes('hydrat') || q.includes('water') || q.includes('fluid') || q.includes('drink')) {
    return [
      '### Adherence Tip',
      '- Take each scheduled tablet with a full glass (200–250 mL) of plain water to aid swallowing and smooth absorption—especially important alongside Metformin and morning supplements.',
      '',
      '### Symptom Insight',
      '- Mild dehydration reduces plasma volume, which can worsen morning **dizziness/lightheadedness**, fatigue, and blood pressure fluctuations when standing up.',
      '',
      '### Recommended Action',
      '- **Daily target:** Aim for **2.0 to 2.5 liters (8–10 glasses)** of fluids across the day, adjusted upward in hot weather or during light exercise.',
      '- **Pace your intake:** Drink 1 glass upon waking, 1 with each meal/medication, and taper slightly 90 minutes before bedtime to protect sleep.',
      '- **Monitor cues:** Pale straw-colored urine usually signals adequate hydration.',
      '',
      '### Medical Disclaimer',
      'If you have heart failure, advanced kidney disease, or clinician-prescribed fluid restrictions, follow your doctor’s exact daily fluid limit instead of general targets.',
    ].join('\n');
  }

  // 4. Dizziness / Blood pressure / Emergency symptoms
  if (
    q.includes('dizz') ||
    q.includes('chest') ||
    q.includes('headache') ||
    q.includes('bp') ||
    q.includes('blood pressure') ||
    q.includes('emergency')
  ) {
    return [
      '### Adherence Tip',
      '- Keep blood pressure medications on a strict 24-hour rhythm and record readings before taking your evening dose if you experience morning lightheadedness.',
      '',
      '### Symptom Insight',
      '- Dizziness can stem from sudden posture drops (orthostatic hypotension), missed or doubled antihypertensive doses, dehydration, or low blood sugar.',
      '',
      '### Recommended Action',
      '- Sit or lie down immediately in a safe spot and hydrate slowly.',
      '- Measure blood pressure and blood sugar if monitoring devices are available.',
      '- **Call 108 (Emergency) / seek urgent care** immediately for chest pain, shortness of breath, facial drooping, arm weakness, or fainting.',
      '',
      '### Medical Disclaimer',
      'This tool cannot perform clinical diagnosis. Please reach out to your physician or dial 104/108 if symptoms persist or worsen.',
    ].join('\n');
  }

  // 5. Vitamin D3 / Statin / General Adherence Summary
  if (
    q.includes('vitamin') ||
    q.includes('atorvastatin') ||
    q.includes('cholesterol') ||
    q.includes('adherence') ||
    q.includes('status') ||
    q.includes('summary')
  ) {
    return [
      '### Adherence Tip',
      `- Your current daily adherence stands at **${adherencePct}%** (${takenCount} of ${medications.length} doses completed).`,
      '- Fat-soluble supplements like **Vitamin D3** absorb best with a meal containing healthy fats, while **Atorvastatin** works effectively at a consistent time daily.',
      '',
      '### Symptom Insight',
      '- Preventive therapies (statins, Vitamin D3, and maintenance BP/glucose medications) protect long-term cardiovascular and bone health silently—feeling fine means the regimen is doing its job.',
      '',
      '### Recommended Action',
      pendingMeds.length
        ? `- Next focus: Complete your pending dose(s) (${pendingMeds.map((m) => `${m.name} at ${m.time}`).join(', ')}) on schedule.`
        : '- Excellent consistency today! Keep your evening hydration steady and prepare tomorrow’s pill organizer.',
      '- Schedule your annual lipid panel, HbA1c, and Vitamin D review under Preventive Care.',
      '',
      '### Medical Disclaimer',
      'Aligned with UN SDG 3.4 preventive care goals. Consult your healthcare provider before changing dosages or stopping chronic medications.',
    ].join('\n');
  }

  // 6. General Smart Health Assistant Response
  return [
    '### Adherence Tip',
    `- You have completed **${takenCount}/${medications.length} (${adherencePct}%)** of your tracked medications today.${pendingMeds.length ? ` Upcoming pending dose: **${pendingMeds[0].name}** (${pendingMeds[0].time}).` : ''}`,
    '- Grouping reminders around regular daily routines helps sustain >80% adherence, which is linked to significantly better long-term outcomes.',
    '',
    '### Symptom Insight',
    `- Regarding *"${query.trim()}"*: tracking symptom timing alongside medication hours, meals, hydration, and sleep patterns helps clinicians spot triggers quickly.`,
    '',
    '### Recommended Action',
    '- Maintain balanced nutrition (low sodium, high fiber), 2–2.5L daily hydration, and 30 minutes of moderate daily movement as tolerated.',
    '- Write down any new or unusual symptoms with timestamps before your next clinic visit, or try a quick prompt below for focused guidance.',
    '- For urgent warning signs (chest pain, breathing trouble, severe dizziness), contact emergency services (**108**) or the **104** health helpline.',
    '',
    '### Medical Disclaimer',
    'MediCare AI provides educational UN SDG 3 wellness support and does not replace professional medical diagnosis or treatment.',
  ].join('\n');
}

/**
 * OpenAI Chat Completions Adapter
 */
async function callOpenAI({ query, history, medications, apiKey, model = 'gpt-4o-mini' }) {
  const medContext = buildMedicationContext(medications);
  const recentHistory = history.slice(-6).map((msg) => ({
    role: msg.role,
    content: msg.content,
  }));

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey.trim()}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      max_tokens: 550,
      messages: [
        { role: 'system', content: `${SYSTEM_PROMPT}\n\nPatient Tracker Context: ${medContext}` },
        ...recentHistory,
        { role: 'user', content: query },
      ],
    }),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody?.error?.message || `OpenAI API error (${response.status})`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new Error('Empty response received from OpenAI API.');
  }
  return content;
}

/**
 * Hugging Face Inference API / Transformers Adapter
 */
async function callHuggingFace({
  query,
  medications,
  hfToken,
  hfModel = 'mistralai/Mistral-7B-Instruct-v0.3',
}) {
  const medContext = buildMedicationContext(medications);
  const prompt = `<s>[INST] ${SYSTEM_PROMPT}\n\nPatient Tracker Context: ${medContext}\n\nUser Question: ${query} [/INST]`;

  const response = await fetch(`https://api-inference.huggingface.co/models/${hfModel}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${hfToken.trim()}`,
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: { max_new_tokens: 450, temperature: 0.4, return_full_text: false },
    }),
  });

  if (!response.ok) {
    throw new Error(`Hugging Face API error (${response.status})`);
  }

  const data = await response.json();
  const generated = Array.isArray(data) ? data[0]?.generated_text : data?.generated_text;
  if (!generated) {
    throw new Error('Empty response received from Hugging Face Inference API.');
  }
  return generated.trim();
}

/**
 * Unified AI Request Dispatcher
 * Routes to OpenAI, Hugging Face, or Smart Fallback Engine cleanly.
 */
export async function sendHealthAssistantMessage({
  query,
  history = [],
  medications = [],
  settings = {},
}) {
  const { provider = 'fallback', openaiKey = '', openaiModel = 'gpt-4o-mini', hfToken = '', hfModel = '' } =
    settings;

  // Use OpenAI if selected and key is present
  if (provider === 'openai' && openaiKey.trim()) {
    try {
      const content = await callOpenAI({
        query,
        history,
        medications,
        apiKey: openaiKey,
        model: openaiModel,
      });
      return {
        content,
        providerLabel: `OpenAI (${openaiModel})`,
        usedFallback: false,
      };
    } catch (error) {
      const fallbackContent = generateFallbackResponse(query, medications);
      return {
        content: fallbackContent,
        providerLabel: 'Smart Fallback (API Error)',
        usedFallback: true,
        warning: error.message,
      };
    }
  }

  // Use Hugging Face Transformers endpoint if selected and token is present
  if (provider === 'huggingface' && hfToken.trim()) {
    try {
      const content = await callHuggingFace({
        query,
        medications,
        hfToken,
        hfModel: hfModel || 'mistralai/Mistral-7B-Instruct-v0.3',
      });
      return {
        content,
        providerLabel: 'Hugging Face NLP',
        usedFallback: false,
      };
    } catch (error) {
      const fallbackContent = generateFallbackResponse(query, medications);
      return {
        content: fallbackContent,
        providerLabel: 'Smart Fallback (HF Error)',
        usedFallback: true,
        warning: error.message,
      };
    }
  }

  // Default: Realistic built-in Smart Fallback Responder (simulate subtle realistic latency)
  await new Promise((resolve) => setTimeout(resolve, 350));
  return {
    content: generateFallbackResponse(query, medications),
    providerLabel: 'MediCare Smart Engine',
    usedFallback: true,
  };
}
