export const INITIAL_MEDICATIONS = [
  {
    id: 'med-1',
    name: 'Vitamin D3',
    dosage: '2000 IU',
    time: '08:00',
    frequency: 'Once Daily (Morning)',
    category: 'Supplement',
    taken: true,
  },
  {
    id: 'med-2',
    name: 'Metformin 500mg',
    dosage: '500 mg',
    time: '08:30',
    frequency: 'Twice Daily (With Meals)',
    category: 'Glycemic Control',
    taken: true,
  },
  {
    id: 'med-3',
    name: 'Atorvastatin 10mg',
    dosage: '10 mg',
    time: '13:00',
    frequency: 'Once Daily (Afternoon)',
    category: 'Lipid Care',
    taken: true,
  },
  {
    id: 'med-4',
    name: 'Amlodipine 5mg',
    dosage: '5 mg',
    time: '21:30',
    frequency: 'Once Daily (Evening)',
    category: 'Blood Pressure',
    taken: false,
  },
];

export const QUICK_PROMPTS = [
  'Diet for high blood pressure',
  'Side effects of skipping doses',
  'Daily hydration goal',
  'Safe tips for missed Metformin dose',
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: 'msg-welcome',
    role: 'assistant',
    timestamp: '09:00 AM',
    provider: 'MediCare Smart Engine',
    content: [
      '### Welcome to MediCare AI',
      'I am your UN SDG 3 health companion. Ask me about medication adherence, nutrition, side effects, or preventive care—and I will give you structured, easy-to-follow guidance.',
    ].join('\n\n'),
  },
  {
    id: 'msg-sample-user',
    role: 'user',
    timestamp: '09:14 AM',
    content:
      'I missed my evening blood pressure medication yesterday and woke up feeling slightly dizzy today. What should I do?',
  },
  {
    id: 'msg-sample-ai',
    role: 'assistant',
    timestamp: '09:14 AM',
    provider: 'MediCare Smart Engine',
    content: [
      '### Adherence Tip',
      '- **Never double-dose:** Do not take two blood pressure tablets together to make up for yesterday’s missed dose, as this can cause a sudden drop in blood pressure (hypotension).',
      '- **Resume normal schedule:** If your next dose is still several hours away and your prescribing label permits, take it only as advised; otherwise wait for your regular evening time and set a repeating reminder.',
      '',
      '### Symptom Insight',
      '- **Morning dizziness:** Missing an antihypertensive dose can allow blood pressure to rebound slightly overnight, or mild dehydration upon standing can trigger transient dizziness.',
      '- **Check your vitals:** If you have a home blood pressure cuff, sit quietly for 5 minutes and record both your blood pressure and pulse.',
      '',
      '### Recommended Action',
      '- Sit or lie down slowly until dizziness subsides, and drink a glass of water.',
      '- Avoid sudden posture changes, caffeine overload, or strenuous activity until your reading stabilizes.',
      '- **Seek urgent care (108 / emergency)** if dizziness is paired with chest pain, slurred speech, severe headache, blurred vision, or fainting.',
      '',
      '### Medical Disclaimer',
      'This guidance supports UN SDG 3 preventive health literacy and is for educational purposes only. Always confirm dose-adjustment instructions with your physician or pharmacist.',
    ].join('\n'),
  },
];

export const SDG_RESOURCES = [
  {
    id: 'res-who-bp',
    title: 'WHO Hypertension & Heart Health Management Guide',
    category: 'Cardiovascular Care',
    sdgBadge: 'SDG 3.4 · NCD Prevention',
    summary:
      'Evidence-based blood pressure targets (<130/80 mmHg), sodium reduction under 2,000 mg/day, and standardized home monitoring protocols.',
    actionLabel: 'View Care Guide',
    externalUrl: 'https://www.who.int/health-topics/hypertension',
    accent: 'teal',
    highlights: [
      'Target home BP under 130/80 mmHg (or individualized target set by your doctor).',
      'Limit dietary sodium to <2 g/day (~1 teaspoon of salt) and increase potassium-rich vegetables.',
      'Aim for 150 minutes/week of moderate aerobic activity such as brisk walking.',
      'Measure BP at the same times daily after 5 minutes of seated rest with arm supported at heart level.',
    ],
  },
  {
    id: 'res-screening',
    title: 'Preventive Annual Health Screening Checklist',
    category: 'Preventive Care',
    sdgBadge: 'SDG 3.8 · Universal Health',
    summary:
      'Structured yearly screening checklist covering fasting glucose/HbA1c, lipid profile, blood pressure, renal panel, and immunization review.',
    actionLabel: 'Open Checklist',
    externalUrl: 'https://www.who.int/activities/preventing-noncommunicable-diseases',
    accent: 'emerald',
    highlights: [
      'Blood Pressure & Resting Pulse — Every routine visit (at least annually).',
      'Fasting Blood Glucose & HbA1c — Annually for adults 35+ or those on Metformin.',
      'Fasting Lipid Profile (LDL, HDL, Triglycerides) — Every 6–12 months when taking statins.',
      'Kidney & Liver Function (eGFR, ALT/AST) — Annually to monitor long-term medication safety.',
      'Vitamin D & Thyroid Screen — As recommended based on fatigue or bone health risk.',
    ],
  },
  {
    id: 'res-maternal',
    title: 'Maternal & Child Wellness Guidelines (UN SDG 3.1/3.2)',
    category: 'Maternal & Child',
    sdgBadge: 'SDG 3.1 & 3.2',
    summary:
      'Essential antenatal visit cadence, iron-folic acid supplementation, routine childhood immunization milestones, and neonatal danger signs.',
    actionLabel: 'Read Guidelines',
    externalUrl: 'https://www.who.int/health-topics/maternal-health',
    accent: 'cyan',
    highlights: [
      'SDG 3.1 Goal: Reduce global maternal mortality through at least 8 structured antenatal care contacts.',
      'Daily iron (30–60 mg) and folic acid (400 mcg) supplementation as advised by an obstetric clinician.',
      'SDG 3.2 Goal: Track routine pediatric immunizations (BCG, Pentavalent, Polio, Measles-Rubella) on schedule.',
      'Watch for maternal/neonatal warning signs: persistent fever, severe headache, swelling, or poor feeding.',
    ],
  },
  {
    id: 'res-emergency',
    title: '24/7 National Emergency Health Helplines (104 / 108) & Triage Tips',
    category: 'Emergency Triage',
    sdgBadge: 'SDG 3.d · Preparedness',
    summary:
      'Toll-free medical advisory (104), emergency ambulance dispatch (108), and rapid red-flag symptom triage for cardiac, stroke, and acute events.',
    actionLabel: 'Emergency Info',
    externalUrl: 'https://www.who.int/health-topics/emergency-care',
    accent: 'rose',
    highlights: [
      'Dial 108 — 24/7 Emergency Ambulance & Trauma Response (chest pain, breathing difficulty, unconsciousness).',
      'Dial 104 — 24/7 Health Advisory Helpline for non-critical symptom triage, fever, and medication queries.',
      'FAST Stroke Check: Face drooping, Arm weakness, Speech difficulty → Time to call 108 immediately.',
      'Keep an updated medication list and emergency contact card accessible on your phone.',
    ],
  },
];
