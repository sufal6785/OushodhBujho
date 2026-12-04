import type { ChangeEvent } from 'react'
import { ArrowRight, Camera, Sparkles, Upload } from 'lucide-react'
import { MOCK_PRESCRIPTIONS, PIPELINE_STAGES } from '../data/mockPrescriptions'
import type { Language, UiStrings } from '../types/rx'

interface Screen1CaptureProps {
  lang: Language
  t: UiStrings
  onSelectSample: (rxId: string) => void
  onFileUpload: (e: ChangeEvent<HTMLInputElement>) => void
}

export default function Screen1Capture({
  lang,
  t,
  onSelectSample,
  onFileUpload,
}: Screen1CaptureProps) {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800 border border-rose-200">
            <Sparkles className="h-3.5 w-3.5" />
            {t.heroTag}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {t.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{t.heroDesc}</p>

          <div className="pt-2 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t.orSample}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {MOCK_PRESCRIPTIONS.map((rx) => (
                <button
                  key={rx.id}
                  type="button"
                  onClick={() => onSelectSample(rx.id)}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-teal-500 hover:shadow cursor-pointer"
                >
                  <div>
                    <span className="inline-flex items-center rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-800">
                      {rx.items.length} medicines
                    </span>
                    <h3 className="mt-2 text-sm font-bold text-slate-900 group-hover:text-teal-800">
                      {lang === 'bn' ? rx.labelBn : rx.labelEn}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {lang === 'bn' ? rx.clinicBn : rx.clinicEn}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-teal-700">
                    {lang === 'bn' ? 'স্ক্যান প্রিভিউ দেখুন' : 'Open Interactive Scan'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border-2 border-dashed border-teal-300 bg-white p-6 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Camera className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900">{t.uploadTitle}</h2>
            <p className="mt-1 text-xs text-slate-500">{t.uploadSub}</p>

            <label className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-800">
              <Upload className="h-4 w-4" />
              {t.uploadBtn}
              <input type="file" accept="image/*" onChange={onFileUpload} className="hidden" />
            </label>

            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-left text-[11px] text-slate-600">
              <div className="rounded-lg bg-slate-50 p-2">
                <strong className="block text-slate-900">4,680</strong>
                BD Rx segments
              </div>
              <div className="rounded-lg bg-slate-50 p-2">
                <strong className="block text-slate-900">21,000+</strong>
                BD MedEx drugs
              </div>
              <div className="rounded-lg bg-slate-50 p-2">
                <strong className="block text-slate-900">302,516</strong>
                DDInter pairs
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-800">
            {t.pipelineTitle}
          </h2>
          <span className="text-xs font-semibold text-teal-700">
            Zero LLM Wrapper · Open-Source MIT Stack
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STAGES.map((s) => (
            <div key={s.step} className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
              <span className="text-xs font-extrabold text-teal-700">STAGE {s.step}</span>
              <h3 className="mt-1 text-sm font-bold text-slate-900">
                {lang === 'bn' ? s.bnTitle : s.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
