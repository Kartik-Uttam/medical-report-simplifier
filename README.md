<div align="center">

# 🩺 Report Simplifier

**Understand your medical lab reports in plain, everyday language — in the language you're most comfortable with.**

[![React](https://img.shields.io/badge/React-18-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Edge_Functions-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

[Live Demo](#) · [Report a Bug](https://github.com/Kartik-Uttam/medical-report-simplifier/issues) · [Request a Feature](https://github.com/Kartik-Uttam/medical-report-simplifier/issues)

</div>

---

## 📖 Overview

Medical lab reports are packed with clinical abbreviations, reference intervals, and dense terminology that leave patients anxious or confused. **Report Simplifier** bridges that gap by turning uploaded lab report images into structured, jargon-free breakdowns—complete with visual range indicators, plain-language explanations, and smart questions to ask a doctor.

> ⚠️ **Medical Disclaimer:** This tool explains lab values in general terms for educational clarity. It does **not** provide medical diagnoses or clinical advice. Always consult a qualified doctor regarding your test results.

---

## ✨ Key Features

- **🌐 Multi-Language Support (`i18n`):** Built-in `LanguageProvider` allowing users to switch languages seamlessly across the interface and report explanations.
- **📤 Drag-and-Drop Report Upload:** Clean 3-step guided flow (**1. Upload → 2. Reading → 3. Results**) with real-time processing feedback.
- **📊 Visual Reference Range Bars (`RangeBar`):** Instantly see where each biomarker sits relative to normal clinical ranges (Low, Normal, High).
- **🃏 Bite-Sized Test Breakdowns (`TestCard` & `ResultsSummary`):** Translates complex lab parameters into clear, everyday explanations with an overall summary.
- **💬 Doctor Visit Prep (`DoctorQuestions`):** Auto-generates relevant follow-up questions tailored to the report so patients can have more productive doctor consultations.
- **🔒 Privacy-First Design:** Reports are processed solely to generate explanations without persistent storage of personal medical files.
- **🧪 Offline / Mock Mode (`VITE_USE_FAKE_DATA`):** Toggle between live Supabase Edge Function AI analysis and local sample data (`fakeResult.js`) for instant frontend testing.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React 18, React Router DOM |
| **Build Tool** | Vite |
| **Icons & Styling** | Lucide React, Custom Responsive CSS (`styles.css`) |
| **Internationalization** | Custom React Context (`LanguageProvider`) |
| **Backend & Serverless** | Supabase Client (`@supabase/supabase-js`) & Deno Edge Functions (`analyze-report`) |

---

## 📂 Project Architecture

```text
medical-report-simplifier/
├── src/
│   ├── components/
│   │   ├── Disclaimer.jsx        # Medical safety notice banner
│   │   ├── DoctorQuestions.jsx   # Suggested questions for physician follow-ups
│   │   ├── ErrorBox.jsx          # Graceful fallback & retry UI for unreadable reports
│   │   ├── FlowProgress.jsx      # 3-step Upload → Reading → Results stepper
│   │   ├── Layout.jsx            # Global header, language switcher & privacy footer
│   │   ├── Processing.jsx        # Step-by-step report scanning status screen
│   │   ├── RangeBar.jsx          # Visual biomarker reference interval bar
│   │   ├── ResultsSummary.jsx    # High-level overview of flagged vs normal values
│   │   ├── TestCard.jsx          # Individual lab parameter breakdown card
│   │   └── Upload.jsx            # File dropzone & validation component
│   ├── data/
│   │   └── fakeResult.js         # Local mock dataset for offline/demo mode
│   ├── i18n/
│   │   └── LanguageProvider.jsx  # Multi-language state & translations
│   ├── pages/
│   │   ├── Home.jsx              # Main upload & analysis workflow
│   │   ├── Results.jsx           # Detailed report results view
│   │   ├── About.jsx             # Privacy policy & how-it-works page
│   │   └── NotFound.jsx          # 404 fallback route
│   ├── services/
│   │   └── api.js                # Supabase Edge Function client & mock switcher
│   ├── App.jsx                   # Route configuration & app shell
│   ├── main.jsx                  # React DOM entry point
│   └── styles.css                # Global design tokens & responsive styles
├── supabase/
│   └── functions/
│       └── analyze-report/
│           └── index.ts          # Serverless AI vision & report parsing handler
├── .env.example                  # Environment variable template
├── package.json
└── vite.config.js
