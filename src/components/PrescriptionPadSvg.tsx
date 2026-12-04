import { AlertCircle, CheckCircle2 } from 'lucide-react'
import type { RxSample } from '../types/rx'

interface PrescriptionPadSvgProps {
  rx: RxSample
  selectedId: string
  confirmedMap: Record<string, string>
  onSelectItem: (itemId: string) => void
  uploadedPreviewUrl: string | null
}

/**
 * Renders a simulated Bangladeshi doctor prescription pad with clickable
 * OpenCV-style bounding boxes for Round 1 static demonstration.
 */
export default function PrescriptionPadSvg({
  rx,
  selectedId,
  confirmedMap,
  onSelectItem,
  uploadedPreviewUrl,
}: PrescriptionPadSvgProps) {
  if (uploadedPreviewUrl) {
    return (
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <img
          src={uploadedPreviewUrl}
          alt="Uploaded prescription preview"
          className="max-h-[420px] w-full object-contain bg-slate-100"
        />
        <div className="border-t border-slate-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          Client-side preview only (Round 1 static mockup). Switch back to a Sample Rx above to test
          interactive bounding boxes.
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-300 bg-[#fdfcf7] shadow-sm">
      <svg
        viewBox="0 0 400 375"
        className="w-full h-auto select-none"
        role="img"
        aria-label="Simulated Bangladeshi Doctor Prescription Pad"
      >
        <defs>
          <pattern id="padLines" width="400" height="30" patternUnits="userSpaceOnUse">
            <line x1="0" y1="29" x2="400" y2="29" stroke="#e2e8f0" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="400" height="375" fill="#fdfcf7" />
        <rect y="95" width="400" height="280" fill="url(#padLines)" />

        <rect x="0" y="0" width="400" height="86" fill="#0f766e" opacity="0.08" />
        <line x1="16" y1="86" x2="384" y2="86" stroke="#0f766e" strokeWidth="1.5" />
        <text x="18" y="28" fontSize="13" fontWeight="700" fill="#0f766e">
          {rx.id === 'rx-dhaka-01' ? 'Dr. M. Rahman, MBBS, FCPS' : 'Dr. N. Akter, MBBS, BCS (Health)'}
        </text>
        <text x="18" y="45" fontSize="9.5" fill="#475569">
          {rx.id === 'rx-dhaka-01'
            ? 'Medicine & Pain Specialist · Dhaka OPD Format (Demo)'
            : 'Medical Officer · Savar Health Complex Format (Demo)'}
        </text>
        <text x="18" y="66" fontSize="9.5" fill="#334155">
          Patient: {rx.patientTag}
        </text>
        <text x="295" y="66" fontSize="9.5" fill="#334155">
          Date: {rx.date}
        </text>

        <text x="18" y="112" fontSize="22" fontWeight="700" fontFamily="serif" fill="#0f172a">
          ℞
        </text>

        {rx.items.map((item, idx) => {
          const isSelected = selectedId === item.id
          const isConfirmed = Boolean(confirmedMap[item.id])
          const strokeColor = isSelected ? '#0f766e' : isConfirmed ? '#16a34a' : '#d97706'
          const fillColor = isSelected
            ? 'rgba(15, 118, 110, 0.14)'
            : isConfirmed
              ? 'rgba(22, 163, 74, 0.08)'
              : 'rgba(217, 119, 6, 0.12)'

          return (
            <g key={item.id} onClick={() => onSelectItem(item.id)} className="cursor-pointer">
              <text
                x={item.box.x + 8}
                y={item.box.y + 21}
                fontSize="14.5"
                fontFamily="cursive, serif"
                fontStyle="italic"
                fill="#1e3a8a"
                opacity="0.88"
              >
                {idx + 1}. {item.rawOcr}
              </text>
              <text
                x={item.box.x + 24}
                y={item.box.y + 35}
                fontSize="9.5"
                fontFamily="cursive, serif"
                fontStyle="italic"
                fill="#334155"
              >
                Sig: {item.dosageCode}
              </text>

              <rect
                x={item.box.x}
                y={item.box.y}
                width={item.box.w}
                height={item.box.h}
                rx="6"
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={isSelected ? '2.4' : '1.4'}
                strokeDasharray={isConfirmed ? undefined : '5 3'}
              />

              <rect
                x={item.box.x + item.box.w + 6}
                y={item.box.y + 8}
                width="64"
                height="22"
                rx="11"
                fill={isConfirmed ? '#dcfce7' : '#fef3c7'}
                stroke={isConfirmed ? '#16a34a' : '#d97706'}
                strokeWidth="1"
              />
              <text
                x={item.box.x + item.box.w + 38}
                y={item.box.y + 22}
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill={isConfirmed ? '#166534' : '#92400e'}
              >
                {isConfirmed ? '✓ OK' : `${Math.round(item.confidence * 100)}%`}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
          Solid green = verified brand
        </span>
        <span className="inline-flex items-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
          Dashed amber = tap box to confirm
        </span>
      </div>
    </div>
  )
}
