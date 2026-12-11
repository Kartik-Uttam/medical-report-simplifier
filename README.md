<div align="center">

<!-- Animated Wave Header -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,50:0284C7,100:10B981&height=210&section=header&text=Medical%20Report%20Simplifier&fontSize=42&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Calm%2C%20Mobile-First%20%26%20Multilingual%20Lab%20Report%20Interpreter&descAlignY=60&descSize=16" width="100%" alt="Medical Report Simplifier Header"/>

<!-- Animated Typing SVG -->
<a href="https://github.com/Kartik-Uttam/medical-report-simplifier">
  <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=20&duration=3000&pause=1000&color=0EA5E9&center=true&vCenter=true&width=780&lines=Understand+medical+lab+reports+in+plain%2C+everyday+language.;Supports+English%2C+Hindi%2C+Kannada+%26+Bengali+explanations.;Visual+range+bars+with+Low%2C+Normal%2C+High+%26+Unreadable+badges.;Privacy-first%3A+zero+accounts%2C+zero+saved+report+history." alt="Typing SVG" />
</a>

<br/>

<!-- Tech & Language Badges -->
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
