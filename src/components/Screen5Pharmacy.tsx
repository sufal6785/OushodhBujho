import { BadgeCheck, Download, FileText } from 'lucide-react'
import { MOCK_PHARMACY_LOGS } from '../data/mockPrescriptions'
import type { UiStrings } from '../types/rx'

export type AwareFilter = 'ALL' | 'Access' | 'Watch'

interface Screen5PharmacyProps {
  t: UiStrings
  awareFilter: AwareFilter
  onChangeFilter: (filter: AwareFilter) => void
  onDownloadCsv: () => void
}

export default function Screen5Pharmacy({
  t,
  awareFilter,
  onChangeFilter,
  onDownloadCsv,
}: Screen5PharmacyProps) {
  const filteredLogs = MOCK_PHARMACY_LOGS.filter(
    (l) => awareFilter === 'ALL' || l.aware === awareFilter
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">{t.pharmacyTitle}</h1>
          <p className="text-sm text-slate-600">{t.pharmacyDesc}</p>
        </div>
        <button
          type="button"
          onClick={onDownloadCsv}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
        >
          <Download className="h-4 w-4 text-teal-700" />
          {t.exportCsv}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">
            Demo Pharmacy (Savar Pilot Mock)
          </span>
          <p className="mt-1 text-lg font-extrabold text-slate-900">Bismillah Model Store</p>
          <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
            <BadgeCheck className="h-3.5 w-3.5" /> Model Pharmacy Pro (Tk 499/mo)
          </span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">WHO AWaRe Access Share</span>
          <p className="mt-1 text-2xl font-extrabold text-amber-700">40.0%</p>
          <div className="mt-2 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full bg-amber-500" style={{ width: '40%' }} />
          </div>
          <span className="mt-1 block text-[11px] text-slate-500">
            UNGA 2030 Target: ≥70% Access antibiotics
          </span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">
            Patient OOP Savings Logged Today
          </span>
          <p className="mt-1 text-2xl font-extrabold text-emerald-700">৳ 323.50</p>
          <span className="text-[11px] text-slate-500">Across 5 verified demo scans</span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">DDInter Alerts Intercepted</span>
          <p className="mt-1 text-2xl font-extrabold text-rose-700">2 Flags</p>
          <span className="text-[11px] text-slate-500">1 Major · 1 Moderate (held for MD)</span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <FileText className="h-4 w-4 text-teal-700" />
            Drugs & Cosmetics Act, 2023 — Digital Rx Audit Log (Illustrative)
          </div>
          <div className="flex gap-1.5">
            {(['ALL', 'Access', 'Watch'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => onChangeFilter(f)}
                className={`rounded-md px-2.5 py-1 text-xs font-bold cursor-pointer ${
                  awareFilter === f
                    ? 'bg-teal-700 text-white'
                    : 'bg-white border border-slate-300 text-slate-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-white font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Log ID</th>
                <th className="px-4 py-3">Time & Source</th>
                <th className="px-4 py-3">Antibiotic</th>
                <th className="px-4 py-3">WHO AWaRe</th>
                <th className="px-4 py-3">DDInter Check</th>
                <th className="px-4 py-3 text-right">BDT Saved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono font-bold text-slate-900">{log.id}</td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-800">{log.rxSource}</div>
                    <div className="text-slate-500">{log.time}</div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{log.antibiotic}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 font-bold ${
                        log.aware === 'Access'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {log.aware}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{log.ddiFlag}</td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-700">
                    ৳ {log.bdtSaved.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
