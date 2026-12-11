# Medical Report Simplifier

A calm, mobile-first web application that helps ordinary patients understand lab reports in plain, everyday language. Users upload a lab report (PDF, JPG, or PNG) and receive a plain-language summary, per-test explanations marked Low / Normal / High (or Unreadable), and a list of questions to ask their doctor.

> **Disclaimer:** This tool explains lab values in general terms. It is not a diagnosis or medical advice. Please talk to a doctor about your results.

## Features

- **Mobile-friendly upload:** Drag-and-drop or choose a PDF, JPG, or PNG (up to 8 MB), with camera support on mobile phones and instant file preview.
- **Client-side validation:** Clear inline error messages for unsupported file types or oversized files.
- **Calm loading state:** Rotating progress messages while the report is being analyzed.
- **Plain-language breakdown:** Each test displays its value, unit, usual reference range, visual range bar, severity color + text badge (`Low`, `Normal`, `High`, `Unreadable`), and an expandable `"What does this mean?"` note.
- **Questions for your doctor:** Numbered question list with a one-tap `"Copy all"` button.
- **Privacy-first:** Results live only in temporary React state (no `localStorage`, no user accounts, no saved report history).
- **Offline/demo mode:** Built-in fake-data mode (`VITE_USE_FAKE_DATA=true`) for local UI testing without a backend.

## Tech Stack

- React 18 + Vite (JavaScript)
- `react-router-dom`
- `@supabase/supabase-js`
- Plain CSS with CSS custom properties (`src/styles.css`)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create your local `.env` file from the example:

```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Your Supabase project URL | _(empty)_ |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous/public key | _(empty)_ |
| `VITE_USE_FAKE_DATA` | Set to `"true"` to return sample data from `src/data/fakeResult.js` after ~3.5 seconds, or `"false"` to call the `analyze-report` Supabase Edge Function | `true` |

## How to Run Locally

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal (by default `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

## Deploying on Vercel

1. Push this repository to GitHub (`.env` is ignored by `.gitignore`; never commit real keys).
2. Import the repository in **Vercel** (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Add the three environment variables in **Project Settings → Environment Variables**:
   - `VITE_SUPABASE_URL` = your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase anon key
   - `VITE_USE_FAKE_DATA` = `false`
4. Deploy. Ensure your Supabase Edge Function `analyze-report` is deployed and accessible to your Vercel domain.

## Language selection

The interface now includes English, Hindi, Kannada, and Bengali. The selected language is saved in the browser's local storage so it remains selected on the next visit. For live report analysis, the selected language is also sent to the Supabase `analyze-report` Edge Function so generated explanations, summaries, and doctor questions are requested in that language. Laboratory test names, numeric values, units, and reference ranges are kept unchanged.

If you deploy the updated Supabase Edge Function, redeploy `supabase/functions/analyze-report` so live analysis can return explanations in the selected language. The front-end language selector works independently of that deployment.
