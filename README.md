# OushodhBujho (ওষুধবুঝো)

**AI prescription intelligence for Bangladeshi households and neighborhood pharmacies.** Decode handwritten prescriptions in Bangla and English, uncover verified lower-cost Bangladeshi bioequivalent generics, catch dangerous drug-drug interactions and WHO AWaRe antibiotics, hear dosing instructions aloud in Bangla, and log dispensing records for pharmacy compliance.

**Aethermind 2026** · National Innovation Challenge by BRAC University Computer Club (BUCC)  
**Track:** Medical and Healthcare · **Main UN SDG target:** 3.8 (secondary: 3.d)  
**Team JU_Not_Coders** · Jahangirnagar University

| Round 1 deliverable | Link |
|---|---|
| Live frontend prototype | https://oushodhbujho.vercel.app · [Backup Mirror (GitHub Pages)](https://sufal6785.github.io/OushodhBujho/) |
| Pitch deck (PDF, 7 slides) | [Google Drive PDF](https://drive.google.com/file/d/1bMmgtR5m1ofyp-slzcLWdTYPhHYVMCnq/view?usp=sharing) · [Alternate Link](https://drive.google.com/file/d/1kVCz0Gn3Eny_yrrs_h_JBEk9Wpesrb28/view?usp=sharing) · copy in [`docs/OushodhBujho.pdf`](docs/OushodhBujho.pdf) |
| 3-minute video pitch | https://www.youtube.com/watch?v=I6hS3xehnUM |
| Source code (this repo, MIT) | https://github.com/sufal6785/OushodhBujho |

> **Round 1 status:** this repository holds only a **static frontend mockup and documentation**, as the rulebook requires until 11 Dec 2026, 12:00 PM. No backend, database, external API calls or AI/ML code is included yet. **All prescription scans, prices and pharmacy logs in the prototype are hardcoded demo data** and are clearly labelled as such on screen.

---

## The problem

Meet Rahim, a caregiver in Savar leaving a hospital outpatient department with his father's handwritten English prescription (an example persona). He cannot read cursive drug names or dosing codes like `1+0+1`, pays full price for expensive prescribed brands without knowing identical bioequivalent molecules cost 13%–25%+ less, and risks taking interacting drugs or stopping a broad-spectrum antibiotic halfway when symptoms ease. Meanwhile, his neighborhood pharmacy has no fast way to digitize paper prescriptions for regulatory compliance.

Three failures reinforce each other across Bangladesh:

1. **Zero price transparency:** prescriptions list branded names even when local manufacturers sell identical bioequivalent generics for much less per strip (e.g., *Seclo 20mg* at ৳6.00 vs. *Losectil 20mg* at ৳4.50; *Zimax 500mg* at ৳40.00 vs. *BP-Z 500mg* at ৳30.00).
2. **Handwriting and language barrier:** low- and middle-income families struggle to decipher hurried English prescriptions and dosing abbreviations, leading to missed timing and unsafe combinations.
3. **Pandemic-scale AMR and paper pharmacy compliance:** over-the-counter antibiotic misuse and early course abandonment fuel resistance, while retail pharmacies lack 3-second digital archiving under the **Drugs and Cosmetics Act, 2023**.

**Why it matters (public sources):**

- **79.31%** of Bangladesh's current health expenditure is paid out-of-pocket — the **#2 highest out of 192 countries** (WHO Global Health Expenditure Database, 2023).
- **64.6%** of household OOP health spending goes to retail medicines (**Tk 346B**, Bangladesh National Health Accounts, 2020), pushing **10.8–11 million Bangladeshis** (>6.4% of the population) into poverty annually (2022 govt study).
- Only **41%** of handwritten prescriptions were fully legible in a Dec 2025 South Asian tertiary OPD audit (`n=120`; 45% partially legible, 14.2% unclear).
- **icddr,b** warned in Nov 2026 that antimicrobial resistance has reached "pandemic proportions" in Bangladesh, while a 2024–25 University of Rajshahi survey (`n=398`) found **46.33%** practiced antibiotic self-medication and **45.57%** stopped treatment early.
- **227,375** DGDA-licensed retail pharmacies (2023) compete against expanding chains while adapting to Section 40 of the **Drugs and Cosmetics Act, 2023** banning non-prescription antibiotic sales.

## The solution: one loop

**Snap → Verify → Optimize Price → Guard & Speak → Archive**

1. **Snap:** a patient or pharmacist takes a prescription photo on any Android phone (or selects a sample Rx) in Bangla or English.
2. **Verify (Human-in-the-Loop):** the pipeline returns cropped ink bounding boxes with confidence scores and the Top-3 phonetic MedEx brand candidates. **The user must tap to confirm uncertain brands before pricing or safety cards unlock.**
3. **Optimize Price:** exact bioequivalent Bangladeshi generics of the same molecule and strength are listed side-by-side with live BDT course savings.
4. **Guard & Speak:** deterministic checks flag **DDInter 2.0** drug-drug interactions (`Major` / `Moderate`), highlight **WHO AWaRe 2025** `Watch`/`Reserve` antibiotics with full-course reminders, and read the schedule aloud in **Bangla audio**.
5. **Archive (B2B Model Pharmacy Pro):** neighborhood pharmacies log verified prescriptions in 3 seconds and track **WHO AWaRe Access Share (%)** against the **≥70% UNGA 2030 target**.

OushodhBujho **assists** patients and pharmacists; it decodes doctor-issued prescriptions only and never diagnoses or alters a doctor's dose.

## Prototype

The Round 1 prototype starts with an **overview landing page** (`LandingPage.tsx`) explaining how the workflow solves Bangladesh's OOP medicine & AMR problem before entering the 5-screen interactive **React + TypeScript + Tailwind CSS** app (`App.tsx`), supporting mobile and desktop viewports and full runtime switching between **English and Bangla (`বাংলা`)**.

| Screen | User | What it shows |
|---|---|---|
| `1. Capture` | Patient / Pharmacist | Bilingual landing view, client-side prescription photo upload preview, two realistic Bangladeshi sample Rx presets (`Rx #1` & `Rx #2`), and the planned 4-stage AI pipeline |
| `2. Verify OCR` | Patient / Pharmacist | Interactive SVG prescription pad (`PrescriptionPadSvg`) with dashed amber / solid green ink bounding boxes, confidence scores, and mandatory Top-3 phonetic MedEx tap-to-confirm selection |
| `3. BDT Savings` | Patient / Caregiver | Bioequivalent Bangladeshi generic comparison table with dropdown switching, live strip/course BDT savings summary, and opt-in e-pharmacy routing preview |
| `4. Safety & Dose` | Patient / Pharmacist | `DDInter 2.0` Major/Moderate interaction banner (`Ciprofloxacin + Tizanidine`), `WHO AWaRe: Watch` stewardship alerts, daily dose adherence checkboxes, and **Web Speech Bangla audio dosing** (with automatic phonetic Bangla fallback when a device lacks an installed Bengali OS voice) |
| `5. Pharmacy Pro` | Pharmacy / NGO | Retail pharmacy AMR stewardship KPIs (`Bismillah Model Store`), `40.0%` WHO AWaRe Access Share progress bar vs. `≥70%` UNGA 2030 target, `Drugs & Cosmetics Act, 2023` audit table (`ALL` / `Access` / `Watch` filter), and client-side CSV export |

**About photo upload and audio playback:** in Round 1 there is no backend or trained OCR model. An uploaded image stays in the browser (`URL.createObjectURL`) as a client-side preview only and never leaves the device, while the interactive bounding boxes showcase hardcoded Bangladeshi prescription presets (`MOCK_PRESCRIPTIONS`). Client-side dosing audio uses browser-native `speechSynthesis` (`bn-BD` voice where installed, or automatic phonetic Bangla speech fallback on desktop browsers without Bengali OS TTS packs). The live PyTorch TrOCR + OpenCV pipeline arrives in the build phase.

| | |
|---|---|
| ![Screen 1 — Capture & Sample Rx](docs/screenshots/Screen1_Capture.png) | ![Screen 2 — Verify OCR](docs/screenshots/Screen2_Verify_OCR.png) |
| ![Screen 3 — BDT Savings](docs/screenshots/Screen3_BDT_Save.png) | ![Screen 4 — Safety & Bangla Audio](docs/screenshots/Screen4_Safety.png) |

**Screen 5 — Model Pharmacy Pro AMR Dashboard:**

![Screen 5 — Model Pharmacy Pro](docs/screenshots/Screen5_Pharmacy_Pro.png)

### Run locally

Vite + React 18 + TypeScript 5 + Tailwind CSS v4.

```bash
git clone https://github.com/sufal6785/OushodhBujho.git
cd OushodhBujho
npm install
npm run dev
```

Build the static production bundle:

```bash
npm run build
```

**Deploy:** import the repo in Vercel (framework preset **Vite**, build command `npm run build`, output directory `dist`), or enable GitHub Pages (**Settings → Pages → Source: GitHub Actions**) to mirror at `https://sufal6785.github.io/OushodhBujho/`.

## Planned architecture (build phase, from 11 Dec)

```
Phone / Pharmacy PWA (React + TypeScript + Tailwind)
   -> Stage 1: OpenCV preprocessor (deskew, CLAHE contrast, projection word boxes)
   -> Stage 2: Fine-tuned PyTorch TrOCR BD (4,680 BD Rx segments, 78 medicine classes)
   -> Stage 3: Custom phonetic entity resolver (rapidfuzz Levenshtein + Metaphone + n-gram TF-IDF over 21k+ MedEx BD brands)
   -> Mandatory Human-in-the-Loop confirmation (Top-3 candidates on low confidence)
   -> Stage 4: Deterministic clinical & pricing graph (DDInter 2.0 302,516 pairs + WHO AWaRe 2025 + MedEx BDT deltas)
   -> Django + DRF + PostgreSQL persistence & Pharmacy Pro AMR audit log
```

**Planned stack:** React + TypeScript + Tailwind (frontend), Python + Django REST Framework (backend), OpenCV + PyTorch TrOCR ONNX CPU inference (ML worker on Hugging Face Spaces / free tier), `rapidfuzz` + PostgreSQL (matching and clinical graph). We will verify every model and library licence for MIT compatibility before adding it.

### What is our own logic (not an API wrapper)

- **Zero ChatGPT / Gemini vision prompt wrappers:** we never send prescriptions to external LLM APIs, which hallucinate local Bangladeshi brand names (*Sergel*, *Alatrol*, *Ciprocin*), lack live local BDT prices, and add recurring per-image cost.
- **Fine-tuned OCR + Bangladeshi word cropper:** local OpenCV deskew/segmentation paired with `microsoft/trocr-base-handwritten` fine-tuned and evaluated ourselves on **Doctor's Handwritten Prescription BD Dataset** (`4,680` images across `78` Bangladeshi medicine classes; reporting validation/test CER and Top-1/Top-3 brand accuracy openly).
- **Constrained phonetic resolver:** custom `rapidfuzz` Levenshtein + Metaphone + character n-gram ranker constraining noisy OCR strings strictly to verified **Assorted Medicine Dataset of Bangladesh / MedEx** entries (`21,000+` brands, `1,809` generics, `245` manufacturers).
- **Deterministic safety & compliance graph:** auditable lookups against **DDInter 2.0** (`302,516` DDI pairs across `2,290` drugs) and **WHO AWaRe 2025** tiers.

### Known limits we design around

Heavily overlapping cursive ink lines, torn or poorly lit pharmacy counter photos, regional brand abbreviations outside the 78-class handwriting set (mitigated by Stage 3's 21k MedEx index + mandatory Human-in-the-Loop Top-3 tap confirmation + manual crop fallback), and stale retail strip prices (mitigated by versioning MedEx snapshots and showing date stamps).

## UN SDG alignment

- **Target 3.8** (main): achieve universal health coverage, including financial risk protection and access to safe, effective, quality and affordable essential medicines (`Official Indicator 3.8.2` & `Indicator 3.b.3`).
- **Target 3.d** (secondary): strengthen capacity for early warning, risk reduction and management of national and global health risks (antimicrobial resistance stewardship).

**Measurable indicators:** verified BDT saved per prescription (main), pharmacy-level WHO AWaRe `Access` share (%) vs. the `≥70%` UNGA 2030 target, Major/Moderate DDInter interactions intercepted per 100 scans, and Top-3 OCR brand match accuracy.

## Business model

- **B2C Patients (Free):** zero-cost consumer PWA for prescription decoding, generic comparison, DDI warnings and Bangla audio dosing.
- **Model Pharmacy Pro SaaS (`Tk 499 / month`):** 3-second photo-to-digital prescription archiving aiding **Drugs & Cosmetics Act, 2023** compliance, automatic DDI checks, and honest generic retention against organized retail chains.
- **Opt-In E-Pharmacy Affiliate (`2%–4%` commission):** one-tap generic refill routing to licensed online pharmacies (Arogga / MedEasy) when local stores are out of stock.
- **Clinic & NGO AMR Analytics (`Tk 25,000–50,000 / month`):** anonymized district-level WHO AWaRe prescribing dashboards.
- **Unit economics & channels:** Tk 0 MVP infra cost (open datasets + free cloud tiers); `~Tk 15 / active pharmacy / month` projected scale marginal cost (`>85%` gross margin at Tk 499/mo); `500` paying pharmacies (`~0.22%` of Bangladesh's `227,375` outlets) = `Tk 2.5 lakh MRR`. GTM via direct onboarding of `20` pharmacies in **Savar / Ashulia** (beside Jahangirnagar University) before expanding via district chemist associations.

Pricing and conversion assumptions are initial targets to be validated with Savar pilot pharmacies during the build phase.

## Roadmap

| When | What |
|---|---|
| Dec 11–13 | Seed PostgreSQL with 21k MedEx BD drugs, 302k DDInter pairs & WHO AWaRe tiers; build phonetic entity resolver API; validate with local Savar pharmacies |
| Dec 14–16 | Train & evaluate OpenCV word cropper + PyTorch TrOCR on Bangladeshi prescription dataset; wire Human-in-the-Loop UI + Bangla audio |
| Dec 17–18 | Build Pharmacy Pro compliance log & CSV export; deploy free-tier stack (Vercel + Render/Supabase + Hugging Face Spaces); feature freeze + drag-crop fallback |
| Dec 19–20 | Real-photo stress testing at Savar/JU, public accuracy metrics, full README disclosures & Demo Day rehearsal |
| After | 20-pharmacy Savar pilot → 500 Dhaka/Chattogram pharmacies → e-pharmacy affiliate integrations & NGO AMR surveillance contracts |

## Repository structure

```
index.html                              App entry & Google Fonts / SVG favicon metadata
public/favicon.svg                      Concept A — OCR Scan Capsule SVG logo
src/
  App.tsx                               Root app state, bilingual switcher & Web Speech fallback
  main.tsx                              React 18 mount
  index.css                             Tailwind CSS v4 + Noto Sans Bengali setup
  types/rx.ts                           TypeScript interfaces for Rx samples, DDI & pharmacy logs
  data/mockPrescriptions.ts             Hardcoded Round 1 BD Rx presets, prices & Bangla strings
  components/
    BrandLogo.tsx                       Concept A OCR Scan Capsule SVG header component
    LandingPage.tsx                     Overview landing page ("How it works" & "Why it matters")
    PrescriptionPadSvg.tsx              Interactive simulated Rx pad with clickable bounding boxes
    Screen1Capture.tsx                  Screen 1: Upload preview & sample Rx selector
    Screen2Verify.tsx                   Screen 2: Human-in-the-Loop ink box & Top-3 verifier
    Screen3Pricing.tsx                  Screen 3: Bioequivalent BD generic cost optimizer
    Screen4Safety.tsx                   Screen 4: DDInter 2.0 + WHO AWaRe + Bangla audio dosing
    Screen5Pharmacy.tsx                 Screen 5: Model Pharmacy Pro AMR stewardship dashboard
docs/
  OushodhBujho.pdf                      7-slide pitch deck & Lean Canvas
  screenshots/                          Round 1 UI screenshots (Screens 1–5)
LICENSE                                 MIT License
```

## Rulebook compliance (Round 1)

- [x] Public repository created after 25 Nov 2026
- [x] Open-source licence (MIT) in `LICENSE`
- [x] Static frontend mockup and documentation only (no backend, database or AI code before 11 Dec, 12:00 PM)
- [x] Simulated data and Round 1 placeholder notice clearly displayed in UI and docs
- [x] AI tools, external services and planned open-source datasets disclosed below

## AI tools, external services and open-source disclosure

| Item | Used for |
|---|---|
| Antigravity AI coding assistant | Helped scaffold and refine the static React/TypeScript UI prototype, SVG logo, pitch deck formatting, and README structure. Team `JU_Not_Coders` reviewed, tested, and verified all outputs. |
| React 18, TypeScript 5, Vite 6, Tailwind CSS v4, Lucide React | Round 1 static frontend UI framework and icons |
| Browser Web Speech API (`speechSynthesis`) | Client-side Bangla/phonetic dosing audio readout on Screen 4 (no external TTS API calls) |
| Google Fonts (`Plus Jakarta Sans`, `Noto Sans Bengali`) | Typography in the web prototype |
| Vercel & GitHub Pages | Static frontend hosting (`https://oushodhbujho.vercel.app` & `https://sufal6785.github.io/OushodhBujho/`) |
| Planned Round 3 Datasets (from 11 Dec) | *Doctor's Handwritten Prescription BD Dataset* (Kaggle, 4,680 segments), *Assorted Medicine Dataset of Bangladesh* (MedEx, 21k+ drugs), *DDInter 2.0* (302,516 pairs), *WHO AWaRe Classification 2025* |

No external AI API is called by the Round 1 prototype. All prescription pads in `PrescriptionPadSvg.tsx` are client-side SVG illustrations, and uploaded images stay locally in the browser (`URL.createObjectURL`).

## Team & contributors

**Team JU_Not_Coders** (Jahangirnagar University) — lead repository maintainer [@sufal6785](https://github.com/sufal6785) and [all contributors](https://github.com/sufal6785/OushodhBujho/graphs/contributors).

During the build phase (Dec 11–20), every registered member who writes code commits from their own GitHub account, as the rulebook requires.

## License

[MIT](LICENSE) © 2026 Team JU_Not_Coders. The team keeps full ownership of the product.
