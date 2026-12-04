import { ExternalLink } from 'lucide-react'
import type { Language, PriceSummary, RxSample, UiStrings } from '../types/rx'

interface Screen3PricingProps {
  lang: Language
  t: UiStrings
  activeRx: RxSample
  priceSummary: PriceSummary
  selectedGenericChoice: Record<string, number>
  onChangeChoice: (itemId: string, idx: number) => void
  partnerModalOpen: boolean
  onTogglePartnerModal: (open: boolean) => void
  onNext: () => void
}

export default function Screen3Pricing({
  lang,
  t,
  activeRx,
  priceSummary,
  selectedGenericChoice,
  onChangeChoice,
  partnerModalOpen,
  onTogglePartnerModal,
  onNext,
}: Screen3PricingProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">{t.priceTitle}</h1>
        <p className="text-sm text-slate-600">{t.priceDesc}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">{t.totalPrescribed}</span>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">
            ৳ {priceSummary.prescribedTotal.toFixed(2)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">{t.totalOptimized}</span>
          <p className="mt-1 text-2xl font-extrabold text-teal-700">
            ৳ {priceSummary.optimizedTotal.toFixed(2)}
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 shadow-sm">
          <span className="text-xs font-bold text-emerald-800">{t.totalSaved}</span>
          <p className="mt-1 text-2xl font-extrabold text-emerald-800">
            ৳ {priceSummary.saved.toFixed(2)}{' '}
            <span className="text-sm font-bold">({priceSummary.pct}% saved)</span>
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Generic Molecule</th>
              <th className="px-4 py-3">Prescribed Brand</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3">Bioequivalent Generic Option</th>
              <th className="px-4 py-3 text-right">Course Savings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {activeRx.items.map((item) => {
              const choiceIdx = selectedGenericChoice[item.id] ?? 0
              const chosenAlt =
                choiceIdx === -1
                  ? item.prescribedBrand
                  : item.alternatives[choiceIdx] || item.prescribedBrand
              const rowSaved = Math.max(
                0,
                (item.prescribedBrand.unitPrice - chosenAlt.unitPrice) * item.qty
              )
              return (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3.5">
                    <div className="font-bold text-slate-900">{item.generic}</div>
                    <div className="text-xs text-slate-500">
                      {lang === 'bn' ? item.indicationBn : item.indicationEn}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-slate-900">{item.prescribedBrand.name}</div>
                    <div className="text-xs text-slate-500">
                      {item.prescribedBrand.company} · ৳{item.prescribedBrand.unitPrice.toFixed(2)}
                      /unit
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-slate-700">{item.qty} pcs</td>
                  <td className="px-4 py-3.5">
                    <select
                      aria-label={`Select generic for ${item.generic}`}
                      value={choiceIdx}
                      onChange={(e) => onChangeChoice(item.id, Number(e.target.value))}
                      className="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                    >
                      {item.alternatives.map((alt, idx) => (
                        <option key={alt.name} value={idx}>
                          {alt.name} ({alt.company}) — ৳{alt.unitPrice.toFixed(2)}/unit
                        </option>
                      ))}
                      <option value={-1}>
                        Keep prescribed: {item.prescribedBrand.name} (৳
                        {item.prescribedBrand.unitPrice.toFixed(2)})
                      </option>
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-right font-extrabold text-emerald-700">
                    ৳ {rowSaved.toFixed(2)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onTogglePartnerModal(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-teal-700 bg-white px-4 py-2.5 text-xs font-bold text-teal-800 hover:bg-teal-50 cursor-pointer"
        >
          <ExternalLink className="h-4 w-4" />
          {t.partnerBtn}
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
        >
          {lang === 'bn' ? 'নিরাপত্তা ও বাংলা ডোজ দেখুন' : 'Check DDI, WHO AWaRe & Audio →'}
        </button>
      </div>

      {partnerModalOpen && (
        <div className="rounded-xl border border-teal-300 bg-teal-50 p-4 text-xs text-teal-950 flex items-center justify-between gap-4">
          <div>
            <strong>Static Affiliate Routing Preview:</strong> In Round 3/Production, opt-in users
            can share their verified generic cart with nearby Savar Model Pharmacies or licensed
            e-pharmacies (Arogga / MedEasy) with pharmacist sign-off.
          </div>
          <button
            type="button"
            onClick={() => onTogglePartnerModal(false)}
            className="rounded-lg bg-teal-800 px-3 py-1.5 font-bold text-white cursor-pointer"
          >
            Close
          </button>
        </div>
      )}
    </div>
  )
}
