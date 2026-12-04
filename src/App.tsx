import { useState, type ChangeEvent } from 'react'
import { Languages, Pill, ShieldAlert } from 'lucide-react'
import Screen1Capture from './components/Screen1Capture'
import { UI_TEXT } from './data/mockPrescriptions'
import type { Language } from './types/rx'

export default function App() {
  const [lang, setLang] = useState<Language>('en')
  const [activeScreen, setActiveScreen] = useState<number>(1)

  const t = UI_TEXT[lang]

  const handleSelectSample = (_rxId: string) => {
    setActiveScreen(2)
  }

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setActiveScreen(2)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
              <Pill className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-tight text-slate-900">
                  {t.brand}
                </span>
                <span className="hidden sm:inline-flex items-center rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 border border-teal-200">
                  {t.round1Badge}
                </span>
              </div>
              <p className="text-xs text-slate-500">{t.brandSub}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLang((l) => (l === 'en' ? 'bn' : 'en'))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Languages className="h-4 w-4 text-teal-700" />
            {lang === 'en' ? 'বাংলা' : 'English'}
          </button>
        </div>

        <nav className="border-t border-slate-100 bg-slate-50/90">
          <div className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 py-2">
            {t.nav.map((step) => {
              const active = activeScreen === step.id
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveScreen(step.id)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-teal-700 text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-teal-300 hover:text-teal-800'
                  }`}
                >
                  {step.short}
                </button>
              )
            })}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>{t.disclaimer}</p>
        </div>

        {activeScreen === 1 && (
          <Screen1Capture
            lang={lang}
            t={t}
            onSelectSample={handleSelectSample}
            onFileUpload={handleFileUpload}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        Team <strong>JU_Not_Coders</strong> (Jahangirnagar University) · Aethermind 2026 Round 1
        Static Mockup · MIT License · SDG Target 3.8 & Target 3.d
      </footer>
    </div>
  )
}
