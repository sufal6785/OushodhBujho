export type Language = 'en' | 'bn'

export type AwareClass = 'Access' | 'Watch' | 'Reserve' | 'Non-Antibiotic'

export interface NavStep {
  id: number
  short: string
  full: string
}

export interface UiStrings {
  brand: string
  brandSub: string
  round1Badge: string
  nav: NavStep[]
  disclaimer: string
  heroTag: string
  heroTitle: string
  heroDesc: string
  uploadTitle: string
  uploadSub: string
  uploadBtn: string
  orSample: string
  pipelineTitle: string
  verifyTitle: string
  verifyDesc: string
  unlockBtn: string
  confirmAllBtn: string
  topCandidates: string
  confirmedLabel: string
  needsReviewLabel: string
  priceTitle: string
  priceDesc: string
  totalPrescribed: string
  totalOptimized: string
  totalSaved: string
  switchLabel: string
  partnerBtn: string
  safetyTitle: string
  safetyDesc: string
  playAudio: string
  stopAudio: string
  pharmacyTitle: string
  pharmacyDesc: string
  exportCsv: string
}

export interface PipelineStage {
  step: string
  title: string
  bnTitle: string
  detail: string
}

export interface BoundingBox {
  x: number
  y: number
  w: number
  h: number
}

export interface GenericCandidate {
  brand: string
  generic: string
  mfg: string
  score: number
}

export interface BrandOption {
  name: string
  company: string
  unitPrice: number
}

export interface RxItem {
  id: string
  box: BoundingBox
  rawOcr: string
  confidence: number
  needsReview: boolean
  confirmedBrand: string
  candidates: GenericCandidate[]
  generic: string
  dosageCode: string
  dosageBn: string
  dosagePhoneticBn: string
  dosageEn: string
  qty: number
  prescribedBrand: BrandOption
  alternatives: BrandOption[]
  awareClass: AwareClass
  awareNoteEn?: string
  awareNoteBn?: string
  indicationBn: string
  indicationEn: string
}

export interface DdiInteraction {
  severity: 'Major' | 'Moderate' | 'Minor'
  pair: string
  source: string
  summaryEn: string
  summaryBn: string
}

export interface RxSample {
  id: string
  labelEn: string
  labelBn: string
  clinicEn: string
  clinicBn: string
  patientTag: string
  date: string
  items: RxItem[]
  interactions: DdiInteraction[]
}

export interface PharmacyLog {
  id: string
  time: string
  rxSource: string
  antibiotic: string
  aware: 'Access' | 'Watch' | 'Reserve'
  ddiFlag: string
  bdtSaved: number
  dispensedBy: string
}

export interface PriceSummary {
  prescribedTotal: number
  optimizedTotal: number
  saved: number
  pct: number
}
