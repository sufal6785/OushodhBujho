import { AlertTriangle, Building2, CheckCircle2, Clock, Square, Volume2 } from 'lucide-react'
import type { Language, RxSample, UiStrings } from '../types/rx'

interface Screen4SafetyProps {
  lang: Language
  t: UiStrings
  activeRx: RxSample
  confirmedMap: Record<string, string>
  isSpeaking: boolean
  speakingItemId: string | null
  audioNotice: 'native-bn' | 'phonetic-bn' | null
  checkedDoses: Record<string, boolean>
  onToggleAudio: () => void
  onToggleDose: (itemId: string) => void
  onNext: () => void
}

export default function Screen4Safety({
  lang,
  t,
  activeRx,
  confirmedMap,
  isSpeaking,
  speakingItemId,
  audioNotice,
  checkedDoses,
  onToggleAudio,
  onToggleDose,
  onNext,
}: Screen4SafetyProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">{t.safetyTitle}</h1>
          <p className="text-sm text-slate-600">{t.safetyDesc}</p>
        </div>
        <button
          type="button"
          onClick={onToggleAudio}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm cursor-pointer ${
            isSpeaking
              ? 'bg-rose-700 text-white'
              : 'bg-teal-700 text-white hover:bg-teal-800'
          }`}
        >
          {isSpeaking ? <Square className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          {isSpeaking ? t.stopAudio : t.playAudio}
        </button>
      </div>

      {audioNotice && (
        <div
          className={`rounded-xl border px-4 py-2.5 text-xs flex items-center gap-2 ${
            audioNotice === 'native-bn'
              ? 'border-teal-200 bg-teal-50 text-teal-900'
              : 'border-sky-200 bg-sky-50 text-sky-900'
          }`}
        >
          <Volume2 className="h-4 w-4 shrink-0" />
          <span>
            {audioNotice === 'native-bn'
              ? lang === 'bn'
                ? 'ডিভাইসের নেটিভ বাংলা ভয়েস (bn-BD) দিয়ে ডোজ গাইড পড়া হচ্ছে।'
                : 'Speaking with your browser’s native Bengali (bn-BD) voice.'
              : lang === 'bn'
                ? 'এই ব্রাউজারে বাংলা ভয়েস প্যাক না থাকায় সহজবোধ্য ফনেটিক বাংলায় (যেমন: "Shokaale ek-ti, raate ek-ti") পড়ে শোনানো হচ্ছে। Android/Edge-এ নেটিভ বাংলা ভয়েস স্বয়ংক্রিয়ভাবে চালু হয়।'
                : 'No Bengali OS voice detected in this browser—playing phonetic Bangla ("Shokaale ek-ti, raate ek-ti") so dosing remains audible. Native বাংলা voice plays automatically on Android Chrome / Edge.'}
          </span>
        </div>
      )}

      {activeRx.interactions.length > 0 ? (
        <div className="space-y-3">
          {activeRx.interactions.map((ddi, i) => (
            <div key={i} className="rounded-xl border-2 border-rose-400 bg-rose-50 p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-700 px-3 py-0.5 text-xs font-extrabold text-white">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  DDInter 2.0 · {ddi.severity.toUpperCase()} INTERACTION
                </span>
                <span className="text-xs font-semibold text-rose-800">{ddi.source}</span>
              </div>
              <h2 className="mt-2 text-base font-extrabold text-rose-950">{ddi.pair}</h2>
              <p className="mt-1 text-sm text-rose-900">
                {lang === 'bn' ? ddi.summaryBn : ddi.summaryEn}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-700" />
          No Major/Moderate Drug-Drug Interactions detected across DDInter 2.0 pairs for this Rx.
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {activeRx.items.map((item) => {
          const isWatch = item.awareClass === 'Watch'
          const taken = Boolean(checkedDoses[item.id])
          const isCurrentlySpoken = speakingItemId === item.id
          return (
            <div
              key={item.id}
              className={`rounded-xl border bg-white p-4 shadow-sm transition ${
                isCurrentlySpoken
                  ? 'border-teal-600 ring-2 ring-teal-500/40 bg-teal-50/30'
                  : isWatch
                    ? 'border-amber-300'
                    : 'border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {confirmedMap[item.id] || item.confirmedBrand}
                  </h3>
                  <p className="text-xs text-slate-500">{item.generic}</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                    isWatch
                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  WHO AWaRe: {item.awareClass}
                </span>
              </div>

              <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-slate-800">
                  <Clock className="h-3.5 w-3.5 text-teal-700" />
                  {item.dosageCode}
                </div>
                <p className="text-slate-900 font-semibold">{item.dosageBn}</p>
                <p className="text-slate-500">{item.dosageEn}</p>
              </div>

              {isWatch && (
                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-950">
                  {lang === 'bn' ? item.awareNoteBn : item.awareNoteEn}
                </div>
              )}

              <label className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={taken}
                  onChange={() => onToggleDose(item.id)}
                  className="h-4 w-4 rounded border-slate-300 text-teal-700"
                />
                {lang === 'bn'
                  ? 'আজকের ডোজ সম্পন্ন হয়েছে (কোর্স ট্র্যাকার)'
                  : 'Mark today’s dose completed (adherence log)'}
              </label>
            </div>
          )
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800 cursor-pointer"
        >
          <Building2 className="h-4 w-4" />
          {lang === 'bn'
            ? 'বি২বি ফার্মেসি এএমআর ড্যাশবোর্ড দেখুন →'
            : 'Open B2B Pharmacy Stewardship Dashboard →'}
        </button>
      </div>
    </div>
  )
}
