<div align="center">

# 🩺 Medical Report Simplifier

**A calm, mobile-first web application that helps ordinary patients understand lab reports in plain, everyday language — in English, Hindi, Kannada, and Bengali.**

[![React](https://img.shields.io/badge/React-18-0B1120?style=for-the-badge&logo=react&logoColor=38BDF8)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Bundler-0B1120?style=for-the-badge&logo=vite&logoColor=A855F7)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Edge_Functions-0B1120?style=for-the-badge&logo=supabase&logoColor=10B981)](https://supabase.com/)
[![Languages](https://img.shields.io/badge/Languages-EN_%7C_HI_%7C_KN_%7C_BN-0B1120?style=for-the-badge&logo=googletranslate&logoColor=F59E0B)](#-multilingual-support)

<p align="center">
  <a href="#-the-problem--solution">Problem & Solution</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-multilingual-support">Languages</a> •
  <a href="#-local-setup">Setup</a> •
  <a href="#-deploying-on-vercel">Deployment</a>
</p>

<br/>

<img src="./preview.png" alt="Medical Report Simplifier App Preview" width="100%" />

</div>

---

## 🎯 The Problem & Solution

| Without Medical Report Simplifier | With Medical Report Simplifier |
| :--- | :--- |
| Clinical jargon and abbreviations overwhelm everyday patients. | Plain-language summary + expandable **"What does this mean?"** notes per test. |
| Raw numbers next to reference intervals give zero visual clarity. | Color-coded severity badges (**Low**, **Normal**, **High**, **Unreadable**) + visual **Range Bars**. |
| Language barriers make it hard for families to read health reports. | Full **English, Hindi, Kannada, and Bengali** UI & AI-translated explanations. |
| Patients forget key questions during short doctor visits. | Numbered **Questions for Your Doctor** list with a one-tap **"Copy all"** button. |
| Uploading sensitive health records to random apps risks privacy. | **Zero accounts & zero storage** — results live only in temporary React state. |

> ⚠️ **Disclaimer:** This tool explains lab values in general terms. It is **not** a diagnosis or medical advice. Please talk to a doctor about your results.

---

## 🧠 System Architecture

```mermaid
flowchart LR
    A[📱 Upload PDF / JPG / PNG\nUp to 8 MB + Mobile Camera] --> B[✅ Client-Side Validation\nType & Size Checks]
    B --> C{VITE_USE_FAKE_DATA?}
    C -- "true (Demo Mode)" --> D[🧪 Sample Data\nsrc/data/fakeResult.js ~3.5s]
    C -- "false (Live Mode)" --> E[⚡ Supabase Edge Function\nanalyze-report + Selected Language]
    E --> F[🩺 Multilingual Plain-Language Output\nTest Names, Values & Ranges Preserved]
    D --> G[📊 Temporary React State UI\nRangeBar • Severity Badges • Copy All Questions]
    F --> G
