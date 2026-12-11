<div align="center">

# 🩺 Medical Report Simplifier

**A calm, mobile-first, multilingual web application that translates complex medical lab reports into plain, everyday language — supporting English, Hindi, Kannada, and Bengali.**

[![React](https://img.shields.io/badge/React-18-0B1120?style=for-the-badge&logo=react&logoColor=38BDF8)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Bundler-0B1120?style=for-the-badge&logo=vite&logoColor=A855F7)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Edge_Functions-0B1120?style=for-the-badge&logo=supabase&logoColor=10B981)](https://supabase.com/)
[![Languages](https://img.shields.io/badge/Languages-EN_%7C_HI_%7C_KN_%7C_BN-0B1120?style=for-the-badge&logo=googletranslate&logoColor=F59E0B)](#-multilingual-support)

<p align="center">
  <a href="#-overview--why-it-matters">Overview</a> •
  <a href="#-comprehensive-features">Features</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-step-by-step-guide-to-run-on-your-system">Run Locally</a> •
  <a href="#-supabase-backend-setup-live-mode">Backend Setup</a> •
  <a href="#-deploying-to-production-vercel">Deploy</a>
</p>

<br/>

<img src="./preview.png" alt="Medical Report Simplifier Application Preview" width="100%" />

</div>

---

## 📖 Overview & Why It Matters

Medical lab reports are filled with clinical shorthand (`HbA1c`, `MCV`, `SGOT`, `RDW-CV`), reference intervals, and dense terminology that often leave patients confused or anxious before they can speak with a doctor.

**Medical Report Simplifier** turns uploaded lab reports into a calm, structured, patient-friendly breakdown—highlighting which markers are normal versus out-of-range, explaining what each test measures in everyday words, and preparing practical questions for your next doctor visit.

> ⚠️ **Medical Disclaimer:** This tool explains laboratory values in general educational terms. It is **not** a medical diagnosis or clinical advice. Please consult a qualified doctor regarding your test results.

---

## ✨ Comprehensive Features

### 1. Mobile-First Upload & Smart Validation (`Upload.jsx`)
* **Multi-Format Support:** Upload lab reports in **PDF, JPG, or PNG** formats up to **8 MB**.
* **Mobile Camera Capture:** Directly snap a photo of a printed lab report on mobile devices with instant file preview before processing.
* **Client-Side Guardrails:** Validates file type and file size immediately on the client with clear inline error messages—preventing wasted network requests on unsupported or oversized files.

### 2. Guided 3-Step Analysis Workflow (`FlowProgress.jsx` & `Processing.jsx`)
* **Clear Visual Stepper:** Tracks progress smoothly across **1. Upload → 2. Reading → 3. Results**.
* **Calm Loading Experience:** Displays rotating, reassuring progress messages (*Reading your report → Checking each value → Writing simple explanations*) while analysis runs.
* **Graceful Error Recovery (`ErrorBox.jsx`):** If an uploaded photo is blurry, cropped, or unreadable, users get actionable lighting/framing tips and a one-click **Try again** reset.

### 3. Plain-Language Biomarker Cards (`TestCard.jsx` & `RangeBar.jsx`)
* **Color-Coded Severity Badges:** Every detected parameter is clearly labeled with both color and text: **`Low`**, **`Normal`**, **`High`**, or **`Unreadable`**.
* **Visual Reference Range Bar:** Shows exactly where your measured value sits relative to the standard clinical reference range at a glance.
* **Expandable `"What does this mean?"` Notes:** Tap any test card to read a calm, jargon-free explanation of what that biomarker does in the body.
* **High-Level Summary (`ResultsSummary.jsx`):** Summarizes total parameters analyzed alongside quick counts of normal vs. flagged results.

### 4. Multilingual Accessibility (`src/i18n/LanguageProvider.jsx`)
* **4 Supported Languages:** Switch effortlessly between **English**, **Hindi (हिन्दी)**, **Kannada (ಕನ್ನಡ)**, and **Bengali (বাংলা)**.
* **Persistent Language Memory:** Saves your preferred language in `localStorage` so it stays selected on future visits (works independently of backend deployment).
* **Localized AI Explanations:** Sends your active language to the `analyze-report` Edge Function so summaries, test explanations, and doctor questions are generated in your chosen language—while keeping clinical test names, numbers, units, and reference intervals accurate and unchanged.

### 5. Doctor Consultation Prep (`DoctorQuestions.jsx`)
* **Tailored Follow-Up Questions:** Generates a numbered list of relevant questions based on your report findings so you walk into your appointment prepared.
* **One-Tap `"Copy all"`:** Copy the entire question list to your clipboard in a single click to paste into your notes app.

### 6. Privacy-First, Zero-Storage Design
* **Ephemeral React State:** Decoded report data lives strictly in temporary in-memory React state—no user accounts, no database storage of medical records, and no saved report history in `localStorage`.

### 7. Dual Execution Modes (`VITE_USE_FAKE_DATA`)
* **Offline Demo Mode (`true`):** Uses `src/data/fakeResult.js` to simulate analysis (~3.5s) and render a realistic sample report—ideal for UI testing without Supabase credentials.
* **Live AI Mode (`false`):** Connects to the `analyze-report` Supabase Edge Function for real-time document parsing and multilingual simplification.

---

## 🧠 System Architecture

    [Upload PDF / JPG / PNG (Max 8 MB + Mobile Camera)]
                           │
                           ▼
             [Client-Side Type & Size Check]
                           │
                           ▼
               {VITE_USE_FAKE_DATA Mode?}
                 ├── true  ──► [Local Sample Data (src/data/fakeResult.js ~3.5s)]
                 └── false ──► [Supabase Edge Function (analyze-report + Language)]
                                       │
                                       ▼
                           [Multilingual Plain-Language Output]
                                       │
                                       ▼
           [In-Memory React State UI: RangeBar • Badges • Copy Questions]

---

## 🛠️ Tech Stack

| Category | Technologies Used |
| :--- | :--- |
| **Frontend Framework** | React 18, React Router DOM (`react-router-dom`) |
| **Build Tool** | Vite |
| **Styling & UI** | Custom Responsive CSS with CSS Variables (`src/styles.css`), Lucide Icons |
| **Localization (`i18n`)** | Custom React Context Provider (`src/i18n/LanguageProvider.jsx`) |
| **Backend & Serverless** | Supabase Client (`@supabase/supabase-js`), Deno Edge Functions (`analyze-report`) |

---

## 📂 Project Structure

    medical-report-simplifier/
    ├── src/
    │   ├── components/
    │   │   ├── Disclaimer.jsx        # Educational medical disclaimer banner
    │   │   ├── DoctorQuestions.jsx   # Numbered doctor questions + one-tap "Copy all"
    │   │   ├── ErrorBox.jsx          # Helpful retry UI for blurry/unreadable files
    │   │   ├── FlowProgress.jsx      # 3-step Upload → Reading → Results progress bar
    │   │   ├── Layout.jsx            # Top navbar, language selector & privacy footer
    │   │   ├── Processing.jsx        # Rotating calm progress messages during analysis
    │   │   ├── RangeBar.jsx          # Visual biomarker reference range indicator
    │   │   ├── ResultsSummary.jsx    # Overview card of normal vs flagged test counts
    │   │   ├── TestCard.jsx          # Severity badge + expandable "What does this mean?"
    │   │   └── Upload.jsx            # Drag-and-drop & mobile camera upload (max 8 MB)
    │   ├── data/
    │   │   └── fakeResult.js         # Sample lab report dataset for offline demo mode
    │   ├── i18n/
    │   │   └── LanguageProvider.jsx  # English, Hindi, Kannada & Bengali translations
    │   ├── pages/
    │   │   ├── Home.jsx              # Core upload, validation & analysis workflow
    │   │   ├── Results.jsx           # Detailed simplified report view
    │   │   ├── About.jsx             # How-it-works & privacy architecture page
    │   │   └── NotFound.jsx          # 404 fallback route
    │   ├── services/
    │   │   └── api.js                # Supabase Edge Function client & demo-mode switcher
    │   ├── App.jsx                   # Application routes & provider wrapper
    │   ├── main.jsx                  # React DOM entry point
    │   └── styles.css                # Mobile-first CSS tokens & responsive styling
    ├── supabase/
    │   ├── config.jsonc              # Supabase project configuration
    │   └── functions/
    │       └── analyze-report/
    │           ├── deno.json         # Deno compiler & import configuration
    │           └── index.ts          # Serverless report parser & multilingual AI handler
    ├── .env.example                  # Template for environment variables
    ├── preview.png                   # App UI preview screenshot
    ├── package.json
    └── vite.config.js

---

## 💻 Step-by-Step Guide to Run on Your System

Follow these steps to run the project locally on **Windows (PowerShell)**, **macOS**, or **Linux**:

### Prerequisites
* **Node.js** (v18 or newer) and **npm** installed — verify with `node -v` and `npm -v`.
* **Git** installed — verify with `git --version`.

### Step 1: Clone the Repository
Open your terminal and clone the repository to your local machine:

    git clone https://github.com/Kartik-Uttam/medical-report-simplifier.git
    cd medical-report-simplifier

### Step 2: Install Project Dependencies
Install all required React, Vite, and Supabase packages:

    npm install

### Step 3: Create Your `.env` Configuration File
Copy `.env.example` to create a local `.env` file:

* **Windows (PowerShell):**

      Copy-Item .env.example .env

* **macOS / Linux (Bash/Zsh):**

      cp .env.example .env

### Step 4: Choose Your Run Mode in `.env`

Open `.env` in your code editor and configure the variables based on how you want to run the app:

* **Option A — Quick Offline Demo Mode (No Backend Needed):**
  Set `VITE_USE_FAKE_DATA=true` to test the complete UI flow immediately using local sample data (`src/data/fakeResult.js`):

      VITE_SUPABASE_URL=
      VITE_SUPABASE_ANON_KEY=
      VITE_USE_FAKE_DATA=true

* **Option B — Live AI Report Analysis Mode:**
  Set `VITE_USE_FAKE_DATA=false` and paste your matching **Project URL** and **anon public key** from **Supabase Dashboard → Project Settings → API**:

      VITE_SUPABASE_URL=https://your-project-id.supabase.co
      VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
      VITE_USE_FAKE_DATA=false

| Variable | Purpose | Default |
| :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | Your Supabase project URL | _(empty)_ |
| `VITE_SUPABASE_ANON_KEY` | Public `anon` API key from the **same** Supabase project | _(empty)_ |
| `VITE_USE_FAKE_DATA` | `"true"` for offline sample data (~3.5s), `"false"` for live Edge Function calls | `true` |

### Step 5: Start the Local Development Server

    npm run dev

Open the local URL printed in your terminal (by default **`http://localhost:5173`**) in your browser.

### Step 6: Build for Production (Optional)
To generate an optimized production bundle inside `dist/` and preview it locally:

    npm run build
    npm run preview

---

## ⚡ Supabase Backend Setup (Live Mode)

If you run with `VITE_USE_FAKE_DATA=false`, ensure your Supabase Edge Function (`supabase/functions/analyze-report/index.ts`) is deployed and configured:

1. **Add AI API Secret in Supabase:**
   Go to **Supabase Dashboard → Edge Functions → Secrets** and add the AI provider API key referenced in `supabase/functions/analyze-report/index.ts`.
2. **Deploy the Edge Function via CLI:**

       npx supabase login
       npx supabase link --project-ref your-project-id
       npx supabase functions deploy analyze-report --no-verify-jwt

---

## ☁️ Deploying to Production (Vercel)

1. Push your code to GitHub (`.env` is gitignored so private keys stay local).
2. Import `Kartik-Uttam/medical-report-simplifier` into **Vercel**:
   * **Framework Preset:** `Vite`
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
3. Add your three environment variables in **Vercel → Project Settings → Environment Variables**:
   * `VITE_SUPABASE_URL`
   * `VITE_SUPABASE_ANON_KEY`
   * `VITE_USE_FAKE_DATA` = `false`
4. Click **Deploy** and verify your Supabase Edge Function is deployed and reachable from your Vercel domain.

---

## 🔧 Troubleshooting

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| `ENOENT: no such file or directory, package.json` | Running `npm` outside the project root directory | `cd` into the directory containing `package.json` before running `npm install`. |
| `Invalid API key` in browser Network tab | `VITE_SUPABASE_ANON_KEY` has a typo, quotes, or belongs to a different Supabase project | Copy both URL and `anon` key from the **same** Supabase project into `.env`, remove quotes, and restart `npm run dev`. |
| `"We couldn't read this report"` in Live Mode | `analyze-report` Edge Function is not deployed or its AI API key secret is missing | Deploy `analyze-report` and verify the AI secret key in **Supabase Dashboard → Edge Functions → Secrets**. |
| `.env` edits not taking effect | Vite reads `.env` only when the dev server starts | Stop the server (`Ctrl + C`) and re-run `npm run dev`. |

---

## 👨‍💻 Author

**Kartik Uttam**
* GitHub: [@Kartik-Uttam](https://github.com/Kartik-Uttam)
* Portfolio: [kartik-uttam.github.io](https://kartik-uttam.github.io/)
