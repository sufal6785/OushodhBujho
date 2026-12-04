import { CheckCircle2 } from 'lucide-react'
import PrescriptionPadSvg from './PrescriptionPadSvg'
import { MOCK_PRESCRIPTIONS } from '../data/mockPrescriptions'
import type { RxItem, RxSample, UiStrings } from '../types/rx'

interface Screen2VerifyProps {
  t: UiStrings
  activeRx: RxSample
  selectedItem: RxItem
  confirmedMap: Record<string, string>
  uploadedPreviewUrl: string | null
  onSelectSample: (rxId: string) => void
  onSelectItem: (itemId: string) => void
  onConfirmCandidate: (itemId: string, brandName: string) => void
  onConfirmAll: () => void
  onUnlockNext: () => void
}

export default function Screen2Verify({
  t,
  activeRx,
  selectedItem,
  confirmedMap,
  uploadedPreviewUrl,
  onSelectSample,
  onSelectItem,
  onConfirmCandidate,
  onConfirmAll,
  onUnlockNext,
}: Screen2VerifyProps) {
  const unconfirmedCount = activeRx.items.filter((it) => !confirmedMap[it.id]).length

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">{t.verifyTitle}</h1>
          <p className="text-sm text-slate-600">{t.verifyDesc}</p>
        </div>
        <div className="flex items-center gap-2">
          {MOCK_PRESCRIPTIONS.map((rx, idx) => (
            <button
              key={rx.id}
              type="button"
              onClick={() => onSelectSample(rx.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                activeRx.id === rx.id && !uploadedPreviewUrl
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              Rx #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <PrescriptionPadSvg
            rx={activeRx}
            selectedId={selectedItem.id}
            confirmedMap={confirmedMap}
            onSelectItem={onSelectItem}
            uploadedPreviewUrl={uploadedPreviewUrl}
          />
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Detected Prescription Lines ({activeRx.items.length})
              </h2>
              {unconfirmedCount > 0 && (
                <button
                  type="button"
                  onClick={onConfirmAll}
                  className="text-xs font-bold text-teal-700 hover:underline cursor-pointer"
                >
                  {t.confirmAllBtn}
                </button>
              )}
            </div>

            <div className="space-y-2">
              {activeRx.items.map((item) => {
                const confirmed = confirmedMap[item.id]
                const isSel = selectedItem.id === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectItem(item.id)}
                    className={`w-full flex items-center justify-between rounded-lg border p-2.5 text-left transition cursor-pointer ${
                      isSel
                        ? 'border-teal-600 bg-teal-50/70'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="text-xs text-slate-500">
                        Raw TrOCR: <span className="font-mono">{item.rawOcr}</span>
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        {confirmed || item.confirmedBrand}
                      </div>
                    </div>
                    {confirmed ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.confirmedLabel}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                        {Math.round(item.confidence * 100)}% · {t.needsReviewLabel}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="rounded-xl border border-teal-200 bg-white p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">{t.topCandidates}</h3>
              <span className="text-xs font-mono text-slate-500">{selectedItem.rawOcr}</span>
            </div>

            <div className="space-y-2">
              {selectedItem.candidates.map((cand) => {
                const chosen = confirmedMap[selectedItem.id] === cand.brand
                return (
                  <button
                    key={cand.brand}
                    type="button"
                    onClick={() => onConfirmCandidate(selectedItem.id, cand.brand)}
                    className={`w-full flex items-center justify-between rounded-lg border px-3 py-2.5 text-left cursor-pointer ${
                      chosen
                        ? 'border-emerald-600 bg-emerald-50'
                        : 'border-slate-200 hover:border-teal-400'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900">{cand.brand}</div>
                      <div className="text-xs text-slate-500">
                        {cand.generic} · {cand.mfg}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-600">{cand.score}% match</span>
                      {chosen && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                    </div>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={onUnlockNext}
              className="w-full rounded-xl bg-teal-700 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-800 cursor-pointer"
            >
              {t.unlockBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
