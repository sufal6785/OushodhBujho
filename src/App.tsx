import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react'
import { ArrowLeft, Languages, ShieldAlert } from 'lucide-react'
import BrandLogo from './components/BrandLogo'
import LandingPage from './components/LandingPage'
import Screen1Capture from './components/Screen1Capture'
import Screen2Verify from './components/Screen2Verify'
import Screen3Pricing from './components/Screen3Pricing'
import Screen4Safety from './components/Screen4Safety'
import Screen5Pharmacy, { type AwareFilter } from './components/Screen5Pharmacy'
import { MOCK_PHARMACY_LOGS, MOCK_PRESCRIPTIONS, UI_TEXT } from './data/mockPrescriptions'
import type { Language, PriceSummary } from './types/rx'

export default function App() {
  const [showLanding, setShowLanding] = useState<boolean>(true)
  const [lang, setLang] = useState<Language>('en')
  const [activeScreen, setActiveScreen] = useState<number>(1)
  const [selectedRxId, setSelectedRxId] = useState<string>(MOCK_PRESCRIPTIONS[0].id)
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null)
  const [selectedItemId, setSelectedItemId] = useState<string>(MOCK_PRESCRIPTIONS[0].items[0].id)
  const [confirmedMap, setConfirmedMap] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {}
    MOCK_PRESCRIPTIONS.forEach((rx) => {
      rx.items.forEach((it) => {
        if (!it.needsReview) init[it.id] = it.confirmedBrand
      })
    })
    return init
  })
  const [selectedGenericChoice, setSelectedGenericChoice] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {}
    MOCK_PRESCRIPTIONS.forEach((rx) => {
      rx.items.forEach((it) => {
        init[it.id] = 0
      })
    })
    return init
  })
  const [partnerModalOpen, setPartnerModalOpen] = useState<boolean>(false)
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false)
  const [speakingItemId, setSpeakingItemId] = useState<string | null>(null)
  const [audioNotice, setAudioNotice] = useState<'native-bn' | 'phonetic-bn' | null>(null)
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([])
  const speechTokenRef = useRef<number>(0)
  const [checkedDoses, setCheckedDoses] = useState<Record<string, boolean>>({})
  const [awareFilter, setAwareFilter] = useState<AwareFilter>('ALL')

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const loadVoices = () => setAvailableVoices(window.speechSynthesis.getVoices())
    loadVoices()
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices)
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices)
      window.speechSynthesis.cancel()
    }
  }, [])

  const stopSpeech = () => {
    speechTokenRef.current += 1
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setIsSpeaking(false)
    setSpeakingItemId(null)
  }

  const t = UI_TEXT[lang]
  const activeRx = useMemo(
    () => MOCK_PRESCRIPTIONS.find((r) => r.id === selectedRxId) || MOCK_PRESCRIPTIONS[0],
    [selectedRxId]
  )
  const selectedItem = useMemo(
    () => activeRx.items.find((i) => i.id === selectedItemId) || activeRx.items[0],
    [activeRx, selectedItemId]
  )

  const priceSummary = useMemo<PriceSummary>(() => {
    let prescribedTotal = 0
    let optimizedTotal = 0
    activeRx.items.forEach((it) => {
      const base = it.prescribedBrand.unitPrice * it.qty
      const choiceIdx = selectedGenericChoice[it.id] ?? 0
      const chosenAlt =
        choiceIdx === -1
          ? it.prescribedBrand
          : it.alternatives[choiceIdx] || it.prescribedBrand
      prescribedTotal += base
      optimizedTotal += chosenAlt.unitPrice * it.qty
    })
    const saved = Math.max(0, prescribedTotal - optimizedTotal)
    const pct = prescribedTotal > 0 ? Math.round((saved / prescribedTotal) * 100) : 0
    return { prescribedTotal, optimizedTotal, saved, pct }
  }, [activeRx, selectedGenericChoice])

  const handleSelectSample = (rxId: string) => {
    stopSpeech()
    setAudioNotice(null)
    setUploadedPreviewUrl(null)
    setSelectedRxId(rxId)
    const rx = MOCK_PRESCRIPTIONS.find((r) => r.id === rxId)
    if (rx && rx.items.length > 0) setSelectedItemId(rx.items[0].id)
    setActiveScreen(2)
  }

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadedPreviewUrl(URL.createObjectURL(file))
    setActiveScreen(2)
  }

  const confirmItemCandidate = (itemId: string, brandName: string) => {
    setConfirmedMap((prev) => ({ ...prev, [itemId]: brandName }))
  }

  const confirmAllInActiveRx = () => {
    setConfirmedMap((prev) => {
      const next = { ...prev }
      activeRx.items.forEach((it) => {
        if (!next[it.id]) next[it.id] = it.confirmedBrand
      })
      return next
    })
  }

  const handleToggleAudio = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert(
        lang === 'bn'
          ? 'আপনার ব্রাউজারে অডিও প্লেব্যাক সাপোর্ট করছে না, তবে নিচের সময়সূচি পড়তে পারেন।'
          : 'Web Speech audio is not supported in this browser; please read the schedule cards below.'
      )
      return
    }
    if (isSpeaking) {
      stopSpeech()
      return
    }

    const voices =
      availableVoices.length > 0 ? availableVoices : window.speechSynthesis.getVoices()
    const bnVoice =
      voices.find((v) => v.lang.toLowerCase() === 'bn-bd') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('bn'))
    const enVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('en') && v.default) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
      voices[0]

    window.speechSynthesis.cancel()
    const token = ++speechTokenRef.current
    setAudioNotice(bnVoice ? 'native-bn' : 'phonetic-bn')
    setIsSpeaking(true)

    const speakIndex = (idx: number) => {
      if (speechTokenRef.current !== token) return
      if (idx >= activeRx.items.length) {
        setIsSpeaking(false)
        setSpeakingItemId(null)
        return
      }
      const it = activeRx.items[idx]
      const brand = confirmedMap[it.id] || it.confirmedBrand
      const text = bnVoice
        ? `ওষুধ ${idx + 1}: ${brand}। ${it.dosageBn}।`
        : `Medicine ${idx + 1}: ${brand}. ${it.dosagePhoneticBn}`

      const utter = new SpeechSynthesisUtterance(text)
      if (bnVoice) {
        utter.voice = bnVoice
        utter.lang = bnVoice.lang
        utter.rate = 0.94
      } else {
        if (enVoice) utter.voice = enVoice
        utter.lang = enVoice?.lang || 'en-US'
        utter.rate = 0.88
      }

      setSpeakingItemId(it.id)
      utter.onend = () => speakIndex(idx + 1)
      utter.onerror = () => {
        if (speechTokenRef.current === token) {
          setIsSpeaking(false)
          setSpeakingItemId(null)
        }
      }
      window.speechSynthesis.speak(utter)
    }

    speakIndex(0)
  }

  const handleDownloadCsv = () => {
    const header = 'LogID,Time,RxSource,Antibiotic,AWaRe,DDIFlag,BDTSaved,Pharmacist\n'
    const rows = MOCK_PHARMACY_LOGS.map(
      (l) =>
        `${l.id},${l.time},"${l.rxSource}","${l.antibiotic}",${l.aware},"${l.ddiFlag}",${l.bdtSaved},"${l.dispensedBy}"`
    ).join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'oushodhbujho_pharmacy_stewardship_demo.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleOpenApp = (screen = 1) => {
    setActiveScreen(screen)
    setShowLanding(false)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (showLanding) {
    return (
      <LandingPage
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'bn' : 'en'))}
        onOpenApp={handleOpenApp}
      />
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => {
              stopSpeech()
              setShowLanding(true)
              if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <BrandLogo className="h-10 w-10 shrink-0 rounded-xl shadow-sm" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-tight text-slate-900 group-hover:text-teal-700 transition">
                  {t.brand}
                </span>
                <span className="hidden sm:inline-flex items-center rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 border border-teal-200">
                  {t.round1Badge}
                </span>
              </div>
              <p className="text-xs text-slate-500">{t.brandSub}</p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                stopSpeech()
                setShowLanding(true)
                if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {lang === 'bn' ? 'হোম' : 'Overview'}
            </button>
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'en' ? 'bn' : 'en'))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Languages className="h-4 w-4 text-teal-700" />
              {lang === 'en' ? 'বাংলা' : 'English'}
            </button>
          </div>
        </div>

        <nav className="border-t border-slate-100 bg-slate-50/90">
          <div className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 py-2">
            {t.nav.map((step) => {
              const active = activeScreen === step.id
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    stopSpeech()
                    setActiveScreen(step.id)
                  }}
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

        {activeScreen === 2 && (
          <Screen2Verify
            t={t}
            activeRx={activeRx}
            selectedItem={selectedItem}
            confirmedMap={confirmedMap}
            uploadedPreviewUrl={uploadedPreviewUrl}
            onSelectSample={handleSelectSample}
            onSelectItem={setSelectedItemId}
            onConfirmCandidate={confirmItemCandidate}
            onConfirmAll={confirmAllInActiveRx}
            onUnlockNext={() => {
              confirmAllInActiveRx()
              setActiveScreen(3)
            }}
          />
        )}

        {activeScreen === 3 && (
          <Screen3Pricing
            lang={lang}
            t={t}
            activeRx={activeRx}
            priceSummary={priceSummary}
            selectedGenericChoice={selectedGenericChoice}
            onChangeChoice={(itemId, idx) =>
              setSelectedGenericChoice((prev) => ({ ...prev, [itemId]: idx }))
            }
            partnerModalOpen={partnerModalOpen}
            onTogglePartnerModal={setPartnerModalOpen}
            onNext={() => setActiveScreen(4)}
          />
        )}

        {activeScreen === 4 && (
          <Screen4Safety
            lang={lang}
            t={t}
            activeRx={activeRx}
            confirmedMap={confirmedMap}
            isSpeaking={isSpeaking}
            speakingItemId={speakingItemId}
            audioNotice={audioNotice}
            checkedDoses={checkedDoses}
            onToggleAudio={handleToggleAudio}
            onToggleDose={(itemId) =>
              setCheckedDoses((prev) => ({ ...prev, [itemId]: !prev[itemId] }))
            }
            onNext={() => {
              stopSpeech()
              setActiveScreen(5)
            }}
          />
        )}

        {activeScreen === 5 && (
          <Screen5Pharmacy
            t={t}
            awareFilter={awareFilter}
            onChangeFilter={setAwareFilter}
            onDownloadCsv={handleDownloadCsv}
          />
        )}
      </main>
    </div>
  )
}
