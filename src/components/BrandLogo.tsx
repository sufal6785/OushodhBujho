interface BrandLogoProps {
  className?: string
}

/**
 * Concept A — The OCR Scan Capsule: tilted capsule framed by camera/OCR
 * viewfinder brackets with a bright-mint horizontal scan beam.
 */
export default function BrandLogo({ className = 'h-10 w-10' }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="OushodhBujho OCR Scan Capsule Logo"
    >
      <defs>
        <linearGradient id="obLogoBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#094c48" />
        </linearGradient>
        <clipPath id="obCapsuleClip">
          <rect x="24.5" y="16.5" width="15" height="31" rx="7.5" transform="rotate(-35 32 32)" />
        </clipPath>
      </defs>

      <rect width="64" height="64" rx="16" fill="url(#obLogoBg)" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="15"
        stroke="#5eead4"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />

      <path
        d="M 12 21 V 14.5 Q 12 12 14.5 12 H 21"
        stroke="#99f6e4"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 43 12 H 49.5 Q 52 12 52 14.5 V 21"
        stroke="#99f6e4"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 12 43 V 49.5 Q 12 52 14.5 52 H 21"
        stroke="#99f6e4"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 43 52 H 49.5 Q 52 52 52 49.5 V 43"
        stroke="#99f6e4"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g clipPath="url(#obCapsuleClip)">
        <rect
          x="14"
          y="12"
          width="36"
          height="20"
          fill="#ffffff"
          fillOpacity="0.96"
          transform="rotate(-35 32 32)"
        />
        <rect
          x="14"
          y="32"
          width="36"
          height="22"
          fill="#0f766e"
          fillOpacity="0.45"
          transform="rotate(-35 32 32)"
        />
      </g>
      <rect
        x="24.5"
        y="16.5"
        width="15"
        height="31"
        rx="7.5"
        transform="rotate(-35 32 32)"
        stroke="#ffffff"
        strokeWidth="2.6"
      />

      <line
        x1="13"
        y1="32"
        x2="51"
        y2="32"
        stroke="#2dd4bf"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <line
        x1="15"
        y1="32"
        x2="49"
        y2="32"
        stroke="#ccfbf1"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
