import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  Languages,
  Play,
  ShieldCheck,
  Volume2,
} from 'lucide-react'
import BrandLogo from './BrandLogo'
import type { Language } from '../types/rx'

interface LandingPageProps {
  lang: Language
  onToggleLang: () => void
  onOpenApp: (screen?: number) => void
}

const COPY = {
  en: {
    navHow: 'How it works',
    navWhy: 'Why it matters',
    navVideo: 'Pitch video',
    navOpenApp: 'Open the app',
    heroTitle: 'Read your Rx. Cut medicine costs. Guard antibiotics.',
    heroDesc:
      'OushodhBujho turns a phone photo of a handwritten Bangladeshi prescription into verified medicine matches, bioequivalent BDT generic savings, drug-interaction alerts, and Bangla audio dosing. Built for families and neighborhood pharmacies.',
    ctaDemo: 'Try the live demo',
    ctaPitch: 'Watch the 3-minute pitch',
    metaLine:
      'Aethermind 2026 · Medical & Healthcare · UN SDG Targets 3.8 & 3.d · Team JU_Not_Coders',
    howTitle: 'How OushodhBujho works',
    howSub: 'Five deterministic steps from handwritten prescription photo to safe dispensing — never diagnosing or altering a doctor’s dose.',
    steps: [
      {
        num: '01',
        title: 'Snap Rx Photo',
        desc: 'Take a photo of any handwritten prescription on an Android phone in Bangla or English.',
        icon: Camera,
      },
      {
        num: '02',
        title: 'Tap-to-Confirm OCR',
        desc: 'Review ink bounding boxes and confirm Top-3 phonetic MedEx brand candidates.',
        icon: CheckCircle2,
      },
      {
        num: '03',
        title: 'Generic Savings (BDT)',
        desc: 'Compare prescribed brands with bioequivalent Bangladeshi generics of the exact same molecule.',
        icon: ShieldCheck,
      },
      {
        num: '04',
        title: 'DDI & Bangla Audio',
        desc: 'Catch DDInter 2.0 interactions, spot WHO AWaRe Watch antibiotics, and hear Bangla dosing.',
        icon: Volume2,
      },
      {
        num: '05',
        title: 'Pharmacy AMR Log',
        desc: '3-second digital Rx archiving aiding Drugs & Cosmetics Act, 2023 compliance.',
        icon: Building2,
      },
    ],
    whyTitle: 'Why Bangladesh needs this now',
    whySub: 'Public health expenditure and antimicrobial resistance data from credible national and global sources.',
    stats: [
      {
        val: '79.31%',
        label: 'Out-of-Pocket health spend',
        detail: '#2 highest of 192 countries (WHO GHED, 2023); 64.6% spent on retail medicines (2020 BNHA).',
        tone: 'rose',
      },
      {
        val: '10.8–11M',
        label: 'Pushed into poverty yearly',
        detail: '>6.4% of Bangladesh’s population falls below the poverty line from OOP medical bills (2022 govt study).',
        tone: 'amber',
      },
      {
        val: '46.33%',
        label: 'Antibiotic self-medication',
        detail: '45.57% stopped early (Rajshahi 2024–25); icddr,b warned Nov 2026 of pandemic-scale AMR.',
        tone: 'teal',
      },
    ],
    nonWrapperTitle: '4-Stage Local AI Pipeline — Zero LLM Wrappers',
    nonWrapperDesc:
      'Vision LLMs hallucinate Bangladeshi brand names and lack local strip prices. Starting Dec 11, our Round 3 build connects OpenCV word cropping, fine-tuned PyTorch TrOCR (4,680 BD Rx segments), a rapidfuzz/Metaphone matcher over 21,000+ MedEx brands, and deterministic checks across 302,516 DDInter 2.0 pairs.',
    footerCtaTitle: 'Explore the interactive 5-screen Round 1 prototype',
    footerCtaSub: 'Test hardcoded Bangladeshi outpatient prescriptions in English and Bangla — zero backend or API calls yet per Round 1 rules.',
  },
  bn: {
    navHow: 'কীভাবে কাজ করে',
    navWhy: 'কেন জরুরি',
    navVideo: 'পিচ ভিডিও',
    navOpenApp: 'অ্যাপ খুলুন',
    heroTitle: 'প্রেসক্রিপশন বুঝুন। ওষুধের খরচ কমান। অ্যান্টিবায়োটিক সুরক্ষা দিন।',
    heroDesc:
      'ওষুধবুঝো বাংলাদেশের ডাক্তারের হাতে লেখা প্রেসক্রিপশনের ছবি থেকে ওষুধ শনাক্ত করে, সমমানের সাশ্রয়ী জেনেরিক মূল্য দেখায়, ওষুধের ক্ষতিকর মিথস্ক্রিয়া ও WHO AWaRe সতর্কতা জানায় এবং বাংলা অডিওতে সেবনবিধি শোনায়।',
    ctaDemo: 'লাইভ ডেমো দেখুন',
    ctaPitch: '৩-মিনিটের পিচ ভিডিও দেখুন',
    metaLine:
      'Aethermind 2026 · Medical & Healthcare · UN SDG Target 3.8 ও 3.d · Team JU_Not_Coders',
    howTitle: 'ওষুধবুঝো কীভাবে কাজ করে',
    howSub: 'ছবি তোলা থেকে নিরাপদ ওষুধ সেবন পর্যন্ত ৫টি ধাপ — এটি রোগ নির্ণয় বা ডাক্তারের ডোজ পরিবর্তন করে না।',
    steps: [
      {
        num: '০১',
        title: 'ছবি তুলুন',
        desc: 'যেকোনো অ্যান্ড্রয়েড ফোনে বাংলা বা ইংরেজি প্রেসক্রিপশনের ছবি তুলুন বা নমুনা বেছে নিন।',
        icon: Camera,
      },
      {
        num: '০২',
        title: 'ট্যাপ করে যাচাই',
        desc: 'চিহ্নিত ওষুধের বক্স ও শীর্ষ ৩টি MedEx ফনেটিক নামের ভেতর সঠিকটি নিশ্চিত করুন।',
        icon: CheckCircle2,
      },
      {
        num: '০৩',
        title: 'জেনেরিক সাশ্রয় (৳)',
        desc: 'একই জেনেরিক উপাদান ও মাত্রার সাশ্রয়ী বাংলাদেশি ব্র্যান্ডের তুলনা ও সাশ্রয় দেখুন।',
        icon: ShieldCheck,
      },
      {
        num: '০৪',
        title: 'সতর্কতা ও বাংলা ভয়েস',
        desc: 'DDInter ২.০ মিথস্ক্রিয়া, WHO AWaRe Watch সতর্কতা ও বাংলা অডিও ডোজ গাইড শুনুন।',
        icon: Volume2,
      },
      {
        num: '০৫',
        title: 'ফার্মেসি এএমআর লগ',
        desc: 'ঔষধ ও কসমেটিকস্ আইন, ২০২৩ অনুযায়ী ৩ সেকেন্ডে ডিজিটাল প্রেসক্রিপশন আর্কাইভ।',
        icon: Building2,
      },
    ],
    whyTitle: 'বাংলাদেশের জন্য এটি কেন জরুরি',
    whySub: 'বিশ্বস্ত জাতীয় ও আন্তর্জাতিক গবেষণায় উঠে আসা চিকিৎসা ব্যয় ও এএমআর চিত্র।',
    stats: [
      {
        val: '৭৯.৩১%',
        label: 'ব্যক্তিগত পকেট থেকে ব্যয়',
        detail: '১৯২ দেশের মধ্যে ২য় সর্বোচ্চ (WHO GHED ২০২৩); ৬৪.৬% খরচ শুধু ওষুধে (২০২০ BNHA)।',
        tone: 'rose',
      },
      {
        val: '১০.৮–১১ মি.',
        label: 'প্রতি বছর দারিদ্র্যসীমার নিচে',
        detail: 'চিকিৎসা খরচের কারণে দেশের >৬.৪% মানুষ দারিদ্র্যে পতিত হয় (২০২২ সরকারি গবেষণা)।',
        tone: 'amber',
      },
      {
        val: '৪৬.৩৩%',
        label: 'নিজে নিজে অ্যান্টিবায়োটিক সেবন',
        detail: '৪৫.৫৭% কোর্স অসম্পূর্ণ রাখে (রাজশাহী ২০২৪–২৫); icddr,b ২০২৬-এ মহামারি-স্তরের এএমআর সতর্কতা।',
        tone: 'teal',
      },
    ],
    nonWrapperTitle: '৪-ধাপের লোকাল এআই পাইপলাইন — কোনো LLM র‍্যাপার নয়',
    nonWrapperDesc:
      'সাধারণ চ্যাটবট/ভিশন LLM বাংলাদেশি ওষুধের ব্র্যান্ডে ভুল করে এবং স্থানীয় দাম জানে না। ১১ ডিসেম্বর থেকে রাউন্ড ৩-এ OpenCV ওয়ার্ড ক্রপিং, ৪,৬৮০টি বাংলাদেশি প্রেসক্রিপশনে ফাইন-টিউনড PyTorch TrOCR, ২১,০০০+ MedEx ফনেটিক ম্যাচিং এবং ৩০২,৫১৬টি DDInter ২.০ চেক যুক্ত করা হবে।',
    footerCtaTitle: 'রাউন্ড ১-এর ৫-স্ক্রিন ইন্টারঅ্যাক্টিভ প্রোটোটাইপ পরীক্ষা করুন',
    footerCtaSub: 'বাংলা ও ইংরেজিতে বাংলাদেশি ওপিডি নমুনা প্রেসক্রিপশন দেখুন — রাউন্ড ১ নিয়ম অনুযায়ী এটি সম্পূর্ণ স্ট্যাটিক মকআপ।',
  },
} as const

export default function LandingPage({ lang, onToggleLang, onOpenApp }: LandingPageProps) {
  const c = COPY[lang]

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Minimal Header (ThreadLoop-inspired navigation) */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <BrandLogo className="h-9 w-9 shrink-0 rounded-xl shadow-sm" />
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              {lang === 'bn' ? 'ওষুধবুঝো' : 'OushodhBujho'}
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
              <a href="#how-it-works" className="hover:text-teal-700 transition">
                {c.navHow}
              </a>
              <a href="#why-it-matters" className="hover:text-teal-700 transition">
                {c.navWhy}
              </a>
              <a
                href="https://www.youtube.com/watch?v=I6hS3xehnUM"
                target="_blank"
                rel="noreferrer"
                className="hover:text-teal-700 transition"
              >
                {c.navVideo}
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Languages className="h-3.5 w-3.5 text-teal-700" />
                {lang === 'en' ? 'বাংলা' : 'English'}
              </button>

              <button
                type="button"
                onClick={() => onOpenApp(1)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-teal-800 transition cursor-pointer"
              >
                {c.navOpenApp}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:pt-14 sm:pb-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
                {c.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{c.heroDesc}</p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenApp(1)}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-800 transition cursor-pointer"
                >
                  {c.ctaDemo}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="https://www.youtube.com/watch?v=I6hS3xehnUM"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100 transition"
                >
                  <Play className="h-4 w-4 text-teal-700" />
                  {c.ctaPitch}
                </a>
              </div>

              <p className="text-xs text-slate-500 pt-1">{c.metaLine}</p>
            </div>

            {/* Right Column: Clean Interactive-Style Rx Scan Inspection Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border border-slate-200 bg-gradient-to-br from-teal-900 via-teal-950 to-slate-900 p-5 sm:p-6 shadow-lg">
                {/* Simulated Bangladeshi Handwritten Rx Pad Snippet */}
                <div className="rounded-xl border border-teal-700/50 bg-[#fdfcf7] p-4 shadow-inner">
                  <div className="flex items-center justify-between border-b border-teal-800/20 pb-2 text-[11px] text-slate-500">
                    <span className="font-bold text-teal-800">Dr. M. Rahman, MBBS, FCPS</span>
                    <span>Dhaka OPD Format</span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    <div className="rounded-lg border-2 border-dashed border-amber-500 bg-amber-50/70 px-3 py-2 flex items-center justify-between">
                      <div>
                        <div className="font-serif italic text-sm font-semibold text-blue-950">
                          1. Cap. Ciprocin 500mg
                        </div>
                        <div className="text-[11px] text-slate-600">Sig: 1 + 0 + 1 (7 days)</div>
                      </div>
                      <span className="rounded-full bg-amber-100 border border-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-900">
                        88% Match
                      </span>
                    </div>

                    <div className="rounded-lg border border-emerald-500 bg-emerald-50/70 px-3 py-2 flex items-center justify-between">
                      <div>
                        <div className="font-serif italic text-sm font-semibold text-blue-950">
                          2. Tab. Tizan 2mg + Seclo 20mg
                        </div>
                        <div className="text-[11px] text-slate-600">Sig: Nocte / 1+0+1</div>
                      </div>
                      <span className="rounded-full bg-emerald-100 border border-emerald-500 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-900">
                        ✓ Verified
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Inspection / Value Tag (like ThreadLoop's QC tag) */}
                <div className="mt-4 sm:ml-auto sm:max-w-sm rounded-xl border border-teal-400/40 bg-white p-4 shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-slate-900">
                      Ciprocin 500mg → Cipro-A
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-800">
                      Save 33%
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-bold">
                    <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 border border-rose-200 px-2 py-0.5 text-rose-800">
                      <AlertTriangle className="h-3 w-3" />
                      DDInter 2.0 Major Alert
                    </span>
                    <span className="rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-amber-900">
                      WHO AWaRe: Watch
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenApp(2)}
                    className="mt-3 w-full rounded-lg bg-teal-700 py-2 text-xs font-bold text-white hover:bg-teal-800 transition cursor-pointer"
                  >
                    {lang === 'bn'
                      ? 'ইন্টারঅ্যাক্টিভ প্রেসক্রিপশন স্ক্যান দেখুন →'
                      : 'Inspect Interactive Rx #1 in App →'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: How It Works */}
        <section id="how-it-works" className="border-t border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-6xl px-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold text-slate-900">{c.howTitle}</h2>
              <p className="mt-1.5 text-sm text-slate-600">{c.howSub}</p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {c.steps.map((s) => {
                const Icon = s.icon
                return (
                  <div
                    key={s.num}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-teal-700">{s.num}</span>
                        <Icon className="h-4 w-4 text-teal-700" />
                      </div>
                      <h3 className="mt-2.5 text-sm font-extrabold text-slate-900">{s.title}</h3>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Section 2: Why It Matters + Non-Wrapper Pipeline */}
        <section id="why-it-matters" className="border-t border-slate-200 bg-slate-50 py-12">
          <div className="mx-auto max-w-6xl px-4 space-y-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold text-slate-900">{c.whyTitle}</h2>
              <p className="mt-1.5 text-sm text-slate-600">{c.whySub}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {c.stats.map((st) => {
                const borderStyle =
                  st.tone === 'rose'
                    ? 'border-rose-200 bg-rose-50/70'
                    : st.tone === 'amber'
                      ? 'border-amber-200 bg-amber-50/70'
                      : 'border-teal-200 bg-teal-50/70'
                const valStyle =
                  st.tone === 'rose'
                    ? 'text-rose-700'
                    : st.tone === 'amber'
                      ? 'text-amber-700'
                      : 'text-teal-700'
                return (
                  <div key={st.val} className={`rounded-xl border p-5 ${borderStyle}`}>
                    <div className={`text-3xl font-extrabold ${valStyle}`}>{st.val}</div>
                    <div className="mt-1 text-sm font-bold text-slate-900">{st.label}</div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{st.detail}</p>
                  </div>
                )
              })}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-3xl">
                <h3 className="text-base font-extrabold text-slate-900">{c.nonWrapperTitle}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {c.nonWrapperDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenApp(1)}
                className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 transition cursor-pointer"
              >
                {c.navOpenApp}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="border-t border-slate-200 bg-teal-900 text-white py-10">
          <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold">{c.footerCtaTitle}</h2>
              <p className="mt-1 text-xs sm:text-sm text-teal-100">{c.footerCtaSub}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenApp(1)}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-teal-900 hover:bg-teal-50 transition cursor-pointer"
            >
              {c.ctaDemo}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
