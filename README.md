# OushodhBujho (ওষুধবুঝো) — Aethermind 2026 (Round 1 Static Mockup)

> **Rulebook Compliance Notice (Section 3.2 & Section 5.3):**  
> This repository currently contains **ONLY the Round 1 static frontend mockup and documentation**. Per Aethermind 2026 rules, **no backend, database, API integration, or AI/ML code** is present before **December 11, 2026 at 12:00 PM**.

**Team:** `JU_Not_Coders` (4 × 3rd-Year CSE Undergraduates, Jahangirnagar University)  
**Category:** Medical & Healthcare  
**UN SDG Alignment:** **SDG 3 — Target 3.8** (Indicator 3.8.2: financial risk protection / OOP reduction) & **Target 3.d** (AMR stewardship)  
**License:** MIT (`LICENSE`)

---

## What OushodhBujho Solves
In Bangladesh, households bear **79.31%** of current health expenditure out-of-pocket (WHO GHED, 2023), with retail medicines absorbing **64.6%** of OOP spending (2020 BNHA) and pushing **10.8–11 million** Bangladeshis into poverty (2022 govt study). Handwritten English brand prescriptions hide cheaper bioequivalent generics, while antibiotic self-medication and incomplete courses accelerate antimicrobial resistance (AMR).

`OushodhBujho` decodes doctor-issued prescriptions (never diagnosing or prescribing) to show:
1. **Annotated Ink Bounding Boxes + Human-in-the-Loop Verification**
2. **Bioequivalent Bangladeshi Generic Cost Savings (BDT)**
3. **Drug-Drug Interaction (DDI) & WHO AWaRe Stewardship Alerts + Bangla Audio Dosing**
4. **Retail Pharmacy AMR Stewardship & Drugs & Cosmetics Act, 2023 Log (B2B Model Pharmacy Pro)**

---

## Round 1 Static Mockup Screens (`src/`)
1. **Screen 1 — Capture & Sample Rx:** Bilingual Bangla/English landing, client-side photo preview, and 2 hardcoded Bangladeshi prescription presets (`Rx #1` & `Rx #2`).
2. **Screen 2 — Verify OCR (Human-in-the-Loop):** Interactive prescription SVG with clickable bounding boxes and Top-3 phonetic MedEx candidate confirmation.
3. **Screen 3 — BDT Generic Savings:** Course cost comparison across bioequivalent Bangladeshi generics with live savings calculation.
4. **Screen 4 — Safety & Bangla Audio Dose:** DDInter Major interaction banner, WHO AWaRe `Watch` stewardship warnings, adherence checkboxes, and browser Web Speech (`speechSynthesis`) Bangla/English dosing readout.
5. **Screen 5 — Pharmacy Pro Dashboard:** WHO AWaRe Access Share vs. ≥70% UNGA 2030 target, savings KPIs, and static CSV audit export.

---

## Planned Round 3 Architecture (To Be Built Dec 11–20, 2026)
- **Stage 1:** OpenCV deskewing, adaptive contrast normalization, and projection-profile word cropping
- **Stage 2:** Fine-tuned PyTorch TrOCR (`microsoft/trocr-base-handwritten` / `shubham879/trocr-prescription`) on Bangladeshi handwriting
- **Stage 3:** Custom phonetic/Metaphone + n-gram TF-IDF + Levenshtein matcher against 21,000+ Bangladeshi brands
- **Stage 4:** Deterministic clinical graph checks + Django/DRF + PostgreSQL + React PWA

---

## AI Tools, Open-Source Libraries & Planned Open Datasets Disclosure (Section 7.2)
- **Round 1 Frontend Stack:** React 18, TypeScript 5, Vite 6, Tailwind CSS v4, Lucide React, browser-native Web Speech API (`speechSynthesis`), Google Fonts (`Noto Sans Bengali`, `Plus Jakarta Sans`).
- **Round 1 AI Tooling Disclosure:** AI coding assistance was used to help scaffold and style this static React UI prototype; all content, flows, and mock data were reviewed by Team `JU_Not_Coders`.
- **Planned Round 3 Open Datasets (Not Included Yet):**
  - *Doctor's Handwritten Prescription BD Dataset* (Kaggle: 4,680 word segments, 78 BD medicines)
  - *Assorted Medicine Dataset of Bangladesh* (Kaggle / MedEx: 21k+ medicines, 1,809 generics, unit prices)
  - *DDInter 2.0* (302,516 drug-drug interaction pairs)
  - *WHO AWaRe Classification 2025* (Access / Watch / Reserve antibiotics)

---

## Run Locally
```bash
npm install
npm run dev
```
Build static production bundle (for Vercel / Netlify / GitHub Pages):
```bash
npm run build
```
